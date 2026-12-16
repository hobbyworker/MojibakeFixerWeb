// <mojibake-fixer>: the mojibake fixer as an element of someone else's page. It draws in a shadow root of its own, so
// the page's styles and its own never meet. This file keeps the lifecycle only — compose.ts puts the parts together.
//
// Language: the element's `lang`, or the nearest ancestor's (usually <html lang>), followed when the page changes it;
// only when no element says one, the browser's; else English. Light or dark is the CSS colour scheme the page gives the
// element — `mojibake-fixer { color-scheme: inherit; }` passes the page's on — and else the device's setting.
//
// Event: `mojibake-fixer`, bubbling out to the page, its detail what happened (FixerEvent — kinds and numbers, never a
// text pasted, a result or a file's name). A build of its own can subclass the element and give buttonRowItem() —
// drawn at the end of the row of tabs — and footer() — at the bottom — each in the fixer's colours and language, then
// define it with defineMojibakeFixer.

import type { AppButtonRowItem, AppFooter } from "$ui";
import { compose } from "./compose";
import { TAG } from "./names";

export class MojibakeFixerElement extends HTMLElement {
    #teardown: (() => void) | null = null;

    /** What the fixer draws at the end of the row of tabs; none here. A build of its own overrides it. */
    protected buttonRowItem(): AppButtonRowItem | null {
        return null;
    }

    /** What the fixer draws at its bottom; none here. A build of its own overrides it. */
    protected footer(): AppFooter | null {
        return null;
    }

    connectedCallback(): void {
        if (this.#teardown) return;
        this.#teardown = compose(this.shadowRoot ?? this.attachShadow({ mode: "open" }), this, {
            buttonRowItem: this.buttonRowItem(),
            footer: this.footer(),
        });
    }

    disconnectedCallback(): void {
        this.#teardown?.();
        this.#teardown = null;
    }
}

/** Defines `tag` as `ctor` — the fixer, or a build's subclass of it — once; a page may load the module twice. */
export function defineMojibakeFixer(tag: string = TAG, ctor: CustomElementConstructor = MojibakeFixerElement): void {
    if (!customElements.get(tag)) customElements.define(tag, ctor);
}
