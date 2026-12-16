// The words one fixer shows: its language, and the table for it. English is in the module; each other language is a
// chunk beside it, loaded when it is chosen — and nothing is drawn until the first table is there, so English does not
// flash before the page's language. A language written right to left has the numbers and code in its words isolated
// left to right, as written.

import { intlLocale, isRightToLeft, type Locale } from "$presentation";
import { counted, fill, runsIsolatedIn } from "./format";
import { en, type Words as Table } from "./words/en";

/** Each language but English, as a chunk of its own. */
const LOADERS: Readonly<Record<Exclude<Locale, "en">, () => Promise<Table>>> = {
    ko: () => import("./words/ko").then((module) => module.ko),
    ja: () => import("./words/ja").then((module) => module.ja),
    "zh-hans": () => import("./words/zh-hans").then((module) => module.zhHans),
    "zh-hant": () => import("./words/zh-hant").then((module) => module.zhHant),
    id: () => import("./words/id").then((module) => module.id),
    es: () => import("./words/es").then((module) => module.es),
    "es-419": () => import("./words/es-419").then((module) => module.es419),
    fr: () => import("./words/fr").then((module) => module.fr),
    pt: () => import("./words/pt").then((module) => module.pt),
    "pt-br": () => import("./words/pt-br").then((module) => module.ptBr),
    vi: () => import("./words/vi").then((module) => module.vi),
    de: () => import("./words/de").then((module) => module.de),
    it: () => import("./words/it").then((module) => module.it),
    pl: () => import("./words/pl").then((module) => module.pl),
    ru: () => import("./words/ru").then((module) => module.ru),
    th: () => import("./words/th").then((module) => module.th),
    ar: () => import("./words/ar").then((module) => module.ar),
    nl: () => import("./words/nl").then((module) => module.nl),
    sv: () => import("./words/sv").then((module) => module.sv),
    tr: () => import("./words/tr").then((module) => module.tr),
    hi: () => import("./words/hi").then((module) => module.hi),
};

export type WordKey = keyof Table;

export class Words {
    language: Locale = $state("en");
    /** The first table is there: the fixer can be drawn. */
    ready = $state(false);
    #table: Table = $state.raw(en);
    #requested: Locale | null = null;

    /** The language's code for Intl, with digits 0–9. */
    readonly locale = $derived(intlLocale(this.language));
    readonly rightToLeft = $derived(isRightToLeft(this.language));

    /** Shows the words in `language` — English if its table cannot be loaded. */
    async show(language: Locale): Promise<void> {
        this.#requested = language;
        if (this.ready && language === this.language) return;
        const loaded = await tableOf(language);
        // A newer choice may have come while this one loaded.
        if (this.#requested !== language) return;
        this.#table = loaded.table;
        this.language = loaded.language;
        this.ready = true;
    }

    /** `value` written with the language's digits grouping. */
    number(value: number): string {
        return counted(value, this.locale);
    }

    /** The words of `key`, its placeholders filled. */
    t(key: WordKey, values?: Readonly<Record<string, string | number>>): string {
        return fill(this.#table[key], values);
    }
}

async function tableOf(language: Locale): Promise<{ language: Locale; table: Table }> {
    if (language === "en") return { language, table: en };
    try {
        const table = await LOADERS[language]();
        return { language, table: isRightToLeft(language) ? runsIsolatedIn(table) : table };
    } catch {
        // The chunk did not load (the network, a page that moved the files): English rather than nothing.
        return { language: "en", table: en };
    }
}
