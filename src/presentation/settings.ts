// The preferences in force for one element, shared by its models, and the locale the page shows it in — which, while
// the language setting is the page's, is the language texts are taken to be in. Each model changes its own part, the
// whole is kept, and every model hears the change.

import { settled, type Keeping, type Language, type LanguageChoice, type Preferences } from "$domain";
import { textLanguageOf, type Locale } from "./language";

export class Settings {
    readonly #keeping: Keeping;
    readonly #listeners = new Set<() => void>();
    readonly #unwatch: () => void;
    #current: Preferences;
    #locale: Locale = "en";

    constructor(keeping: Keeping) {
        this.#keeping = keeping;
        this.#current = keeping.load();
        this.#unwatch = keeping.watch((preferences) => this.#adopt(preferences));
    }

    get current(): Preferences {
        return this.#current;
    }

    get locale(): Locale {
        return this.#locale;
    }

    /** The language the page is in, as texts are taken to be in it. */
    get pageLanguage(): Language {
        return textLanguageOf(this.#locale);
    }

    /** The language texts are taken to be in now: the one chosen, or the page's. */
    get language(): LanguageChoice {
        const setting = this.#current.language;
        return setting === "page" ? this.pageLanguage : setting;
    }

    /** Changes `change`'s part of the preferences and keeps the whole. */
    update(change: Partial<Preferences>): void {
        this.#current = settled({ ...this.#current, ...change });
        this.#keeping.save(this.#current);
        this.#tell();
    }

    /** The page shows the fixer in `locale` now. */
    setLocale(locale: Locale): void {
        if (locale === this.#locale) return;
        this.#locale = locale;
        this.#tell();
    }

    /** `run` at each change, until the returned function is called. */
    subscribe(run: () => void): () => void {
        this.#listeners.add(run);
        return () => {
            this.#listeners.delete(run);
        };
    }

    dispose(): void {
        this.#unwatch();
        this.#listeners.clear();
    }

    /**
     * What another tab kept, taken without keeping it again: that tab has kept it already, and a save here would be
     * heard there — two tabs that differ would answer each other for ever. Each page stays on its own tab.
     */
    #adopt(preferences: Preferences): void {
        this.#current = { ...preferences, tab: this.#current.tab };
        this.#tell();
    }

    #tell(): void {
        for (const listener of this.#listeners) listener();
    }
}
