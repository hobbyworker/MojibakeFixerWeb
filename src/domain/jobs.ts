// The work that takes time — searching a garbled text, finding a file's charset, reading a file whole, garbling the
// examples the explanations show — as jobs a page hands to whatever runs them (a worker in a browser), and the toolbox
// that does them where they run. The tables are made there, once, the first time a charset is asked for.

import type { CharsetId } from "./charsets";
import { Detector, type FileDetection } from "./files";
import { Fixer, type Candidate, type Fixing, type ManualFailure } from "./fixing";
import { Garbler, type Garbling } from "./garbling";
import type { LanguageChoice } from "./languages";
import type { Decoder } from "./ports";
import type { Result } from "./result";
import { Scorer } from "./score";
import { Tables } from "./tables";

export type Job =
    | { readonly kind: "fix"; readonly text: string; readonly language: LanguageChoice }
    | {
          readonly kind: "fix-with";
          readonly text: string;
          readonly written: CharsetId;
          readonly read: CharsetId;
          readonly language: LanguageChoice;
      }
    | { readonly kind: "detect"; readonly bytes: Uint8Array; readonly language: LanguageChoice }
    | { readonly kind: "read"; readonly bytes: Uint8Array; readonly charset: CharsetId }
    | { readonly kind: "garble"; readonly garblings: readonly Garbling[] };

export type JobOutput =
    | { readonly kind: "fix"; readonly fixing: Fixing }
    | { readonly kind: "fix-with"; readonly result: Result<Candidate, ManualFailure> }
    | { readonly kind: "detect"; readonly detection: FileDetection }
    | { readonly kind: "read"; readonly text: string; readonly lost: number }
    | { readonly kind: "garble"; readonly texts: readonly (string | null)[] };

/** How a job ended: done, cancelled by a newer one, or failed where it ran. */
export type Outcome<T> =
    { readonly kind: "done"; readonly value: T } | { readonly kind: "cancelled" } | { readonly kind: "failed" };

/** A job under way. */
export interface Running<T> {
    readonly outcome: Promise<Outcome<T>>;
    cancel(): void;
}

/** What runs the jobs — a worker in a browser. A new job of a kind cancels the one of the same kind before it. */
export interface Runner {
    fix(text: string, language: LanguageChoice): Running<Fixing>;
    fixWith(
        text: string,
        written: CharsetId,
        read: CharsetId,
        language: LanguageChoice,
    ): Running<Result<Candidate, ManualFailure>>;
    detect(bytes: Uint8Array, language: LanguageChoice): Running<FileDetection>;
    read(bytes: Uint8Array, charset: CharsetId): Running<{ readonly text: string; readonly lost: number }>;
    garble(garblings: readonly Garbling[]): Running<readonly (string | null)[]>;
    /** Stops: the jobs under way are cancelled, and what runs them let go. */
    close(): void;
}

/** Handing the jobs to what runs them: what the page's models go through. */
export class Jobs {
    readonly #runner: Runner;

    constructor(runner: Runner) {
        this.#runner = runner;
    }

    /** The ways `text` may come back; the search before, if under way, is cancelled. */
    fix(text: string, language: LanguageChoice): Running<Fixing> {
        return this.#runner.fix(text, language);
    }

    /** `text` taken back by a pair chosen by hand. */
    fixWith(
        text: string,
        written: CharsetId,
        read: CharsetId,
        language: LanguageChoice,
    ): Running<Result<Candidate, ManualFailure>> {
        return this.#runner.fixWith(text, written, read, language);
    }

    /** The charsets a file's bytes may be in. */
    detect(bytes: Uint8Array, language: LanguageChoice): Running<FileDetection> {
        return this.#runner.detect(bytes, language);
    }

    /** A file's bytes read whole in `charset`. */
    read(bytes: Uint8Array, charset: CharsetId): Running<{ readonly text: string; readonly lost: number }> {
        return this.#runner.read(bytes, charset);
    }

    /** The examples the explanations show, garbled. */
    garble(garblings: readonly Garbling[]): Running<readonly (string | null)[]> {
        return this.#runner.garble(garblings);
    }

    /** Stops for good — the page is leaving. */
    close(): void {
        this.#runner.close();
    }
}

/** Does the jobs, where they run. */
export class Toolbox {
    readonly #fixer: Fixer;
    readonly #detector: Detector;
    readonly #garbler: Garbler;

    constructor(decoder: Decoder) {
        const tables = new Tables(decoder);
        const scorer = new Scorer(tables);
        this.#fixer = new Fixer(decoder, tables, scorer);
        this.#detector = new Detector(decoder, scorer);
        this.#garbler = new Garbler(decoder, tables);
    }

    perform(job: Job): JobOutput {
        switch (job.kind) {
            case "fix":
                return { kind: "fix", fixing: this.#fixer.fix(job.text, job.language) };
            case "fix-with":
                return { kind: "fix-with", result: this.#fixer.fixWith(job.text, job.written, job.read, job.language) };
            case "detect":
                return { kind: "detect", detection: this.#detector.detect(job.bytes, job.language) };
            case "read":
                return { kind: "read", ...this.#detector.read(job.bytes, job.charset) };
            case "garble":
                return { kind: "garble", texts: job.garblings.map((each) => this.#garbler.garble(each)) };
        }
    }
}
