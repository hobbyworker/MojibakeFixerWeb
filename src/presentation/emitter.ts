// The two things every model hands out: its view to whoever draws it (the store contract), and what happened to whoever
// counts it.

import type { FixerEvent } from "./events";

export class Emitter<V> {
    readonly #listeners = new Set<(view: V) => void>();
    readonly #counters = new Set<(event: FixerEvent) => void>();

    /** `run` now with `view`, and with each view told after, until the returned function is called. */
    subscribe(view: V, run: (view: V) => void): () => void {
        this.#listeners.add(run);
        run(view);
        return () => {
            this.#listeners.delete(run);
        };
    }

    tell(view: V): void {
        for (const listener of this.#listeners) listener(view);
    }

    onEvent(run: (event: FixerEvent) => void): () => void {
        this.#counters.add(run);
        return () => {
            this.#counters.delete(run);
        };
    }

    send(event: FixerEvent): void {
        for (const counter of this.#counters) counter(event);
    }

    clear(): void {
        this.#listeners.clear();
        this.#counters.clear();
    }
}
