// The explanations: the topic shown — why text breaks, its shapes and their causes, what cannot come back, how to keep
// it from breaking, what this tool does — and the examples they show, each garbled by the browser itself when the fixer
// opens, so that what is shown is what a browser does. An example can be tried on the fixing tab, where a few, in the
// language texts are taken to be in, wait under the empty box. The words are the interface's.

import type { CharsetId, Language, LanguageChoice, Jobs } from "$domain";
import { Emitter } from "./emitter";
import type { FixerEvent } from "./events";
import type { Settings } from "./settings";

export const TOPICS = ["why", "shapes", "lost", "prevent", "how"] as const;

export type TopicId = (typeof TOPICS)[number];

/** A garbling the explanations show: a text, its language, the charset it was written in and the one it was read in. */
export interface Example {
    readonly id: ExampleId;
    readonly text: string;
    /** Tried on the fixing tab, the text is searched in it: a few letters alone could be of several languages. */
    readonly language: Language;
    readonly written: CharsetId;
    readonly read: CharsetId;
}

export type ExampleId =
    | "accent"
    | "korean"
    | "japanese"
    | "russian"
    | "korean-legacy"
    | "japanese-legacy"
    | "russian-legacy"
    | "japanese-sjis"
    | "chinese-gbk"
    | "korean-euckr"
    | "lost-utf8"
    | "lost-pair";

/**
 * The examples: UTF-8 read as Windows-1252 in four scripts, an old charset read as Windows-1252 in three, UTF-8 read
 * as an old charset in three — the last of them losing some of its characters (a sentence, so that what comes back
 * shows) — and two whose characters are gone: EUC-KR read as UTF-8, and two U+FFFD saved in UTF-8 and read as EUC-KR.
 * None has a byte Windows-1252 reads as an invisible character.
 */
export const EXAMPLES: readonly Example[] = [
    { id: "accent", text: "café", language: "fr", written: "utf-8", read: "windows-1252" },
    { id: "korean", text: "안녕하세요", language: "ko", written: "utf-8", read: "windows-1252" },
    { id: "japanese", text: "日本語", language: "ja", written: "utf-8", read: "windows-1252" },
    { id: "russian", text: "Привет", language: "ru", written: "utf-8", read: "windows-1252" },
    { id: "korean-legacy", text: "한글", language: "ko", written: "euc-kr", read: "windows-1252" },
    { id: "japanese-legacy", text: "日本語", language: "ja", written: "shift_jis", read: "windows-1252" },
    { id: "russian-legacy", text: "Привет", language: "ru", written: "windows-1251", read: "windows-1252" },
    { id: "japanese-sjis", text: "こんにちは", language: "ja", written: "utf-8", read: "shift_jis" },
    { id: "chinese-gbk", text: "你好", language: "zh-hans", written: "utf-8", read: "gbk" },
    { id: "korean-euckr", text: "한글이 깨져 보입니다", language: "ko", written: "utf-8", read: "euc-kr" },
    { id: "lost-utf8", text: "한글", language: "ko", written: "euc-kr", read: "utf-8" },
    { id: "lost-pair", text: "��", language: "ko", written: "utf-8", read: "euc-kr" },
];

/** The examples each topic shows. */
export const TOPIC_EXAMPLES: Readonly<Record<TopicId, readonly ExampleId[]>> = {
    why: ["accent"],
    shapes: [
        "accent",
        "korean",
        "japanese",
        "russian",
        "korean-legacy",
        "japanese-legacy",
        "russian-legacy",
        "japanese-sjis",
        "chinese-gbk",
        "korean-euckr",
    ],
    lost: ["lost-utf8", "lost-pair"],
    prevent: [],
    how: [],
};

/** The examples offered under the empty box of the fixing tab, for a text in `language`: its own first. */
export function triesFor(language: LanguageChoice): readonly ExampleId[] {
    switch (language) {
        case "ko":
            return ["korean", "korean-legacy", "accent"];
        case "ja":
            return ["japanese", "japanese-sjis", "accent"];
        case "zh-hans":
        case "zh-hant":
            return ["chinese-gbk", "japanese", "accent"];
        case "ru":
            return ["russian", "russian-legacy", "accent"];
        default:
            return ["accent", "korean", "russian"];
    }
}

export interface ExampleView extends Example {
    /** The text as the browser reads it garbled; null until it is there, or when it could not be made. */
    readonly garbled: string | null;
}

export interface ExplainView {
    readonly topic: TopicId;
    /** Counts each asking, so that asking for the topic shown again brings it into view again. */
    readonly asked: number;
    /** The examples of the topic shown. */
    readonly examples: readonly ExampleView[];
    /** The examples offered on the fixing tab: those garbled — none until they are. */
    readonly tries: readonly ExampleView[];
}

export class ExplainModel {
    readonly #jobs: Jobs;
    readonly #settings: Settings;
    readonly #out = new Emitter<ExplainView>();
    readonly #stopSettings: () => void;
    #topic: TopicId = "why";
    #asked = 0;
    /** The garbled texts, by example; null until they are made. */
    #garbled: ReadonlyMap<ExampleId, string | null> | null = null;
    #asking = false;
    #disposed = false;
    #view: ExplainView;

    constructor(jobs: Jobs, settings: Settings) {
        this.#jobs = jobs;
        this.#settings = settings;
        this.#view = this.#viewNow();
        this.#stopSettings = settings.subscribe(() => this.#show());
    }

    get view(): ExplainView {
        return this.#view;
    }

    subscribe(run: (view: ExplainView) => void): () => void {
        return this.#out.subscribe(this.#view, run);
    }

    onEvent(run: (event: FixerEvent) => void): () => void {
        return this.#out.onEvent(run);
    }

    /** Makes the examples, the first time — and again the next time, while they could not be made. */
    open(): void {
        if (this.#garbled !== null || this.#asking) return;
        this.#asking = true;
        void this.#jobs.garble(EXAMPLES).outcome.then((outcome) => {
            this.#asking = false;
            if (this.#disposed || outcome.kind !== "done") return;
            const texts = outcome.value;
            this.#garbled = new Map(EXAMPLES.map((example, at) => [example.id, texts[at] ?? null]));
            this.#show();
        });
    }

    /** Shows `topic`. `quietly`: not by someone's press — nothing is counted. */
    show(topic: TopicId, quietly = false): void {
        this.#topic = topic;
        this.#asked += 1;
        this.open();
        this.#show();
        if (!quietly) this.#out.send({ type: "explain", topic });
    }

    /** The example `id`, garbled — null until it is made. */
    garbled(id: ExampleId): string | null {
        return this.#garbled?.get(id) ?? null;
    }

    dispose(): void {
        this.#disposed = true;
        this.#stopSettings();
        this.#out.clear();
    }

    #show(): void {
        if (this.#disposed) return;
        this.#view = this.#viewNow();
        this.#out.tell(this.#view);
    }

    #viewNow(): ExplainView {
        const viewOf = (id: ExampleId): ExampleView => ({
            ...EXAMPLES.find((each) => each.id === id)!,
            garbled: this.garbled(id),
        });
        return {
            topic: this.#topic,
            asked: this.#asked,
            examples: TOPIC_EXAMPLES[this.#topic].map(viewOf),
            tries: triesFor(this.#settings.language)
                .map(viewOf)
                .filter((each) => each.garbled !== null),
        };
    }
}
