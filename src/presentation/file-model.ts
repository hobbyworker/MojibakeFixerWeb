// A file in the fixing tab's box: which charset it was written in — found, in the language texts are taken to be in,
// or chosen from the readings — a look at it read so, and the file saved as UTF-8, with a byte order mark in front or
// not. A file larger than the limit is refused before it is read: it is held in memory whole. No words, no DOM.

import {
    BOM_SETTINGS,
    convertedName,
    savedText,
    wantsBom,
    type BomSetting,
    type CharsetId,
    type FileDetection,
    type FileVerdict,
    type LanguageChoice,
    type Jobs,
    type Running,
} from "$domain";
import { textDirection, type TextDirection } from "./direction";
import { Emitter } from "./emitter";
import { sizeGroupOf, type Flag, type FixerEvent } from "./events";
import { NOTICE_FOR } from "./fix-model";
import type { FileFacts, Files, Timers } from "./ports";
import type { Settings } from "./settings";
import { shownPart } from "./text-box";

/** How many readings are shown before the rest are folded away. */
export const SHOWN_READINGS = 5;
/** How much of a reading's start its line in the list shows. */
export const SAMPLE_LENGTH = 300;

export type FilePhase =
    /** No file. */
    | "empty"
    /** Its bytes are being read. */
    | "reading"
    /** Its charset is being found. */
    | "detecting"
    | "done"
    /** The charset could not be found (the job failed). */
    | "failed";

/** Why a file was not taken: larger than the limit, or the browser could not read it. */
export type FileFailure = "too-large" | "unreadable";

/** How a charset reads the file, as the list shows it. */
export interface ReadingView {
    readonly charset: CharsetId;
    /** Other charsets that read it the same. */
    readonly alike: readonly CharsetId[];
    /** Characters of the start it could not read. */
    readonly lost: number;
    /** The start, as it reads. */
    readonly sample: string;
    readonly direction: TextDirection;
    readonly chosen: boolean;
}

/** The file read whole in the charset chosen. */
export type WholePhase = "reading" | "done" | "failed";

export interface FileView {
    readonly file: FileFacts | null;
    readonly failure: FileFailure | null;
    /** The largest file taken, in bytes. */
    readonly limit: number;
    readonly phase: FilePhase;
    readonly verdict: FileVerdict | null;
    readonly readings: readonly ReadingView[];
    /** How many more readings there are, folded away. */
    readonly more: number;
    readonly expanded: boolean;
    readonly chosen: CharsetId | null;
    /** The file starts with the byte order mark of the charset chosen. */
    readonly marked: boolean;
    /** The file read whole in the charset chosen: under way, done or failed; null before a charset is chosen. */
    readonly whole: WholePhase | null;
    /** The start of the file read so — cut when long. */
    readonly preview: { readonly text: string; readonly cut: boolean; readonly direction: TextDirection } | null;
    /** Characters of the whole file the charset chosen could not read. */
    readonly lost: number;
    /** The file is UTF-8 already: saving it changes no more than the byte order mark. */
    readonly unicode: boolean;
    readonly bom: BomSetting;
    readonly bomChoices: readonly BomSetting[];
    /** The file saved now starts with a byte order mark. */
    readonly bomOn: boolean;
    /** The name the file is saved under. */
    readonly savedName: string | null;
    readonly canSave: boolean;
    readonly saved: boolean;
    readonly saveFailed: boolean;
}

/** The file taken, and its bytes once read. */
interface TakenFile<F> {
    readonly facts: F;
    readonly bytes: Uint8Array | null;
}

const nothing = () => {};
const flag = (on: boolean): Flag => (on ? "true" : "false");

export class FileModel<F extends FileFacts> {
    readonly #jobs: Jobs;
    readonly #settings: Settings;
    readonly #files: Files<F>;
    readonly #timers: Timers;
    readonly #limit: number;
    readonly #out = new Emitter<FileView>();
    readonly #stopSettings: () => void;

    #file: TakenFile<F> | null = null;
    #failure: FileFailure | null = null;
    #phase: FilePhase = "empty";
    #detection: FileDetection | null = null;
    #chosen: CharsetId | null = null;
    #whole: { charset: CharsetId; text: string; lost: number } | null = null;
    #wholePhase: WholePhase | null = null;
    #expanded = false;
    /** The language the file's charset was last found for, to find it again when that changes. */
    #language: LanguageChoice;
    /** Counts each file taken, so what a newer one overtook is let go. */
    #turn = 0;
    #readTurn = 0;
    #detectJob: Running<FileDetection> | null = null;
    #readJob: Running<{ readonly text: string; readonly lost: number }> | null = null;
    #saved = false;
    #saveFailed = false;
    #disposed = false;
    #stopNotice: () => void = nothing;
    #view: FileView;

    /** `limit` is the largest file taken, in bytes. */
    constructor(jobs: Jobs, settings: Settings, files: Files<F>, timers: Timers, limit: number) {
        this.#jobs = jobs;
        this.#settings = settings;
        this.#files = files;
        this.#timers = timers;
        this.#limit = limit;
        this.#language = settings.language;
        this.#view = this.#viewNow();
        this.#stopSettings = settings.subscribe(() => this.#settingsChanged());
    }

    get view(): FileView {
        return this.#view;
    }

    subscribe(run: (view: FileView) => void): () => void {
        return this.#out.subscribe(this.#view, run);
    }

    onEvent(run: (event: FixerEvent) => void): () => void {
        return this.#out.onEvent(run);
    }

    /** A file chosen or dropped — one larger than the limit is refused before it is read. */
    choose(file: F): void {
        this.#turn += 1;
        const turn = this.#turn;
        this.#reset();
        if (file.size > this.#limit) {
            this.#failure = "too-large";
            this.#out.send({ type: "file", result: "too_large", charset: "none", size: sizeGroupOf(file.size) });
            this.#show();
            return;
        }
        this.#file = { facts: file, bytes: null };
        this.#phase = "reading";
        this.#show();
        void this.#files.read(file).then((bytes) => {
            if (this.#disposed || turn !== this.#turn) return;
            if (bytes === null) {
                this.#file = null;
                this.#phase = "empty";
                this.#failure = "unreadable";
                this.#out.send({ type: "file", result: "unreadable", charset: "none", size: sizeGroupOf(file.size) });
                this.#show();
                return;
            }
            this.#file = { facts: file, bytes };
            this.#detect(true);
        });
    }

    /** No file again. */
    clear(): void {
        this.#turn += 1;
        this.#reset();
        this.#show();
    }

    /** Reads the file in `charset` — another than the one found. */
    chooseCharset(charset: CharsetId): void {
        if (charset === this.#chosen || !this.#detection?.readings.some((each) => each.charset === charset)) return;
        this.#chosen = charset;
        this.#out.send({ type: "charset", charset });
        this.#readWhole();
    }

    /** Shows the folded readings, or folds them again. */
    expand(open: boolean): void {
        if (open === this.#expanded) return;
        this.#expanded = open;
        this.#show();
    }

    setBom(setting: BomSetting): void {
        if (setting === this.#settings.current.bom) return;
        this.#settings.update({ bom: setting });
        this.#out.send({ type: "setting", setting: "bom", value: setting });
    }

    /** Searches again after the search could not run. */
    retry(): void {
        if (this.#phase === "failed") this.#detect(false);
        else if (this.#wholePhase === "failed") this.#readWhole();
    }

    /** Saves the file as UTF-8. Call it inside the press. */
    save(): void {
        const file = this.#file;
        const whole = this.#whole;
        if (!this.#view.canSave || file === null || whole === null) return;
        const bom = this.#bomOn();
        const done = this.#files.save(savedText(whole.text, bom), convertedName(file.facts.name));
        this.#stopNotice();
        this.#saved = done;
        this.#saveFailed = !done;
        if (done) this.#out.send({ type: "download", charset: whole.charset, bom: flag(bom) });
        this.#show();
        this.#stopNotice = this.#timers.after(NOTICE_FOR, () => {
            this.#saved = false;
            this.#saveFailed = false;
            this.#show();
        });
    }

    dispose(): void {
        this.#disposed = true;
        this.#turn += 1;
        this.#readTurn += 1;
        this.#detectJob?.cancel();
        this.#readJob?.cancel();
        this.#stopNotice();
        this.#stopSettings();
        this.#out.clear();
    }

    #settingsChanged(): void {
        if (this.#disposed) return;
        const language = this.#settings.language;
        if (language === this.#language) {
            this.#show();
            return;
        }
        this.#language = language;
        if (this.#file?.bytes) this.#detect(false);
        else this.#show();
    }

    #reset(): void {
        this.#detectJob?.cancel();
        this.#detectJob = null;
        this.#readJob?.cancel();
        this.#readJob = null;
        this.#readTurn += 1;
        this.#file = null;
        this.#failure = null;
        this.#phase = "empty";
        this.#detection = null;
        this.#chosen = null;
        this.#whole = null;
        this.#wholePhase = null;
        this.#expanded = false;
        this.#stopNotice();
        this.#saved = false;
        this.#saveFailed = false;
    }

    /** Finds the file's charset — and counts it, when the file was just taken. */
    #detect(count: boolean): void {
        const file = this.#file;
        if (!file?.bytes) return;
        const turn = this.#turn;
        this.#detectJob?.cancel();
        this.#readJob?.cancel();
        this.#readTurn += 1;
        this.#detection = null;
        this.#chosen = null;
        this.#whole = null;
        this.#wholePhase = null;
        this.#phase = "detecting";
        const language = this.#settings.language;
        this.#language = language;
        const job = this.#jobs.detect(file.bytes, language);
        this.#detectJob = job;
        this.#show();
        void job.outcome.then((outcome) => {
            if (this.#disposed || turn !== this.#turn || job !== this.#detectJob) return;
            this.#detectJob = null;
            if (outcome.kind === "cancelled") return;
            if (outcome.kind === "failed") {
                this.#phase = "failed";
                this.#show();
                return;
            }
            const detection = outcome.value;
            this.#detection = detection;
            this.#phase = "done";
            this.#chosen = detection.readings[0]?.charset ?? null;
            if (count)
                this.#out.send({
                    type: "file",
                    result: detection.verdict,
                    charset: this.#chosen ?? "none",
                    size: sizeGroupOf(file.facts.size),
                });
            if (this.#chosen !== null) this.#readWhole();
            else this.#show();
        });
    }

    /** Reads the whole file in the charset chosen, to show it and to save it. */
    #readWhole(): void {
        const bytes = this.#file?.bytes;
        const charset = this.#chosen;
        if (!bytes || charset === null) return;
        this.#readTurn += 1;
        const turn = this.#readTurn;
        this.#readJob?.cancel();
        this.#whole = null;
        this.#wholePhase = "reading";
        const job = this.#jobs.read(bytes, charset);
        this.#readJob = job;
        this.#show();
        void job.outcome.then((outcome) => {
            if (this.#disposed || turn !== this.#readTurn) return;
            this.#readJob = null;
            if (outcome.kind === "cancelled") return;
            if (outcome.kind === "failed") this.#wholePhase = "failed";
            else {
                this.#whole = { charset, ...outcome.value };
                this.#wholePhase = "done";
            }
            this.#show();
        });
    }

    /** Whether the file saved now starts with a byte order mark: the setting, or by default for a table. */
    #bomOn(): boolean {
        const setting = this.#settings.current.bom;
        return setting === "auto" ? this.#file !== null && wantsBom(this.#file.facts.name) : setting === "on";
    }

    #show(): void {
        if (this.#disposed) return;
        this.#view = this.#viewNow();
        this.#out.tell(this.#view);
    }

    #viewNow(): FileView {
        const readings = this.#detection?.readings ?? [];
        const count = this.#expanded ? readings.length : Math.min(readings.length, SHOWN_READINGS);
        // The one chosen stays in sight, folded or not.
        const chosenAt = readings.findIndex((each) => each.charset === this.#chosen);
        const shown = readings.filter((_, index) => index < count || index === chosenAt);
        const whole = this.#whole !== null && this.#whole.charset === this.#chosen ? this.#whole : null;
        const preview = whole ? shownPart(whole.text) : null;
        const file = this.#file?.facts ?? null;
        return {
            file: file && { name: file.name, size: file.size },
            failure: this.#failure,
            limit: this.#limit,
            phase: this.#phase,
            verdict: this.#detection?.verdict ?? null,
            readings: shown.map((reading) => {
                const sample = [...reading.sample.slice(0, SAMPLE_LENGTH * 2)].slice(0, SAMPLE_LENGTH).join("");
                return {
                    charset: reading.charset,
                    alike: reading.alike,
                    lost: reading.lost,
                    sample,
                    direction: textDirection(sample),
                    chosen: reading.charset === this.#chosen,
                };
            }),
            more: readings.length - shown.length,
            expanded: this.#expanded,
            chosen: this.#chosen,
            marked: readings.find((each) => each.charset === this.#chosen)?.bom ?? false,
            whole: this.#wholePhase,
            preview: preview && { ...preview, direction: textDirection(preview.text) },
            lost: whole?.lost ?? 0,
            unicode: this.#chosen === "utf-8",
            bom: this.#settings.current.bom,
            bomChoices: BOM_SETTINGS,
            bomOn: this.#bomOn(),
            savedName: file && this.#chosen !== null ? convertedName(file.name) : null,
            canSave: whole !== null,
            saved: this.#saved,
            saveFailed: this.#saveFailed,
        };
    }
}
