// Garbling on purpose: a text written in one charset and read in another, as a browser reads it — to show what each kind
// of garbling looks like, with the browser's own reading rather than one typed from memory.

import { utf16, utf8 } from "./bytes";
import { charsetKind, type CharsetId } from "./charsets";
import type { Decoder } from "./ports";
import type { Tables } from "./tables";

/** A text, the charset it is written in and the one it is read in. */
export interface Garbling {
    readonly text: string;
    readonly written: CharsetId;
    readonly read: CharsetId;
}

export class Garbler {
    readonly #decoder: Decoder;
    readonly #tables: Tables;

    constructor(decoder: Decoder, tables: Tables) {
        this.#decoder = decoder;
        this.#tables = tables;
    }

    /**
     * `garbling.text` written in its charset and read in the other; null when the first has no bytes for one of its
     * characters, or writes by escapes (ISO-2022-JP). UTF-8 and UTF-16 write every character, U+FFFD too.
     */
    garble(garbling: Garbling): string | null {
        const bytes = this.#written(garbling.text, garbling.written);
        return bytes && this.#decoder.read(garbling.read, bytes).text;
    }

    #written(text: string, charset: CharsetId): Uint8Array | null {
        if (charset === "utf-8") return utf8(text);
        if (charset === "utf-16le" || charset === "utf-16be") return utf16(text, charset === "utf-16le");
        if (charsetKind(charset) === "stateful") return null;
        const { parts } = this.#tables.encode(text, charset);
        if (parts.some((part) => part === null)) return null;
        const out = new Uint8Array(parts.reduce((sum, part) => sum + part!.length, 0));
        let at = 0;
        for (const part of parts) {
            out.set(part!, at);
            at += part!.length;
        }
        return out;
    }
}
