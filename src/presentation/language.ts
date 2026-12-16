// Which language the fixer speaks: one of the blog's — the language the page around it says it is in, and only when no
// element says one, the browser's; else English. Codes come in three systems — the blog's paths (`zh-hans`, `pt-br`,
// `es-419`), pages' `lang` (`pt-BR`, `zh-Hant-TW`), and Intl's (`zh-Hans`) — and each turn between them is one function
// here. The language the fixer speaks is a locale; the language a garbled text is taken to be in (the domain's) is
// another thing, and the page's locale is only its first guess.

import type { Language } from "$domain";

/** The languages the fixer speaks, as the blog's paths write them. */
export const LOCALES = [
    "en",
    "ko",
    "ja",
    "zh-hans",
    "zh-hant",
    "id",
    "es",
    "es-419",
    "fr",
    "pt",
    "pt-br",
    "vi",
    "de",
    "it",
    "pl",
    "ru",
    "th",
    "ar",
    "nl",
    "sv",
    "tr",
    "hi",
] as const;

export type Locale = (typeof LOCALES)[number];

/** What the page says of its language. */
export interface PageReading {
    /** The `lang` of the element or its nearest ancestor with one, as written; "" says it is unknown. Null: none. */
    readonly declared: string | null;
    /** The browser's languages, most wanted first. */
    readonly browser: readonly string[];
}

/** The regions CLDR puts under Latin American Spanish (es-419). */
const LATIN_AMERICA: ReadonlySet<string> = new Set([
    "419",
    "ar",
    "bo",
    "br",
    "bz",
    "cl",
    "co",
    "cr",
    "cu",
    "do",
    "ec",
    "gt",
    "hn",
    "mx",
    "ni",
    "pa",
    "pe",
    "pr",
    "py",
    "sv",
    "us",
    "uy",
    "ve",
]);

/** The locale to speak on a page that reads so. */
export function pickLocale(reading: PageReading): Locale {
    if (reading.declared !== null) return localeOf(reading.declared) ?? "en";
    for (const code of reading.browser) {
        const locale = localeOf(code);
        if (locale) return locale;
    }
    return "en";
}

/** One of the locales for a code as pages and browsers write it — `ko`, `ko-KR`, `zh-Hant-TW`, `pt_BR` — or null. */
export function localeOf(code: string): Locale | null {
    const [base = "", ...rest] = code.trim().toLowerCase().replace(/_/g, "-").split("-");
    const script = rest.find((subtag) => subtag.length === 4);
    const region = rest.find((subtag) => subtag.length === 2 || /^\d{3}$/.test(subtag));
    switch (base) {
        case "zh":
            if (script) return script === "hant" ? "zh-hant" : "zh-hans";
            return region === "tw" || region === "hk" || region === "mo" ? "zh-hant" : "zh-hans";
        case "es":
            return region && LATIN_AMERICA.has(region) ? "es-419" : "es";
        case "pt":
            return region === "br" ? "pt-br" : "pt";
        case "in":
            return "id";
        default:
            return LOCALES.find((locale) => locale === base) ?? null;
    }
}

/** Whether `locale` is written right to left. */
export function isRightToLeft(locale: Locale): boolean {
    return locale === "ar";
}

/** `locale` as Intl and the glossary write it, its digits 0–9 in every language. */
export function intlLocale(locale: Locale): string {
    const tag =
        locale === "zh-hans"
            ? "zh-Hans"
            : locale === "zh-hant"
              ? "zh-Hant"
              : locale === "pt-br"
                ? "pt-BR"
                : locale === "pt"
                  ? "pt-PT"
                  : locale;
    return `${tag}-u-nu-latn`;
}

/**
 * The language a garbled text is first taken to be in on a page in `locale`: the same, but one Spanish and one
 * Portuguese — their letters, and the charsets they were kept in, are the same on both sides of the ocean.
 */
export function textLanguageOf(locale: Locale): Language {
    return locale === "es-419" ? "es" : locale === "pt-br" ? "pt" : locale;
}
