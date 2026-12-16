// Turning a text back into the bytes it was read from. A browser can read every charset but write only UTF-8, so each
// charset's table — character to bytes — is made by reading every byte sequence it has, the first time that charset is
// asked for. A table keeps every sequence that reads as a character, not one: Shift_JIS has hundreds of characters with
// two, and writing back the wrong one gives the wrong bytes. The tables belong to the instance the composition root
// makes; nothing is kept at module level.

import { utf16, utf8 } from "./bytes";
import { charsetKind, type CharsetId } from "./charsets";
import type { Decoder } from "./ports";

/** A charset's table: each code point it reads, with every byte sequence that reads as it, the usual one first. */
export type Table = ReadonlyMap<number, readonly Uint8Array[]>;

/** A text as the bytes of a charset, character by character. */
export interface Encoded {
    /** Each character's bytes; null for U+FFFD, whose bytes were lost before the text got here. */
    readonly parts: readonly (Uint8Array | null)[];
    /** The indices of the parts whose character has other sequences too, and those sequences. */
    readonly choices: readonly { readonly at: number; readonly alternatives: readonly Uint8Array[] }[];
    /** How many characters the charset has no bytes for — then the text was not read in it. */
    readonly foreign: number;
}

/**
 * Lead bytes the WHATWG encoders do not write when another sequence reads as the same character — so they go last:
 * Shift_JIS's NEC-selected IBM extensions (pointers 8272–8835, leads ED–EF) and Big5's HKSCS part (leads below A1).
 */
const LATER_LEADS: Readonly<Partial<Record<CharsetId, (lead: number) => boolean>>> = {
    shift_jis: (lead) => lead >= 0xed && lead <= 0xef,
    big5: (lead) => lead < 0xa1,
};

/** Big5's six characters whose encoder takes the last of their sequences, not the first (WHATWG "index Big5 pointer"). */
const BIG5_LAST: ReadonlySet<number> = new Set([0x2550, 0x255e, 0x2561, 0x256a, 0x5341, 0x5345]);

/** The byte ranges each multi-byte charset's sequences come from: [lead from, lead to, trail from, trail to]. */
const DOUBLE: readonly [number, number, number, number] = [0x80, 0xff, 0x40, 0xff];

export class Tables {
    readonly #decoder: Decoder;
    readonly #tables = new Map<CharsetId, Table>();

    constructor(decoder: Decoder) {
        this.#decoder = decoder;
    }

    /** The table of a charset read through a table (not UTF-8 or UTF-16, not ISO-2022-JP). */
    table(charset: CharsetId): Table {
        let table = this.#tables.get(charset);
        if (!table) {
            table = this.#build(charset);
            this.#tables.set(charset, table);
        }
        return table;
    }

    /** `text` as the bytes of `charset`, character by character. */
    encode(text: string, charset: CharsetId): Encoded {
        if (charset === "utf-8" || charset === "utf-16le" || charset === "utf-16be")
            return this.#unicode(text, charset);
        const table = this.table(charset);
        const parts: (Uint8Array | null)[] = [];
        const choices: { at: number; alternatives: readonly Uint8Array[] }[] = [];
        let foreign = 0;
        for (const char of text) {
            const code = char.codePointAt(0)!;
            if (code === 0xfffd) {
                parts.push(null);
                continue;
            }
            const sequences = table.get(code);
            if (!sequences) {
                foreign++;
                parts.push(null);
                continue;
            }
            if (sequences.length > 1) choices.push({ at: parts.length, alternatives: sequences });
            parts.push(sequences[0]!);
        }
        return { parts, choices, foreign };
    }

    #unicode(text: string, charset: "utf-8" | "utf-16le" | "utf-16be"): Encoded {
        const parts: (Uint8Array | null)[] = [];
        for (const char of text) {
            if (char === "�") parts.push(null);
            else parts.push(charset === "utf-8" ? utf8(char) : utf16(char, charset === "utf-16le"));
        }
        return { parts, choices: [], foreign: 0 };
    }

    #build(charset: CharsetId): Table {
        const found = new Map<number, Uint8Array[]>();
        const add = (bytes: Uint8Array) => {
            const reading = this.#decoder.read(charset, bytes);
            if (!reading.whole) return;
            const code = reading.text.codePointAt(0);
            // One character, and not a byte order mark or nothing at all.
            if (code === undefined || String.fromCodePoint(code) !== reading.text) return;
            const list = found.get(code);
            if (list) list.push(bytes);
            else found.set(code, [bytes]);
        };
        for (let byte = 0; byte <= 0xff; byte++) add(Uint8Array.of(byte));
        if (charsetKind(charset) === "multi") {
            const [leadFrom, leadTo, trailFrom, trailTo] = DOUBLE;
            for (let lead = leadFrom; lead <= leadTo; lead++)
                for (let trail = trailFrom; trail <= trailTo; trail++) add(Uint8Array.of(lead, trail));
            // EUC-JP's third plane (JIS X 0212): 8F and two bytes.
            if (charset === "euc-jp")
                for (let row = 0xa1; row <= 0xfe; row++)
                    for (let cell = 0xa1; cell <= 0xfe; cell++) add(Uint8Array.of(0x8f, row, cell));
        }
        const later = LATER_LEADS[charset];
        for (const [code, list] of found) {
            if (list.length < 2) continue;
            if (later) list.sort((a, b) => Number(later(a[0]!) && a.length > 1) - Number(later(b[0]!) && b.length > 1));
            if (charset === "big5" && BIG5_LAST.has(code)) list.reverse();
        }
        return found;
    }

    /**
     * The characters `bytes` ranges read as in `charset` — the commonly used parts of the national standards, by the
     * rows the standards put them in. Made through the browser's reading, like the tables.
     */
    characters(charset: CharsetId, ranges: readonly CharacterRange[]): ReadonlySet<number> {
        const found = new Set<number>();
        for (const [from, to, trailFrom, trailTo] of ranges) {
            for (let code = from; code <= to; code++) {
                const lead = code >> 8;
                const trail = code & 0xff;
                if (trail < trailFrom || trail > trailTo) continue;
                const reading = this.#decoder.read(charset, Uint8Array.of(lead, trail));
                const point = reading.text.codePointAt(0);
                if (reading.whole && point !== undefined && String.fromCodePoint(point) === reading.text)
                    found.add(point);
            }
        }
        return found;
    }
}

/** Two-byte codes from `from` to `to`, whose second byte is within [trailFrom, trailTo]. */
export type CharacterRange = readonly [from: number, to: number, trailFrom: number, trailTo: number];
