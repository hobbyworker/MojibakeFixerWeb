// The language the page around the element is in: the element's `lang`, or its nearest ancestor's — and only when nothing
// says one, the browser's languages. Which of its languages the fixer then speaks is the presentation's choice
// (pickLocale); this only reads, and hears the page change it.

/** What the page says of its language — the shape of the presentation's PageReading. */
export interface LanguageReading {
    /** The `lang` of the element or its nearest ancestor with one, as written; "" says it is unknown. Null: none. */
    readonly declared: string | null;
    /** The browser's languages, most wanted first. */
    readonly browser: readonly string[];
}

/** The parts of the page this reads. */
export interface LanguagePage {
    readonly host: Element;
    /** The document's root, watched for a `lang` changed anywhere below it. */
    readonly root: Node;
    readonly languages: readonly string[];
    /** Watches `root` for a changed `lang` — observeLanguage in a browser. */
    readonly observe: (root: Node, changed: () => void) => { disconnect(): void };
}

/** Reads the page's language for the element `page.host`. */
export class PageLanguage {
    readonly #page: LanguagePage;

    constructor(page: LanguagePage) {
        this.#page = page;
    }

    read(): LanguageReading {
        return {
            declared: this.#page.host.closest("[lang]")?.getAttribute("lang") ?? null,
            browser: [...this.#page.languages],
        };
    }

    /** Hears the page change a `lang`; gives back what stops it. */
    watch(run: (reading: LanguageReading) => void): () => void {
        const observer = this.#page.observe(this.#page.root, () => run(this.read()));
        return () => observer.disconnect();
    }
}

/** Watches `root` and everything below it for a changed `lang`. */
export function observeLanguage(root: Node, changed: () => void): { disconnect(): void } {
    const observer = new MutationObserver(changed);
    observer.observe(root, { attributes: true, attributeFilter: ["lang"], subtree: true });
    return observer;
}
