// The clipboard: the browser's asynchronous one. It is there only in a secure context (https, localhost); a page served
// otherwise, or a browser that refuses (permissions, a frame without clipboard-write), gets false — never a rejection.

/** The part of the browser's clipboard this uses. */
export interface TextClipboard {
    writeText(text: string): Promise<void>;
}

/** Copies text with the browser's clipboard — the shape of the presentation's Clipboard port. */
export class BrowserClipboard {
    readonly #clipboard: TextClipboard | undefined;

    /** `clipboard` is `navigator.clipboard`, undefined outside a secure context. */
    constructor(clipboard: TextClipboard | undefined) {
        this.#clipboard = clipboard;
    }

    /** Copies `text` at once — call it inside the press — and says whether the browser let it. */
    write(text: string): Promise<boolean> {
        if (!this.#clipboard) return Promise.resolve(false);
        try {
            return this.#clipboard.writeText(text).then(
                () => true,
                () => false,
            );
        } catch {
            // A browser that throws instead of rejecting.
            return Promise.resolve(false);
        }
    }
}
