// How the domain's values are written where they outlive the page — the kept preferences and the address. Written out
// here, value by value, so that renaming a value in the domain cannot change what was kept or what a link says: such a
// change has to come here, where its cost is seen.

import type { BomSetting, LanguageSetting, Tab } from "$domain";

/** A table of how each value of a domain type is written. */
export type Codes<Value extends string> = Readonly<Record<Value, string>>;

export const LANGUAGE_CODES: Codes<LanguageSetting> = {
    page: "page",
    any: "any",
    ko: "ko",
    ja: "ja",
    "zh-hans": "zh-hans",
    "zh-hant": "zh-hant",
    en: "en",
    es: "es",
    fr: "fr",
    pt: "pt",
    de: "de",
    it: "it",
    nl: "nl",
    sv: "sv",
    id: "id",
    pl: "pl",
    tr: "tr",
    vi: "vi",
    ru: "ru",
    th: "th",
    ar: "ar",
    hi: "hi",
};

export const BOM_CODES: Codes<BomSetting> = { auto: "auto", on: "on", off: "off" };

export const TAB_CODES: Codes<Tab> = { fix: "fix", explain: "explain" };

/** The value written as `code`, or null for what is not one of the table's. */
export function decoded<Value extends string>(codes: Codes<Value>, code: unknown): Value | null {
    for (const [value, written] of Object.entries(codes) as [Value, string][]) if (written === code) return value;
    return null;
}
