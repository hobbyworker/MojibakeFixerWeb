// What the page and the worker say to each other, and the worker's side of it. Jobs run one at a time, in order; one
// cancelled before its turn is skipped. A job that has started runs to its end — the page leaves its result unread.

import { Toolbox, type Job, type JobOutput } from "$domain";
import { BrowserDecoder, browserDecoders } from "./decoder";

export type ToWorker =
    | { readonly type: "start"; readonly id: number; readonly job: Job }
    | { readonly type: "cancel"; readonly id: number };

export type JobResult =
    | { readonly kind: "done"; readonly output: JobOutput }
    | { readonly kind: "failed" }
    | { readonly kind: "cancelled" };

export type FromWorker = { readonly type: "result"; readonly id: number; readonly result: JobResult };

/** The worker's global scope, as far as the jobs use it. */
export interface WorkerScope {
    addEventListener(type: "message", listener: (event: MessageEvent<ToWorker>) => void): void;
    postMessage(message: FromWorker): void;
}

/** Answers the page's jobs in `scope` with `toolbox`. `pause` gives the event loop a turn, in which a cancel can arrive. */
export function serveJobs(
    scope: WorkerScope,
    toolbox: { perform(job: Job): JobOutput },
    pause: () => Promise<void>,
): void {
    const cancelled = new Set<number>();
    let queue = Promise.resolve();
    scope.addEventListener("message", ({ data }) => {
        if (data.type === "cancel") {
            cancelled.add(data.id);
            return;
        }
        const { id, job } = data;
        queue = queue.then(async () => {
            await pause();
            let result: JobResult;
            if (cancelled.has(id)) result = { kind: "cancelled" };
            else
                try {
                    result = { kind: "done", output: toolbox.perform(job) };
                } catch {
                    // Whatever broke, the page hears of it and the jobs after this one still run.
                    result = { kind: "failed" };
                }
            cancelled.delete(id);
            scope.postMessage({ type: "result", id, result });
        });
    });
}

/** The worker's side in the browser: the jobs heard in `scope`, done with the browser's decoders. */
export function serveInWorker(scope: WorkerScope, pause: () => Promise<void>): void {
    serveJobs(scope, new Toolbox(new BrowserDecoder(browserDecoders)), pause);
}
