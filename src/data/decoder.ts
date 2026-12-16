// Reading bytes in a charset, the way the browser does: its TextDecoder, strict first — so a reading knows whether every
// byte was part of a character — and, when it was not, again without failing, where the bad bytes become U+FFFD. The
// decoders are made once per charset and kept by the instance. IBM437, which no browser reads, comes from a table. The
// charsets' names in the domain are its own; the labels the Encoding standard knows them by are in a table here.

import type { CharsetId, Decoder, Reading } from "$domain";
import { readIbm437 } from "./ibm437";

/** The label the Encoding standard (and TextDecoder) knows each charset by; none for IBM437, which it does not have. */
export const LABELS: Readonly<Record<Exclude<CharsetId, "ibm437">, string>> = {
    "utf-8": "utf-8",
    "utf-16le": "utf-16le",
    "utf-16be": "utf-16be",
    "euc-kr": "euc-kr",
    shift_jis: "shift_jis",
    "euc-jp": "euc-jp",
    "iso-2022-jp": "iso-2022-jp",
    gbk: "gbk",
    big5: "big5",
    "windows-1252": "windows-1252",
    "windows-1250": "windows-1250",
    "windows-1251": "windows-1251",
    "windows-1253": "windows-1253",
    "windows-1254": "windows-1254",
    "windows-1255": "windows-1255",
    "windows-1256": "windows-1256",
    "windows-1257": "windows-1257",
    "windows-1258": "windows-1258",
    "windows-874": "windows-874",
    macintosh: "macintosh",
    "x-mac-cyrillic": "x-mac-cyrillic",
    "koi8-r": "koi8-r",
    "koi8-u": "koi8-u",
    ibm866: "ibm866",
    "iso-8859-2": "iso-8859-2",
    "iso-8859-3": "iso-8859-3",
    "iso-8859-4": "iso-8859-4",
    "iso-8859-5": "iso-8859-5",
    "iso-8859-6": "iso-8859-6",
    "iso-8859-7": "iso-8859-7",
    "iso-8859-8": "iso-8859-8",
    "iso-8859-10": "iso-8859-10",
    "iso-8859-13": "iso-8859-13",
    "iso-8859-14": "iso-8859-14",
    "iso-8859-15": "iso-8859-15",
    "iso-8859-16": "iso-8859-16",
};

/** A decoder of a charset, as far as reading uses it — TextDecoder in a browser. */
export type DecoderFactory = (label: string, fatal: boolean) => { decode(bytes: Uint8Array): string };

export const browserDecoders: DecoderFactory = (label, fatal) => new TextDecoder(label, { fatal });

export class BrowserDecoder implements Decoder {
    readonly #make: DecoderFactory;
    readonly #made = new Map<string, { decode(bytes: Uint8Array): string } | null>();

    constructor(make: DecoderFactory) {
        this.#make = make;
    }

    read(charset: CharsetId, bytes: Uint8Array): Reading {
        if (charset === "ibm437") return { text: readIbm437(bytes), whole: true };
        const strict = this.#decoder(LABELS[charset], true);
        const loose = this.#decoder(LABELS[charset], false);
        if (!strict || !loose) return { text: "", whole: false };
        try {
            return { text: strict.decode(bytes), whole: true };
        } catch {
            // Bytes that are not all characters in it (TypeError): read again, the bad ones as U+FFFD.
            return { text: loose.decode(bytes), whole: false };
        }
    }

    #decoder(label: string, fatal: boolean): { decode(bytes: Uint8Array): string } | null {
        const key = `${label}:${fatal}`;
        if (!this.#made.has(key)) {
            try {
                this.#made.set(key, this.#make(label, fatal));
            } catch {
                // A label this browser does not know (RangeError): nothing reads in it.
                this.#made.set(key, null);
            }
        }
        return this.#made.get(key)!;
    }
}
