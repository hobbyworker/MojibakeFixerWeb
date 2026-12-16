import { describe, expect, it } from "vitest";
import { Toolbox, type Job, type JobOutput } from "$domain";
import { serveJobs, WorkerRunner, type FromWorker, type JobWorker, type ToWorker, type WorkerScope } from "$data";
import { ChromeDecoder } from "../support/chrome";

/** A worker and its scope in one: what the page posts is served by serveJobs, as a real worker would. */
class FakeWorker implements JobWorker {
    onmessage: ((event: MessageEvent<FromWorker>) => void) | null = null;
    onerror: ((event: ErrorEvent) => void) | null = null;
    terminated = false;
    readonly #listeners: ((event: MessageEvent<ToWorker>) => void)[] = [];

    constructor(tools: { perform(job: Job): JobOutput }) {
        const scope: WorkerScope = {
            addEventListener: (_type, listener) => void this.#listeners.push(listener),
            postMessage: (message) =>
                setTimeout(() => this.onmessage?.({ data: message } as MessageEvent<FromWorker>), 0),
        };
        serveJobs(scope, tools, () => new Promise((resolve) => setTimeout(resolve, 0)));
    }

    postMessage(message: ToWorker): void {
        for (const listener of this.#listeners) listener({ data: message } as MessageEvent<ToWorker>);
    }

    terminate(): void {
        this.terminated = true;
    }
}

const toolbox = new Toolbox(new ChromeDecoder());

describe("the jobs in a worker", () => {
    it("come back done", async () => {
        const runner = new WorkerRunner(
            () => new FakeWorker(toolbox),
            () => toolbox,
        );
        const outcome = await runner.fix("ÇÑ±Û", "ko").outcome;
        expect(outcome.kind === "done" && outcome.value.candidates[0]?.text).toBe("한글");
        expect(await runner.read(Uint8Array.of(0xc7, 0xd1), "euc-kr").outcome).toEqual({
            kind: "done",
            value: { text: "한", lost: 0 },
        });
    });

    it("a newer job of a kind cancels the one before, not one of another kind", async () => {
        const runner = new WorkerRunner(
            () => new FakeWorker(toolbox),
            () => toolbox,
        );
        const first = runner.fix("ÇÑ±Û", "ko");
        const file = runner.detect(Uint8Array.of(0x61), "ko");
        const second = runner.fix("Ã©", "fr");
        expect((await first.outcome).kind).toBe("cancelled");
        expect((await file.outcome).kind).toBe("done");
        const done = await second.outcome;
        expect(done.kind === "done" && done.value.candidates[0]?.text).toBe("é");
    });

    it("a job cancelled by hand", async () => {
        const runner = new WorkerRunner(
            () => new FakeWorker(toolbox),
            () => toolbox,
        );
        const running = runner.fix("ÇÑ±Û", "ko");
        running.cancel();
        expect(await running.outcome).toEqual({ kind: "cancelled" });
    });

    it("run on the page when the worker cannot be made", async () => {
        let made = 0;
        const runner = new WorkerRunner(
            () => {
                throw new Error("refused");
            },
            () => {
                made++;
                return toolbox;
            },
        );
        const outcome = await runner.fix("ÇÑ±Û", "ko").outcome;
        expect(outcome.kind === "done" && outcome.value.candidates[0]?.text).toBe("한글");
        await runner.detect(Uint8Array.of(0x61), "ko").outcome;
        expect(made).toBe(1);
    });

    it("run on the page, those sent too, when the worker fails before it answers (a CSP that refuses it late)", async () => {
        const workers: FakeWorker[] = [];
        let made = 0;
        const runner = new WorkerRunner(
            () => {
                const worker = new FakeWorker(toolbox);
                workers.push(worker);
                return worker;
            },
            () => {
                made++;
                return toolbox;
            },
        );
        const fixing = runner.fix("ÇÑ±Û", "ko");
        const reading = runner.read(Uint8Array.of(0xc7, 0xd1), "euc-kr");
        workers[0]!.onerror?.({} as ErrorEvent);
        expect(workers[0]!.terminated).toBe(true);
        const fixed = await fixing.outcome;
        expect(fixed.kind === "done" && fixed.value.candidates[0]?.text).toBe("한글");
        expect(await reading.outcome).toEqual({ kind: "done", value: { text: "한", lost: 0 } });
        expect((await runner.detect(Uint8Array.of(0x61), "ko").outcome).kind).toBe("done");
        expect(workers).toHaveLength(1);
        expect(made).toBe(1);
    });

    it("fail when a worker that answered fails, and the next one gets a new worker", async () => {
        const workers: FakeWorker[] = [];
        const runner = new WorkerRunner(
            () => {
                const worker = new FakeWorker(toolbox);
                workers.push(worker);
                return worker;
            },
            () => toolbox,
        );
        expect((await runner.detect(Uint8Array.of(0x61), "ko").outcome).kind).toBe("done");
        const running = runner.fix("ÇÑ±Û", "ko");
        workers[0]!.onerror?.({} as ErrorEvent);
        expect(await running.outcome).toEqual({ kind: "failed" });
        expect(workers[0]!.terminated).toBe(true);
        expect((await runner.fix("ÇÑ±Û", "ko").outcome).kind).toBe("done");
        expect(workers).toHaveLength(2);
    });

    it("a job that throws fails, and the ones after still run", async () => {
        const broken = {
            perform: (): JobOutput => {
                throw new Error("broken");
            },
        };
        const runner = new WorkerRunner(
            () => new FakeWorker(broken),
            () => broken,
        );
        expect(await runner.detect(Uint8Array.of(1), "ko").outcome).toEqual({ kind: "failed" });
        expect(await runner.read(Uint8Array.of(1), "euc-kr").outcome).toEqual({ kind: "failed" });
    });
});
