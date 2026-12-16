// What the domain asks of the browser. Reading bytes as text is the browser's own (its TextDecoder) — so what this tool
// gives back is what the browser that garbled a text would have read, not a second opinion of it.

import type { CharsetId } from "./charsets";

/** Bytes read as text. */
export interface Reading {
    readonly text: string;
    /** Every byte was part of a character; false when some were not and became U+FFFD. */
    readonly whole: boolean;
}

/** Reads bytes in a charset, the way a browser does. */
export interface Decoder {
    read(charset: CharsetId, bytes: Uint8Array): Reading;
}
