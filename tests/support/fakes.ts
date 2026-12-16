// Stand-ins for the ports: a runner that does the jobs with the domain's toolbox and Chrome's tables a turn later, and
// the page's clipboard, files, timers, kept preferences and address, in memory.

import {
    Toolbox,
    type CharsetId,
    type Garbling,
    type Job,
    type JobOutput,
    type LanguageChoice,
    type Outcome,
    type Preferences,
    type PreferencesStore,
    type Runner,
    type Running,
    type Tab,
} from "$domain";
import type { Address, Clipboard, Files, Timers } from "$presentation";
import { ChromeDecoder } from "./chrome";

/** One toolbox for every test: its tables are made once. */
export const TOOLBOX = new Toolbox(new ChromeDecoder());

/** Does the jobs with the toolbox, a turn later — or fails them, while `failing`. Remembers each job asked for. */
export class ToolboxRunner implements Runner {
    jobs: Job[] = [];
    cancelled = 0;
    failing = false;
    closed = false;
    /** What the toolbox gives back, changed before it is handed on — for a result the toolbox does not come to. */
    alter: (output: JobOutput) => JobOutput = (output) => output;

    fix(text: string, language: LanguageChoice) {
        return this.#run({ kind: "fix", text, language }, (output) => (output.kind === "fix" ? output.fixing : null));
    }

    fixWith(text: string, written: CharsetId, read: CharsetId, language: LanguageChoice) {
        return this.#run({ kind: "fix-with", text, written, read, language }, (output) =>
            output.kind === "fix-with" ? output.result : null,
        );
    }

    detect(bytes: Uint8Array, language: LanguageChoice) {
        return this.#run({ kind: "detect", bytes, language }, (output) =>
            output.kind === "detect" ? output.detection : null,
        );
    }

    read(bytes: Uint8Array, charset: CharsetId) {
        return this.#run({ kind: "read", bytes, charset }, (output) =>
            output.kind === "read" ? { text: output.text, lost: output.lost } : null,
        );
    }

    garble(garblings: readonly Garbling[]) {
        return this.#run({ kind: "garble", garblings }, (output) => (output.kind === "garble" ? output.texts : null));
    }

    close(): void {
        this.closed = true;
    }

    /** The jobs of `kind` asked for. */
    of(kind: Job["kind"]): Job[] {
        return this.jobs.filter((job) => job.kind === kind);
    }

    #run<T>(job: Job, pick: (output: JobOutput) => T | null): Running<T> {
        this.jobs.push(job);
        let cancelled = false;
        const outcome = new Promise<Outcome<T>>((resolve) =>
            setTimeout(() => {
                if (cancelled) return resolve({ kind: "cancelled" });
                if (this.failing) return resolve({ kind: "failed" });
                const value = pick(this.alter(TOOLBOX.perform(job)));
                resolve(value === null ? { kind: "failed" } : { kind: "done", value });
            }, 0),
        );
        return {
            outcome,
            cancel: () => {
                if (!cancelled) this.cancelled += 1;
                cancelled = true;
            },
        };
    }
}

/** Time that moves only when told: `pass` runs what is due after `ms` more milliseconds. */
export class ManualTimers implements Timers {
    #now = 0;
    #due: { at: number; run: () => void; stopped: boolean }[] = [];

    after(ms: number, run: () => void): () => void {
        const timer = { at: this.#now + ms, run, stopped: false };
        this.#due.push(timer);
        return () => {
            timer.stopped = true;
        };
    }

    pass(ms: number): void {
        this.#now += ms;
        const due = this.#due.filter((timer) => timer.at <= this.#now);
        this.#due = this.#due.filter((timer) => timer.at > this.#now);
        for (const timer of due) if (!timer.stopped) timer.run();
    }

    /** How many timers wait, not stopped. */
    get waiting(): number {
        return this.#due.filter((timer) => !timer.stopped).length;
    }
}

/** A clipboard that keeps what it was given — or refuses it. */
export class MemoryClipboard implements Clipboard {
    texts: string[] = [];
    constructor(public allows = true) {}
    async write(text: string): Promise<boolean> {
        if (this.allows) this.texts.push(text);
        return this.allows;
    }
}

/** A file as the page gets one: its name, its size and its bytes. */
export interface FakeFile {
    readonly name: string;
    readonly size: number;
    readonly bytes: Uint8Array | null;
}

export const fileOf = (name: string, bytes: Uint8Array): FakeFile => ({ name, size: bytes.length, bytes });

/** Files read from what they hold (null: unreadable), and saves kept — or refused. */
export class MemoryFiles implements Files<FakeFile> {
    saved: { content: Uint8Array; name: string }[] = [];
    reads = 0;
    constructor(public allows = true) {}
    async read(file: FakeFile): Promise<Uint8Array | null> {
        this.reads += 1;
        return file.bytes;
    }
    save(content: Uint8Array, name: string): boolean {
        if (this.allows) this.saved.push({ content, name });
        return this.allows;
    }
}

/** Preferences kept in memory; `elsewhere` plays another tab saving its own. */
export class MemoryStore implements PreferencesStore {
    saved: Preferences | null;
    saves = 0;
    #listeners = new Set<(preferences: Preferences | null) => void>();
    constructor(kept: Preferences | null = null) {
        this.saved = kept;
    }
    load(): Preferences | null {
        return this.saved;
    }
    save(preferences: Preferences): void {
        this.saved = preferences;
        this.saves += 1;
    }
    watch(listener: (preferences: Preferences | null) => void): () => void {
        this.#listeners.add(listener);
        return () => this.#listeners.delete(listener);
    }
    elsewhere(preferences: Preferences): void {
        this.saved = preferences;
        for (const listener of this.#listeners) listener(preferences);
    }
}

/** An address that names `tab` and keeps what is written to it. */
export class MemoryAddress implements Address {
    written: Tab[] = [];
    constructor(public tab: Tab | null = null) {}
    read(): Tab | null {
        return this.tab;
    }
    write(tab: Tab): void {
        this.written.push(tab);
        this.tab = tab;
    }
}

/** Lets the jobs and promises already started run their callbacks. */
export const settle = async (): Promise<void> => {
    for (let turn = 0; turn < 4; turn++) await new Promise((done) => setTimeout(done, 0));
};
