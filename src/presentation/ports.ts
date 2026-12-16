// What the page asks of the outside, beyond the domain's use cases: files, the clipboard, time, the address, the page's
// language. The data layer implements these by their shape — it cannot import this layer — and the composition root's
// compiler checks they fit.

import type { Tab } from "$domain";
import type { PageReading } from "./language";

/** What the page reads of a file before its bytes — the platform's file has at least these. */
export interface FileFacts {
    readonly name: string;
    /** In bytes. */
    readonly size: number;
}

/** Files: one chosen read whole, one converted saved. `F` is the platform's file. */
export interface Files<F> {
    /** The bytes of `file`, or null when the browser could not read it. Never rejects. */
    read(file: F): Promise<Uint8Array | null>;
    /** Saves `content` as a file named `name`; false when the browser would not. Call it inside the press. */
    save(content: Uint8Array, name: string): boolean;
}

/** Puts text on the clipboard. */
export interface Clipboard {
    /**
     * Copies `text`, saying whether the browser let it. Called inside the press that asked for it, before anything is
     * awaited — browsers copy only in the turn of the user's action. It never rejects: a refusal comes back as false.
     */
    write(text: string): Promise<boolean>;
}

/** The page's own time: when typing has settled, when a notice goes away. */
export interface Timers {
    /** Runs `run` after `ms` milliseconds; gives back what stops it (harmless after it ran). */
    after(ms: number, run: () => void): () => void;
}

/** The page's address — the fixer keeps its tab there, in a parameter of its own, and touches no other. */
export interface Address {
    /** The tab the address names; null for none, or one it does not know. */
    read(): Tab | null;
    /** Puts `tab` in the address, without a step in the history. Never throws. */
    write(tab: Tab): void;
}

/** What says the page's language, and hears it change. */
export interface LanguageSource {
    read(): PageReading;
    /** Hears the page's language change; gives back what stops it. */
    watch(run: (reading: PageReading) => void): () => void;
}
