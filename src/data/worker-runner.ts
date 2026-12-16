// The jobs in the browser: they go to a worker, made the first time one is asked for, so the page never stops. A new
// job of a kind cancels the one of that kind before it. If the worker cannot be made — the page's CSP refuses it,
// which a browser may say at once or only by the worker's error before it answers anything — the jobs run on the page
// itself, a turn later, those already sent along with the rest. If a worker that answered fails, the jobs under way
// fail and the next one tries a new worker.

import type {
    Candidate,
    CharsetId,
    FileDetection,
    Fixing,
    Garbling,
    Job,
    JobOutput,
    LanguageChoice,
    ManualFailure,
    Outcome,
    Result,
    Runner,
    Running,
} from "$domain";
import type { FromWorker, JobResult, ToWorker } from "./jobs-protocol";

/** A worker, as far as the runner uses it. */
export interface JobWorker {
    onmessage: ((event: MessageEvent<FromWorker>) => void) | null;
    onerror: ((event: ErrorEvent) => void) | null;
    postMessage(message: ToWorker): void;
    terminate(): void;
}

/** What does the jobs on the page itself — the domain's toolbox. */
export interface InlineTools {
    perform(job: Job): JobOutput;
}

/** The worker, a piece built beside the module and found from it. */
export const spawnJobWorker = (): JobWorker =>
    new Worker(new URL("./worker.ts", import.meta.url), { type: "module", name: "mojibake-fixer" });

export class WorkerRunner implements Runner {
    readonly #spawn: () => JobWorker;
    readonly #inline: () => InlineTools;
    #worker: JobWorker | null = null;
    #tools: InlineTools | null = null;
    #next = 1;
    readonly #waiting = new Map<number, (result: JobResult) => void>();
    /** The jobs under way, to run them on the page when the worker turns out never to start. */
    readonly #jobs = new Map<number, Job>();
    readonly #latest = new Map<Job["kind"], number>();

    /** `inline` makes the tools for a page that will not have a worker; it is called only then. */
    constructor(spawn: () => JobWorker, inline: () => InlineTools) {
        this.#spawn = spawn;
        this.#inline = inline;
    }

    fix(text: string, language: LanguageChoice): Running<Fixing> {
        return this.#run({ kind: "fix", text, language }, (output) => (output.kind === "fix" ? output.fixing : null));
    }

    fixWith(
        text: string,
        written: CharsetId,
        read: CharsetId,
        language: LanguageChoice,
    ): Running<Result<Candidate, ManualFailure>> {
        return this.#run({ kind: "fix-with", text, written, read, language }, (output) =>
            output.kind === "fix-with" ? output.result : null,
        );
    }

    detect(bytes: Uint8Array, language: LanguageChoice): Running<FileDetection> {
        return this.#run({ kind: "detect", bytes, language }, (output) =>
            output.kind === "detect" ? output.detection : null,
        );
    }

    read(bytes: Uint8Array, charset: CharsetId): Running<{ readonly text: string; readonly lost: number }> {
        return this.#run({ kind: "read", bytes, charset }, (output) =>
            output.kind === "read" ? { text: output.text, lost: output.lost } : null,
        );
    }

    garble(garblings: readonly Garbling[]): Running<readonly (string | null)[]> {
        return this.#run({ kind: "garble", garblings }, (output) => (output.kind === "garble" ? output.texts : null));
    }

    /** Stops the worker; jobs under way are cancelled. */
    close(): void {
        this.#worker?.terminate();
        this.#worker = null;
        for (const id of [...this.#waiting.keys()]) this.#settle(id, { kind: "cancelled" });
    }

    #run<T>(job: Job, pick: (output: JobOutput) => T | null): Running<T> {
        const id = this.#next++;
        const before = this.#latest.get(job.kind);
        if (before !== undefined) this.#cancel(before);
        this.#latest.set(job.kind, id);
        const outcome = new Promise<Outcome<T>>((resolve) =>
            this.#waiting.set(id, (result) => {
                if (result.kind !== "done") return resolve(result);
                const value = pick(result.output);
                resolve(value === null ? { kind: "failed" } : { kind: "done", value });
            }),
        );
        this.#jobs.set(id, job);
        const worker = this.#open();
        if (worker) worker.postMessage({ type: "start", id, job });
        else this.#performSoon(id, job);
        return { outcome, cancel: () => this.#cancel(id) };
    }

    #cancel(id: number): void {
        if (!this.#waiting.has(id)) return;
        this.#worker?.postMessage({ type: "cancel", id });
        this.#settle(id, { kind: "cancelled" });
    }

    #performSoon(id: number, job: Job): void {
        setTimeout(() => this.#performHere(id, job), 0);
    }

    #performHere(id: number, job: Job): void {
        if (!this.#waiting.has(id)) return;
        this.#tools ??= this.#inline();
        let result: JobResult;
        try {
            result = { kind: "done", output: this.#tools.perform(job) };
        } catch {
            result = { kind: "failed" };
        }
        this.#settle(id, result);
    }

    #open(): JobWorker | null {
        if (this.#worker) return this.#worker;
        if (this.#tools) return null;
        let worker: JobWorker;
        try {
            worker = this.#spawn();
        } catch {
            // The page's CSP (worker-src) refused it: the jobs run on the page from now on.
            this.#tools = this.#inline();
            return null;
        }
        let answered = false;
        worker.onmessage = ({ data }) => {
            answered = true;
            this.#settle(data.id, data.result);
        };
        worker.onerror = () => {
            worker.terminate();
            if (this.#worker === worker) this.#worker = null;
            if (!answered) {
                // It never started — the page's CSP refused it late: the jobs run on the page from now on.
                this.#tools ??= this.#inline();
                for (const [id, job] of this.#jobs) this.#performSoon(id, job);
                return;
            }
            for (const id of [...this.#waiting.keys()]) this.#settle(id, { kind: "failed" });
        };
        this.#worker = worker;
        return worker;
    }

    #settle(id: number, result: JobResult): void {
        this.#waiting.get(id)?.(result);
        this.#waiting.delete(id);
        this.#jobs.delete(id);
    }
}
