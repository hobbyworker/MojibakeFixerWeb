// A decoder that reads as Chrome does, for the tests — which run in Node, whose TextDecoder reads EUC-KR, Big5, EUC-JP and
// Shift_JIS differently (it lacks thousands of characters Chrome has). It is the WHATWG Encoding standard's decoders
// (how many bytes a character takes, what a bad byte does to the next) over the tables Chrome read, measured once in
// Chrome 159 into fixtures/chrome.json.gz with every byte and byte pair; tests/support.test.ts checks it against
// Chrome's own readings of random bytes in the same fixture. UTF-8 and UTF-16 Node reads by the standard as Chrome does
// (checked the same way); IBM437 is the data layer's own.

import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import type { CharsetId, Decoder, Reading } from "$domain";
import { BrowserDecoder } from "$data";

interface Fixture {
    readonly chrome: string;
    readonly single: Readonly<Record<string, readonly number[]>>;
    readonly double: Readonly<Record<string, string>>;
    readonly triple: Readonly<Record<string, string>>;
    readonly many: Readonly<Record<string, Readonly<Record<string, string>>>>;
    readonly samples: Readonly<Record<string, readonly (readonly [string, string, boolean])[]>>;
}

export const FIXTURE: Fixture = JSON.parse(
    gunzipSync(readFileSync(new URL("../fixtures/chrome.json.gz", import.meta.url))).toString("utf8"),
) as Fixture;

const ERROR = 0xffffffff;
const MANY = 0xfffffffe;

const words = (base64: string) => {
    const bytes = Buffer.from(base64, "base64");
    return new Uint32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4);
};

const DOUBLE: Record<string, Uint32Array> = Object.fromEntries(
    Object.entries(FIXTURE.double).map(([charset, base64]) => [charset, words(base64)]),
);
const JIS0212 = words(FIXTURE.triple["euc-jp"]!);

/** What Chrome read a pair as: a code point, several (Big5's four), or null. */
function pair(charset: string, lead: number, trail: number): string | null {
    if (lead < 0x80 || trail < 0x40) return null;
    const code = DOUBLE[charset]![(lead - 0x80) * 192 + (trail - 0x40)]!;
    if (code === ERROR) return null;
    if (code === MANY) return FIXTURE.many[charset]![`${lead.toString(16)} ${trail.toString(16)}`] ?? null;
    return String.fromCodePoint(code);
}

const isAscii = (byte: number) => byte < 0x80;
const between = (byte: number, from: number, to: number) => byte >= from && byte <= to;

/**
 * What is left to read, in order, with some put back to be read again first. Read by an index: Array.shift moves the
 * whole array each time, and a long text read with it takes time that grows with its square.
 */
class Pending<T> {
    readonly #items: ArrayLike<T>;
    readonly #back: T[] = [];
    #at = 0;

    constructor(items: ArrayLike<T>) {
        this.#items = items;
    }

    get left(): boolean {
        return this.#back.length > 0 || this.#at < this.#items.length;
    }

    take(): T | undefined {
        if (this.#back.length > 0) return this.#back.pop();
        return this.#at < this.#items.length ? this.#items[this.#at++] : undefined;
    }

    /** Puts `items` back, to be read next in this order. */
    putBack(...items: T[]): void {
        for (let at = items.length - 1; at >= 0; at--) this.#back.push(items[at]!);
    }

    stop(): void {
        this.#back.length = 0;
        this.#at = this.#items.length;
    }
}

/** One standard decoder: bytes in, text out, and whether a byte was bad. */
type Read = (bytes: Uint8Array) => { text: string; whole: boolean };

function single(charset: string): Read {
    const table = FIXTURE.single[charset]!;
    return (bytes) => {
        let text = "";
        let whole = true;
        for (const byte of bytes) {
            const code = table[byte]!;
            if (code < 0) {
                text += "�";
                whole = false;
            } else text += String.fromCodePoint(code);
        }
        return { text, whole };
    };
}

/**
 * The two-byte decoders (EUC-KR, Shift_JIS, Big5, GBK without its four-byte sequences): a lead byte waits for a trail;
 * a pair that is no character is an error, and its trail, if ASCII, is read again on its own.
 */
function double(charset: string, isLead: (byte: number) => boolean, alone: (byte: number) => string | null): Read {
    return (bytes) => {
        let text = "";
        let whole = true;
        let lead = 0;
        const queue = new Pending<number>(bytes);
        while (queue.left) {
            const byte = queue.take()!;
            if (lead !== 0) {
                const read = pair(charset, lead, byte);
                lead = 0;
                if (read !== null) text += read;
                else {
                    if (isAscii(byte)) queue.putBack(byte);
                    text += "�";
                    whole = false;
                }
                continue;
            }
            const own = alone(byte);
            if (own !== null) text += own;
            else if (isLead(byte)) lead = byte;
            else {
                text += "�";
                whole = false;
            }
        }
        if (lead !== 0) {
            text += "�";
            whole = false;
        }
        return { text, whole };
    };
}

const asciiAlone = (byte: number) => (isAscii(byte) ? String.fromCharCode(byte) : null);

/** GBK, with gb18030's four-byte sequences read by Node (they are arithmetic on ranges, not a table that differs). */
function gbk(): Read {
    const node = new TextDecoder("gb18030");
    return (bytes) => {
        let text = "";
        let whole = true;
        const bad = () => {
            text += "�";
            whole = false;
        };
        const queue = new Pending<number>(bytes);
        while (queue.left) {
            const first = queue.take()!;
            if (isAscii(first)) text += String.fromCharCode(first);
            else if (first === 0x80) text += "€";
            else if (first === 0xff) bad();
            else {
                const second = queue.take();
                if (second === undefined) bad();
                else if (between(second, 0x30, 0x39)) {
                    // Cut off at the end, a four-byte sequence is one error and nothing is read again.
                    const third = queue.take();
                    if (third === undefined) {
                        bad();
                        continue;
                    }
                    if (!between(third, 0x81, 0xfe)) {
                        queue.putBack(second, third);
                        bad();
                        continue;
                    }
                    const fourth = queue.take();
                    if (fourth === undefined) {
                        bad();
                        continue;
                    }
                    if (!between(fourth, 0x30, 0x39)) {
                        queue.putBack(second, third, fourth);
                        bad();
                        continue;
                    }
                    const read = node.decode(Uint8Array.of(first, second, third, fourth));
                    if (read === "�") bad();
                    else text += read;
                } else {
                    const read = pair("gbk", first, second);
                    if (read !== null) text += read;
                    else {
                        if (isAscii(second)) queue.putBack(second);
                        bad();
                    }
                }
            }
        }
        return { text, whole };
    };
}

/** EUC-JP: 8E and a half-width katakana byte, 8F and two bytes of JIS X 0212, or two bytes of JIS X 0208. */
function eucJp(): Read {
    return (bytes) => {
        let text = "";
        let whole = true;
        let lead = 0;
        let jis0212 = false;
        const bad = () => {
            text += "�";
            whole = false;
        };
        const queue = new Pending<number>(bytes);
        while (queue.left) {
            const byte = queue.take()!;
            if (lead === 0x8e && between(byte, 0xa1, 0xdf)) {
                lead = 0;
                text += String.fromCharCode(0xff61 - 0xa1 + byte);
                continue;
            }
            if (lead === 0x8f && between(byte, 0xa1, 0xfe)) {
                jis0212 = true;
                lead = byte;
                continue;
            }
            if (lead !== 0) {
                const first = lead;
                lead = 0;
                let read: string | null = null;
                if (between(first, 0xa1, 0xfe) && between(byte, 0xa1, 0xfe)) {
                    if (jis0212) {
                        const code = JIS0212[(first - 0xa1) * 94 + (byte - 0xa1)]!;
                        read = code === ERROR ? null : String.fromCodePoint(code);
                    } else read = pair("euc-jp", first, byte);
                }
                jis0212 = false;
                if (read !== null) text += read;
                else {
                    if (isAscii(byte)) queue.putBack(byte);
                    bad();
                }
                continue;
            }
            if (isAscii(byte)) text += String.fromCharCode(byte);
            else if (byte === 0x8e || byte === 0x8f || between(byte, 0xa1, 0xfe)) lead = byte;
            else bad();
        }
        if (lead !== 0) bad();
        return { text, whole };
    };
}

/**
 * ISO-2022-JP: escape sequences switch between ASCII, JIS Roman, half-width katakana and JIS X 0208 (two bytes, the same
 * table EUC-JP reads with the high bits set). Two escape sequences with nothing between them are an error.
 */
function iso2022jp(): Read {
    type State = "ascii" | "roman" | "katakana" | "lead" | "trail" | "escape-start" | "escape";
    return (bytes) => {
        let text = "";
        let whole = true;
        let state: State = "ascii";
        let output: State = "ascii";
        let lead = 0;
        let flag = false;
        const bad = () => {
            text += "\uFFFD";
            whole = false;
        };
        const emit = (char: string) => {
            flag = false;
            text += char;
        };
        const queue = new Pending<number | null>([...bytes, null]);
        while (queue.left) {
            const byte = queue.take()!;
            switch (state) {
                case "ascii":
                case "roman":
                case "katakana":
                case "lead":
                    if (byte === 0x1b) state = "escape-start";
                    else if (byte === null) queue.stop();
                    else if (state === "ascii" && byte < 0x80 && byte !== 0x0e && byte !== 0x0f)
                        emit(String.fromCharCode(byte));
                    else if (state === "roman" && byte === 0x5c) emit("\u00A5");
                    else if (state === "roman" && byte === 0x7e) emit("\u203E");
                    else if (state === "roman" && byte < 0x80 && byte !== 0x0e && byte !== 0x0f)
                        emit(String.fromCharCode(byte));
                    else if (state === "katakana" && between(byte, 0x21, 0x5f))
                        emit(String.fromCharCode(0xff61 - 0x21 + byte));
                    else if (state === "lead" && between(byte, 0x21, 0x7e)) {
                        flag = false;
                        lead = byte;
                        state = "trail";
                    } else {
                        flag = false;
                        bad();
                    }
                    break;
                case "trail":
                    if (byte === 0x1b) {
                        state = "escape-start";
                        bad();
                    } else if (byte !== null && between(byte, 0x21, 0x7e)) {
                        state = "lead";
                        const read = pair("euc-jp", lead | 0x80, byte | 0x80);
                        if (read === null) bad();
                        else text += read;
                    } else {
                        state = "lead";
                        if (byte === null) queue.putBack(null);
                        bad();
                    }
                    break;
                case "escape-start":
                    if (byte === 0x24 || byte === 0x28) {
                        lead = byte;
                        state = "escape";
                    } else {
                        queue.putBack(byte);
                        flag = false;
                        state = output;
                        bad();
                    }
                    break;
                case "escape": {
                    const first = lead;
                    lead = 0;
                    let next: State | null = null;
                    if (first === 0x28 && byte === 0x42) next = "ascii";
                    else if (first === 0x28 && byte === 0x4a) next = "roman";
                    else if (first === 0x28 && byte === 0x49) next = "katakana";
                    else if (first === 0x24 && (byte === 0x40 || byte === 0x42)) next = "lead";
                    if (next !== null) {
                        state = output = next;
                        const twice = flag;
                        flag = true;
                        if (twice) bad();
                    } else {
                        queue.putBack(first, byte);
                        flag = false;
                        state = output;
                        bad();
                    }
                    break;
                }
            }
        }
        return { text, whole };
    };
}

/** What Node reads by the standard as Chrome does, fatal first. */
function node(label: string): Read {
    const strict = new TextDecoder(label, { fatal: true, ignoreBOM: false });
    const loose = new TextDecoder(label, { ignoreBOM: false });
    return (bytes) => {
        try {
            return { text: strict.decode(bytes), whole: true };
        } catch {
            return { text: loose.decode(bytes), whole: false };
        }
    };
}

const SINGLE_BYTE = Object.keys(FIXTURE.single).filter((charset) => !(charset in FIXTURE.double));

const READERS: Partial<Record<string, Read>> = {
    ...Object.fromEntries(SINGLE_BYTE.map((charset) => [charset, single(charset)])),
    "euc-kr": double("euc-kr", (byte) => between(byte, 0x81, 0xfe), asciiAlone),
    shift_jis: double(
        "shift_jis",
        (byte) => between(byte, 0x81, 0x9f) || between(byte, 0xe0, 0xfc),
        (byte) =>
            isAscii(byte) || byte === 0x80
                ? String.fromCharCode(byte)
                : between(byte, 0xa1, 0xdf)
                  ? String.fromCharCode(0xff61 - 0xa1 + byte)
                  : null,
    ),
    big5: double("big5", (byte) => between(byte, 0x81, 0xfe), asciiAlone),
    gbk: gbk(),
    "euc-jp": eucJp(),
    "utf-8": node("utf-8"),
    "utf-16le": node("utf-16le"),
    "utf-16be": node("utf-16be"),
    "iso-2022-jp": iso2022jp(),
};

/** Reads as Chrome 159 did. */
export class ChromeDecoder implements Decoder {
    readonly #own = new BrowserDecoder(() => {
        throw new RangeError("only IBM437 is the data layer's own here");
    });

    read(charset: CharsetId, bytes: Uint8Array): Reading {
        if (charset === "ibm437") return this.#own.read(charset, bytes);
        const read = READERS[charset];
        if (!read) throw new Error(`no reader for ${charset}`);
        return read(bytes);
    }
}
