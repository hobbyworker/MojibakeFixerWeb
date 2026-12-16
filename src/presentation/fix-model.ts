// The fixing tab: the text pasted, the search for what it was, and what the page draws of it — the candidates in order,
// the first called the likeliest only when it stands out, the rest beyond a few folded away, a text that looks fine
// kept from being changed, signs of what was lost — and a garbling chosen by hand. No words, no DOM.

import {
    LANGUAGES,
    READ_SIDE,
    WRITE_SIDE,
    type Candidate,
    type Cause,
    type CharsetId,
    type Fixing,
    type Language,
    type LanguageChoice,
    type LanguageSetting,
    type LostSign,
    type ManualFailure,
    type Result,
    type Jobs,
    type Running,
    type Verdict,
} from "$domain";
import { textDirection, type TextDirection } from "./direction";
import { Emitter } from "./emitter";
import type { FixerEvent } from "./events";
import type { Clipboard, Timers } from "./ports";
import type { Settings } from "./settings";
import { fitsTheBox, shownPart } from "./text-box";

/** How long typing must pause before the search starts. */
export const PAUSE_FOR = 150;
/** How long a text must stay the same before its search is counted. */
export const SETTLE_FOR = 1500;
/** How long "copied" is shown. */
export const NOTICE_FOR = 2000;
/** How many candidates are shown before the rest are folded away: the first and four more. */
export const SHOWN_CANDIDATES = 5;

export type FixPhase =
    /** Nothing to fix. */
    | "empty"
    /** The search is under way. */
    | "working"
    | "done"
    /** The search could not run. */
    | "failed";

export interface CandidateView {
    /** 1 for the first. */
    readonly rank: number;
    /** The text as shown — cut when long; copied whole. */
    readonly text: string;
    readonly cut: boolean;
    readonly direction: TextDirection;
    /** The most usual way to this text. */
    readonly cause: Cause;
    /** The other ways to the same text. */
    readonly alike: readonly Cause[];
    /** Characters that could not come back. */
    readonly lost: number;
    /** The candidate is of the text there now — it can be copied. */
    readonly current: boolean;
    readonly copied: boolean;
}

export type ManualPhase = "idle" | "working" | "done" | "failed";

/** The garbling chosen by hand: the charset a text was written in, the one it was read in, and what that gives. */
export interface ManualView {
    readonly open: boolean;
    readonly written: CharsetId;
    readonly read: CharsetId;
    readonly writtenChoices: readonly CharsetId[];
    readonly readChoices: readonly CharsetId[];
    readonly phase: ManualPhase;
    readonly result: CandidateView | null;
    readonly failure: ManualFailure | null;
}

/** The language setting, as both tabs show it. */
export interface LanguageView {
    readonly setting: LanguageSetting;
    /** The language the page's setting stands for now. */
    readonly page: Language;
    readonly languages: readonly Language[];
    /** What can be chosen: the page's, any, and each language. */
    readonly settings: readonly LanguageSetting[];
}

/** What the results show: nothing yet, that the search is under way, that it failed, or what came of it. */
export type ResultsShown = "none" | "working" | "failed" | "result";

export interface FixView {
    readonly text: string;
    /** The text's length when it is too long for the box, which then gives way to a card; null when it fits. */
    readonly long: number | null;
    readonly direction: TextDirection;
    readonly phase: FixPhase;
    /** The candidates are of a text a moment ago, kept while the new search runs. */
    readonly stale: boolean;
    /** What the results show — a result of a moment ago while the next search runs. */
    readonly results: ResultsShown;
    /** A way back was looked for and none came of it: the text is not fine as it is, and no candidate is there. */
    readonly nothingFound: boolean;
    readonly verdict: Verdict | null;
    /** The first candidate is called the likeliest: it stands out. */
    readonly likeliest: boolean;
    /** The candidates shown. */
    readonly candidates: readonly CandidateView[];
    /** How many more there are, folded away. */
    readonly more: number;
    /** The folded candidates are shown. */
    readonly expanded: boolean;
    /**
     * The text is best as it is — it looks fine, or no candidate brings back what it lost: how many candidates are kept
     * out of sight until asked for (0 once shown).
     */
    readonly withheld: number;
    readonly signs: readonly LostSign[];
    readonly language: LanguageView;
    readonly manual: ManualView;
    readonly copyFailed: boolean;
}

const nothing = () => {};

/** The copy last made: a candidate's rank, or 0 for the garbling chosen by hand. */
const MANUAL = 0;

export class FixModel {
    readonly #jobs: Jobs;
    readonly #settings: Settings;
    readonly #clipboard: Clipboard;
    readonly #timers: Timers;
    readonly #out = new Emitter<FixView>();
    readonly #stopSettings: () => void;

    #text = "";
    #fixing: Fixing | null = null;
    #stale = false;
    #phase: FixPhase = "empty";
    #job: Running<Fixing> | null = null;
    /** Counts each start, so what a newer start overtook is let go. */
    #turn = 0;
    /** The language the last search ran in, to start again when it changes. */
    #language: LanguageChoice;
    /** The language of an example tried: its text is searched in it, until the text or the language is changed. */
    #tried: Language | null = null;
    #expanded = false;
    #revealed = false;
    #counted: string | null = null;

    #manualOpen = false;
    #written: CharsetId = "utf-8";
    #read: CharsetId = "windows-1252";
    /** Charsets were chosen by hand: opening again does not choose them from the first candidate. */
    #manualChosen = false;
    /** A choice by hand waits for its result, to be counted. */
    #manualAsked = false;
    #manualPhase: ManualPhase = "idle";
    #manualResult: Result<Candidate, ManualFailure> | null = null;
    #manualJob: Running<Result<Candidate, ManualFailure>> | null = null;
    #manualTurn = 0;

    #copied: number | null = null;
    #copyFailed = false;
    /** Counts each text, search and choice by hand, so a copy's notice is shown only by what was copied. */
    #copyTurn = 0;
    #disposed = false;

    #stopPause: () => void = nothing;
    #stopManualPause: () => void = nothing;
    #stopCount: () => void = nothing;
    #stopNotice: () => void = nothing;

    #view: FixView;

    constructor(jobs: Jobs, settings: Settings, clipboard: Clipboard, timers: Timers) {
        this.#jobs = jobs;
        this.#settings = settings;
        this.#clipboard = clipboard;
        this.#timers = timers;
        this.#language = settings.language;
        this.#view = this.#viewNow();
        this.#stopSettings = settings.subscribe(() => this.#settingsChanged());
    }

    get view(): FixView {
        return this.#view;
    }

    subscribe(run: (view: FixView) => void): () => void {
        return this.#out.subscribe(this.#view, run);
    }

    onEvent(run: (event: FixerEvent) => void): () => void {
        return this.#out.onEvent(run);
    }

    /** The text typed or pasted; searched once typing pauses — at once with `now` — in the language chosen. */
    setText(text: string, now = false): void {
        if (text === this.#text && this.#tried === null) return;
        this.#tried = null;
        this.#text = text;
        this.#expanded = false;
        this.#revealed = false;
        const delay = now ? 0 : PAUSE_FOR;
        this.#search(delay);
        this.#runManual(delay);
    }

    /**
     * A text whose language is known — an example's: searched at once in `language`, which the language shown says,
     * while the language chosen stays as it is. Changing the text or the language goes back to the one chosen.
     */
    tryText(text: string, language: Language): void {
        if (text === this.#text && language === this.#tried) return;
        this.#text = text;
        this.#tried = language;
        this.#expanded = false;
        this.#revealed = false;
        this.#search(0);
        this.#runManual(0);
    }

    /** Back to an empty box. */
    clear(): void {
        this.setText("", true);
    }

    /** The language texts are taken to be in. */
    setLanguage(setting: LanguageSetting): void {
        const tried = this.#tried !== null;
        this.#tried = null;
        if (setting === this.#settings.current.language) {
            // Chosen again over an example's language: the text is searched in it.
            if (tried) this.#settingsChanged();
            return;
        }
        this.#settings.update({ language: setting });
        this.#out.send({ type: "setting", setting: "language", value: setting });
    }

    /** Shows the folded candidates, or folds them again. */
    expand(open: boolean): void {
        if (open === this.#expanded) return;
        this.#expanded = open;
        this.#show();
    }

    /** Shows the candidates of a text that looks fine as it is. */
    reveal(): void {
        if (this.#revealed) return;
        this.#revealed = true;
        this.#show();
    }

    /** Searches again after the search could not run. */
    retry(): void {
        if (this.#phase === "failed") this.#search(0);
    }

    /**
     * Opens or closes the garbling chosen by hand. Opened before any is chosen, it starts at the first candidate's
     * first garbling.
     */
    openManual(open: boolean): void {
        if (open === this.#manualOpen) return;
        this.#manualOpen = open;
        const first = this.#fixing?.candidates[0]?.causes[0]?.steps[0];
        if (open && !this.#manualChosen && first) {
            this.#written = first.written;
            this.#read = first.read;
        }
        this.#runManual(0);
    }

    /** The charset the text was written in, and the one it was read in. */
    chooseManual(written: CharsetId, read: CharsetId): void {
        if (written === this.#written && read === this.#read) return;
        this.#written = written;
        this.#read = read;
        this.#forgetCopy();
        this.#manualChosen = true;
        this.#manualAsked = true;
        this.#runManual(0);
    }

    /** Copies the candidate of `rank` (1 the first), whole. Call it inside the press. */
    copy(rank: number): void {
        const candidate = this.#stale ? undefined : this.#fixing?.candidates[rank - 1];
        if (candidate) this.#write(candidate.text, rank);
    }

    /** Copies what the garbling chosen by hand gives, whole. Call it inside the press. */
    copyManual(): void {
        const result = this.#manualPhase === "done" ? this.#manualResult : null;
        if (result?.ok) this.#write(result.value.text, MANUAL);
    }

    dispose(): void {
        this.#disposed = true;
        this.#turn += 1;
        this.#manualTurn += 1;
        this.#job?.cancel();
        this.#manualJob?.cancel();
        this.#stopPause();
        this.#stopManualPause();
        this.#stopCount();
        this.#stopNotice();
        this.#stopSettings();
        this.#out.clear();
    }

    /** The language texts are searched in: an example's, or the one chosen. */
    get #searching(): LanguageChoice {
        return this.#tried ?? this.#settings.language;
    }

    #settingsChanged(): void {
        if (this.#disposed) return;
        const language = this.#searching;
        if (language === this.#language) {
            this.#show();
            return;
        }
        this.#language = language;
        this.#search(0);
        this.#runManual(0);
    }

    /** What is searched, or how, changed: the search starts again — after `delay`, so typing does not start one a key. */
    #search(delay: number): void {
        this.#turn += 1;
        const turn = this.#turn;
        this.#job?.cancel();
        this.#job = null;
        this.#stopPause();
        this.#stopCount();
        this.#forgetCopy();
        if (this.#text.trim() === "") {
            this.#fixing = null;
            this.#stale = false;
            this.#phase = "empty";
            this.#show();
            return;
        }
        this.#stale = this.#fixing !== null;
        this.#phase = "working";
        const text = this.#text;
        const start = () => {
            const language = this.#searching;
            this.#language = language;
            const job = this.#jobs.fix(text, language);
            this.#job = job;
            void job.outcome.then((outcome) => {
                if (this.#disposed || turn !== this.#turn) return;
                this.#job = null;
                if (outcome.kind === "cancelled") return;
                this.#stale = false;
                if (outcome.kind === "failed") {
                    this.#fixing = null;
                    this.#phase = "failed";
                } else {
                    this.#fixing = outcome.value;
                    this.#phase = "done";
                    this.#scheduleCount(text, language, outcome.value);
                }
                this.#show();
            });
        };
        if (delay > 0) this.#stopPause = this.#timers.after(delay, start);
        else start();
        this.#show();
    }

    #runManual(delay: number): void {
        this.#manualTurn += 1;
        const turn = this.#manualTurn;
        this.#manualJob?.cancel();
        this.#manualJob = null;
        this.#stopManualPause();
        if (!this.#manualOpen || this.#text.trim() === "") {
            this.#manualPhase = "idle";
            this.#manualResult = null;
            this.#manualAsked = false;
            this.#show();
            return;
        }
        this.#manualPhase = "working";
        const text = this.#text;
        const start = () => {
            const written = this.#written;
            const read = this.#read;
            const job = this.#jobs.fixWith(text, written, read, this.#searching);
            this.#manualJob = job;
            void job.outcome.then((outcome) => {
                if (this.#disposed || turn !== this.#manualTurn) return;
                this.#manualJob = null;
                if (outcome.kind === "cancelled") return;
                this.#manualResult = outcome.kind === "done" ? outcome.value : null;
                this.#manualPhase = outcome.kind === "done" ? "done" : "failed";
                if (outcome.kind === "done" && this.#manualAsked) {
                    this.#manualAsked = false;
                    const result = outcome.value;
                    this.#out.send({ type: "manual", written, read, result: result.ok ? "ok" : result.error.kind });
                }
                this.#show();
            });
        };
        if (delay > 0) this.#stopManualPause = this.#timers.after(delay, start);
        else start();
        this.#show();
    }

    /** Counts the search shown, once the text stays the same a moment — never the same text twice in a row. */
    #scheduleCount(text: string, language: LanguageChoice, fixing: Fixing): void {
        if (fixing.verdict === "empty") return;
        const key = JSON.stringify([text, language]);
        if (key === this.#counted) return;
        const first = fixing.candidates[0]?.causes[0];
        const step = first?.steps[0];
        const event: FixerEvent = {
            type: "fix",
            verdict: fixing.verdict,
            count: fixing.candidates.length,
            written: step?.written ?? "none",
            read: step?.read ?? "none",
            layers: first?.steps.length ?? 0,
            language,
        };
        this.#stopCount = this.#timers.after(SETTLE_FOR, () => {
            this.#counted = key;
            this.#out.send(event);
        });
    }

    #write(text: string, rank: number): void {
        const turn = this.#copyTurn;
        void this.#clipboard.write(text).then((done) => {
            if (this.#disposed) return;
            if (done) this.#out.send({ type: "copy", source: rank === MANUAL ? "manual" : "candidate", rank });
            // What was copied is no longer shown: its notice would fall on another.
            if (turn !== this.#copyTurn) return;
            this.#stopNotice();
            this.#copied = done ? rank : null;
            this.#copyFailed = !done;
            this.#show();
            this.#stopNotice = this.#timers.after(NOTICE_FOR, () => {
                this.#copied = null;
                this.#copyFailed = false;
                this.#show();
            });
        });
    }

    /** A copy's notice belongs to what was copied: a new text, search or choice by hand lets it go. */
    #forgetCopy(): void {
        this.#copyTurn += 1;
        this.#stopNotice();
        this.#copied = null;
        this.#copyFailed = false;
    }

    #show(): void {
        if (this.#disposed) return;
        this.#view = this.#viewNow();
        this.#out.tell(this.#view);
    }

    #viewNow(): FixView {
        const fixing = this.#fixing;
        const all = fixing?.candidates ?? [];
        const verdict = fixing?.verdict ?? null;
        // A text that looks fine, or whose lost characters no candidate brings back, is best as it is.
        const asItIs = verdict === "intact" || (verdict === "lost" && fixing?.improves === false);
        const withheld = asItIs && !this.#revealed ? all.length : 0;
        const open = withheld > 0 ? [] : all;
        const count = this.#expanded ? open.length : Math.min(open.length, SHOWN_CANDIDATES);
        const manual = this.#manualPhase === "done" ? this.#manualResult : null;
        const phase = this.#phase;
        const signs = fixing?.signs ?? [];
        return {
            text: this.#text,
            long: fitsTheBox(this.#text) ? null : this.#text.length,
            direction: textDirection(this.#text),
            phase,
            stale: this.#stale,
            results:
                phase === "done" || (phase === "working" && this.#stale)
                    ? "result"
                    : phase === "working"
                      ? "working"
                      : phase === "failed"
                        ? "failed"
                        : "none",
            nothingFound:
                phase === "done" &&
                all.length === 0 &&
                signs.length === 0 &&
                verdict !== null &&
                verdict !== "intact" &&
                verdict !== "empty",
            verdict,
            likeliest: verdict === "sure",
            candidates: open.slice(0, count).map((candidate, index) => this.#candidate(candidate, index + 1)),
            more: open.length - count,
            expanded: this.#expanded,
            withheld,
            signs,
            language: languageView(this.#settings, this.#tried),
            manual: {
                open: this.#manualOpen,
                written: this.#written,
                read: this.#read,
                writtenChoices: WRITE_SIDE,
                readChoices: READ_SIDE,
                phase: this.#manualPhase,
                result: manual?.ok ? this.#candidate(manual.value, MANUAL) : null,
                failure: manual && !manual.ok ? manual.error : null,
            },
            copyFailed: this.#copyFailed,
        };
    }

    #candidate(candidate: Candidate, rank: number): CandidateView {
        const shown = shownPart(candidate.text);
        const current = rank === MANUAL || !this.#stale;
        const [cause, ...alike] = candidate.causes;
        return {
            rank,
            text: shown.text,
            cut: shown.cut,
            direction: textDirection(shown.text),
            cause: cause!,
            alike,
            lost: candidate.lost,
            current,
            copied: current && this.#copied === rank,
        };
    }
}

/** The language setting as the tabs show it — or the language of an example tried, while it is. */
const LANGUAGE_SETTINGS: readonly LanguageSetting[] = ["page", "any", ...LANGUAGES];

function languageView(settings: Settings, tried: Language | null): LanguageView {
    return {
        setting: tried ?? settings.current.language,
        page: settings.pageLanguage,
        languages: LANGUAGES,
        settings: LANGUAGE_SETTINGS,
    };
}
