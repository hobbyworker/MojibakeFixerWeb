// The explanations, in the language shown: a chunk for each language, loaded the first time they are shown — the fixer
// itself never waits for them. A chunk that cannot be loaded shows the English. A language written right to left has
// the numbers and code in its sentences isolated left to right, as written.

import { isRightToLeft, type Locale } from "$presentation";
import type { Explanation } from "./explain/table";
import { runsIsolatedIn } from "./format";

/** Each language's explanations, as a chunk of its own. */
const LOADERS: Readonly<Record<Locale, () => Promise<Explanation>>> = {
    en: () => import("./explain/en").then((module) => module.en),
    ko: () => import("./explain/ko").then((module) => module.ko),
    ja: () => import("./explain/ja").then((module) => module.ja),
    "zh-hans": () => import("./explain/zh-hans").then((module) => module.zhHans),
    "zh-hant": () => import("./explain/zh-hant").then((module) => module.zhHant),
    id: () => import("./explain/id").then((module) => module.id),
    es: () => import("./explain/es").then((module) => module.es),
    "es-419": () => import("./explain/es-419").then((module) => module.es419),
    fr: () => import("./explain/fr").then((module) => module.fr),
    pt: () => import("./explain/pt").then((module) => module.pt),
    "pt-br": () => import("./explain/pt-br").then((module) => module.ptBr),
    vi: () => import("./explain/vi").then((module) => module.vi),
    de: () => import("./explain/de").then((module) => module.de),
    it: () => import("./explain/it").then((module) => module.it),
    pl: () => import("./explain/pl").then((module) => module.pl),
    ru: () => import("./explain/ru").then((module) => module.ru),
    th: () => import("./explain/th").then((module) => module.th),
    ar: () => import("./explain/ar").then((module) => module.ar),
    nl: () => import("./explain/nl").then((module) => module.nl),
    sv: () => import("./explain/sv").then((module) => module.sv),
    tr: () => import("./explain/tr").then((module) => module.tr),
    hi: () => import("./explain/hi").then((module) => module.hi),
};

const FALLBACK: Locale = "en";

export class Explanations {
    /** The table shown; null until the first one is there. */
    table: Explanation | null = $state.raw(null);
    #shown: Locale | null = null;
    #requested: Locale | null = null;

    /** Shows the explanations in `language` — English if its chunk cannot be loaded. */
    async show(language: Locale): Promise<void> {
        this.#requested = language;
        if (this.#shown === language) return;
        const table = await tableOf(language);
        // A newer choice may have come while this one loaded.
        if (this.#requested !== language || table === null) return;
        this.table = table;
        this.#shown = language;
    }
}

async function tableOf(language: Locale): Promise<Explanation | null> {
    try {
        const table = await LOADERS[language]();
        return isRightToLeft(language) ? runsIsolatedIn(table) : table;
    } catch {
        // The chunk did not load (the network, a page that moved the files): the English, or nothing yet.
        return language === FALLBACK ? null : tableOf(FALLBACK);
    }
}
