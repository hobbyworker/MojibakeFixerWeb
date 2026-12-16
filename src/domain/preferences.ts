// What someone chose that outlives the page: the language garbled texts are taken to be in, whether a file saved as
// UTF-8 starts with a byte order mark, and the tab used last. Never a text, a file, its name or a result.

import { isLanguage, type LanguageChoice } from "./languages";
import { isTab, type Tab } from "./tabs";

/** The language texts are taken to be in: the page's, one chosen, or none in particular. */
export type LanguageSetting = LanguageChoice | "page";

/** A byte order mark in front of a saved file: for tables only (CSV, TSV), always, or never. */
export const BOM_SETTINGS = ["auto", "on", "off"] as const;

export type BomSetting = (typeof BOM_SETTINGS)[number];

export interface Preferences {
    readonly language: LanguageSetting;
    readonly bom: BomSetting;
    readonly tab: Tab;
}

export const DEFAULT_PREFERENCES: Preferences = { language: "page", bom: "auto", tab: "fix" };

/** Where preferences are kept. It reads what it can and gives null for nothing kept or nothing it understands. */
export interface PreferencesStore {
    load(): Preferences | null;
    save(preferences: Preferences): void;
    /** Hears preferences saved elsewhere (another tab); gives back what stops it. */
    watch(listener: (preferences: Preferences | null) => void): () => void;
}

/** Keeping preferences. */
export class Keeping {
    readonly #store: PreferencesStore;

    constructor(store: PreferencesStore) {
        this.#store = store;
    }

    /** What was kept, or the defaults. */
    load(): Preferences {
        return settled(this.#store.load());
    }

    save(preferences: Preferences): void {
        this.#store.save(settled(preferences));
    }

    /** Hears preferences saved in another tab. */
    watch(listener: (preferences: Preferences) => void): () => void {
        return this.#store.watch((preferences) => listener(settled(preferences)));
    }
}

/** `preferences` made sound: each value one known — the default for one that is not. */
export function settled(preferences: Preferences | null): Preferences {
    if (!preferences) return DEFAULT_PREFERENCES;
    const { language, bom, tab } = preferences;
    return {
        language: language === "page" || language === "any" || isLanguage(language) ? language : "page",
        bom: bom === "on" || bom === "off" ? bom : "auto",
        tab: isTab(tab) ? tab : "fix",
    };
}
