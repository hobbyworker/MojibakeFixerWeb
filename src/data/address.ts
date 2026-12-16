// The page's address, through the browser's history — the shape of the presentation's Address port. The fixer's place
// is a query parameter of its own: `?tab=fix` or `?tab=explain` opens that tab; with none, or a value it does not
// know, the page opens the tab used last. It is read, and written when someone changes the tab, without a step in the
// history: every other parameter (the redirects' utm_* among them), the path and the fragment kept. A page that will
// not let it (a sandboxed frame, a document with an opaque origin) throws; the address is then left as it is.

import type { Tab } from "$domain";
import { decoded, TAB_CODES } from "./codes";

const TAB = "tab";

/** The parts of the browser's location and history this uses. */
export interface PageLocation {
    readonly pathname: string;
    readonly search: string;
    readonly hash: string;
}

export interface PageHistory {
    readonly state: unknown;
    replaceState(state: unknown, unused: string, url: string): void;
}

export class BrowserAddress {
    readonly #location: PageLocation;
    readonly #history: PageHistory;

    constructor(location: PageLocation, history: PageHistory) {
        this.#location = location;
        this.#history = history;
    }

    read(): Tab | null {
        return decoded(TAB_CODES, new URLSearchParams(this.#location.search).get(TAB));
    }

    write(tab: Tab): void {
        const params = new URLSearchParams(this.#location.search);
        params.set(TAB, TAB_CODES[tab]);
        const search = `?${params.toString()}`;
        if (search === this.#location.search) return;
        try {
            // The page's own state is kept: a router of the page may keep something there.
            this.#history.replaceState(
                this.#history.state,
                "",
                `${this.#location.pathname}${search}${this.#location.hash}`,
            );
        } catch {
            // The page will not let the address change: the tab still turns, only the address stays.
        }
    }
}
