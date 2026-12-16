// The language a garbled text was written in — someone may say, and the page's language is the first guess. Knowing it
// tells which script a sound text is in, which letters beyond ASCII it uses and which old charsets it was likely kept in.
// The charsets come first from the HTML standard's table of the default a browser picks for a language ("suggested
// default encoding"), then the others of the same script.

import type { CharsetId } from "./charsets";

export const LANGUAGES = [
    "ko",
    "ja",
    "zh-hans",
    "zh-hant",
    "en",
    "es",
    "fr",
    "pt",
    "de",
    "it",
    "nl",
    "sv",
    "id",
    "pl",
    "tr",
    "vi",
    "ru",
    "th",
    "ar",
    "hi",
] as const;

export type Language = (typeof LANGUAGES)[number];

/** A language, or none in particular. */
export type LanguageChoice = Language | "any";

export function isLanguage(value: string): value is Language {
    return (LANGUAGES as readonly string[]).includes(value);
}

/** The script a language is written in, as far as scoring tells them apart. */
export type Script =
    "hangul" | "japanese" | "simplified" | "traditional" | "latin" | "cyrillic" | "thai" | "arabic" | "devanagari";

export interface Profile {
    readonly script: Script;
    /** For a Latin script: its letters beyond ASCII, both cases. */
    readonly letters: string;
    /** The old charsets it was kept in, the browser's default for it first. */
    readonly charsets: readonly CharsetId[];
}

const WESTERN: readonly CharsetId[] = ["windows-1252", "macintosh", "iso-8859-15"];

const VIETNAMESE =
    "àáâãèéêìíòóôõùúýăđĩũơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ" +
    "ÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝĂĐĨŨƠƯẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼẾỀỂỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪỬỮỰỲỴỶỸ";

export const PROFILES: Readonly<Record<Language, Profile>> = {
    ko: { script: "hangul", letters: "", charsets: ["euc-kr"] },
    ja: { script: "japanese", letters: "", charsets: ["shift_jis", "euc-jp", "iso-2022-jp"] },
    "zh-hans": { script: "simplified", letters: "", charsets: ["gbk"] },
    "zh-hant": { script: "traditional", letters: "", charsets: ["big5"] },
    en: { script: "latin", letters: "", charsets: WESTERN },
    es: { script: "latin", letters: "áéíóúüñÁÉÍÓÚÜÑ¿¡", charsets: WESTERN },
    fr: { script: "latin", letters: "àâæçéèêëîïôœùûüÿÀÂÆÇÉÈÊËÎÏÔŒÙÛÜŸ«»", charsets: WESTERN },
    pt: { script: "latin", letters: "áâãàçéêíóôõúüÁÂÃÀÇÉÊÍÓÔÕÚÜ", charsets: WESTERN },
    de: { script: "latin", letters: "äöüßÄÖÜẞ", charsets: WESTERN },
    it: { script: "latin", letters: "àèéìíîòóùúÀÈÉÌÍÎÒÓÙÚ", charsets: WESTERN },
    nl: { script: "latin", letters: "áéíóúàèëïöüÁÉÍÓÚÀÈËÏÖÜ", charsets: WESTERN },
    sv: { script: "latin", letters: "åäöéÅÄÖÉ", charsets: WESTERN },
    id: { script: "latin", letters: "", charsets: WESTERN },
    pl: { script: "latin", letters: "ąćęłńóśźżĄĆĘŁŃÓŚŹŻ", charsets: ["iso-8859-2", "windows-1250"] },
    tr: { script: "latin", letters: "çğıöşüâîûÇĞİÖŞÜÂÎÛ", charsets: ["windows-1254"] },
    vi: { script: "latin", letters: VIETNAMESE, charsets: ["windows-1258"] },
    ru: {
        script: "cyrillic",
        letters: "",
        charsets: ["windows-1251", "koi8-r", "ibm866", "x-mac-cyrillic", "iso-8859-5"],
    },
    th: { script: "thai", letters: "", charsets: ["windows-874"] },
    ar: { script: "arabic", letters: "", charsets: ["windows-1256", "iso-8859-6"] },
    hi: { script: "devanagari", letters: "", charsets: [] },
};

/**
 * How usual it is that a text was written in `written` and read in `read`, from 0 to 1 — the order causes are told in
 * when several give the same text, and a small nudge between texts that score alike. UTF-8 read as Windows-1252 is the
 * garbling seen everywhere; a language's own old charset on either side comes next.
 */
export function usualness(written: CharsetId, read: CharsetId, language: LanguageChoice): number {
    const own = language === "any" ? [] : PROFILES[language].charsets;
    const local = (id: CharsetId) => own.includes(id);
    const legacy = (id: CharsetId) => id !== "utf-8" && id !== "utf-16le" && id !== "utf-16be";
    if (written === "utf-8" && read === "windows-1252") return 1;
    if (written === "utf-8" && local(read)) return 0.9;
    if (local(written) && read === "windows-1252") return 0.85;
    if (local(written) && read === "utf-8") return 0.8;
    if (written === "utf-8" && legacy(read)) return 0.6;
    if (legacy(written) && read === "windows-1252") return 0.55;
    if (local(written) || local(read)) return 0.5;
    if (legacy(written) && read === "utf-8") return 0.45;
    return 0.3;
}
