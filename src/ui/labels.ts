// Which words name what: the charsets (named the same in every language), the languages (as the language shown names
// them, in its order), and the sentences that tell how a text was garbled — pure, so the tests read them.

import { charsetLabel, type BomSetting, type Cause, type CharsetId, type Language, type Tab } from "$presentation";
import type { WordKey } from "./words.svelte";

/** A charset's name — the same in every language. */
export const charsetName = (id: CharsetId): string => charsetLabel(id);

/** `language` as a language tag, for `lang` and for Intl. */
export const languageTag = (language: Language): string =>
    language === "zh-hans" ? "zh-Hans" : language === "zh-hant" ? "zh-Hant" : language;

/** `language` as `locale` (Intl's) names it — "한국어", "Japanese", "中文（简体）". */
export function languageName(language: Language, locale: string): string {
    try {
        return new Intl.DisplayNames([locale], { type: "language" }).of(languageTag(language)) ?? language;
    } catch {
        return language;
    }
}

/** `languages` in the order `locale` sorts their names. */
export function byName(languages: readonly Language[], locale: string): readonly Language[] {
    const collator = new Intl.Collator(locale);
    return [...languages].sort((a, b) => collator.compare(languageName(a, locale), languageName(b, locale)));
}

/** What fills a sentence's placeholders. */
type Say = (key: WordKey, values?: Readonly<Record<string, string | number>>) => string;

/** How `cause` garbled the text, a sentence a step: the first garbling, each one after it, letters put together. */
export function causeSentences(cause: Cause, t: Say): readonly string[] {
    const steps = cause.steps.map((step, index) =>
        t(index === 0 ? "causeFirst" : "causeAgain", {
            written: charsetName(step.written),
            read: charsetName(step.read),
        }),
    );
    return cause.composed ? [...steps, t("causeComposed")] : steps;
}

/** A mark on a candidate; a caution says something could not come back. */
export interface Tag {
    readonly text: string;
    readonly caution: boolean;
}

/** The marks a candidate's cause adds: how many garblings, characters lost, filled, escapes, letters put together. */
export function causeTags(cause: Cause, lost: number, t: Say, count: (value: number) => string): readonly Tag[] {
    const tags: Tag[] = [];
    const add = (text: string, caution = false) => tags.push({ text, caution });
    if (cause.steps.length > 1) add(t("tagLayers", { count: count(cause.steps.length) }));
    if (lost > 0) add(t("tagLost", { count: count(lost) }), true);
    if (cause.filled > 0) add(t("tagFilled", { count: count(cause.filled) }));
    if (cause.escapes) add(t("tagEscapes"));
    if (cause.composed && cause.steps.length > 0) add(t("tagComposed"));
    return tags;
}

export const TAB_WORD: Readonly<Record<Tab, WordKey>> = { fix: "tabFix", explain: "tabExplain" };

export const BOM_WORD: Readonly<Record<BomSetting, WordKey>> = { auto: "bomAuto", on: "bomOn", off: "bomOff" };
