// The two charsets whose bytes follow from a character by arithmetic alone — UTF-8 and UTF-16 — written here, for the
// domain has no TextEncoder (and needs UTF-16 too). Reading them back is the browser's (the Decoder port).

/** `text` in UTF-8. A lone surrogate is written as U+FFFD, as TextEncoder does. Counted first, then written in place. */
export function utf8(text: string): Uint8Array {
    let length = 0;
    for (const char of text) {
        const code = codeOf(char);
        length += code < 0x80 ? 1 : code < 0x800 ? 2 : code < 0x10000 ? 3 : 4;
    }
    const out = new Uint8Array(length);
    let at = 0;
    for (const char of text) {
        const code = codeOf(char);
        if (code < 0x80) out[at++] = code;
        else if (code < 0x800) {
            out[at++] = 0xc0 | (code >> 6);
            out[at++] = 0x80 | (code & 0x3f);
        } else if (code < 0x10000) {
            out[at++] = 0xe0 | (code >> 12);
            out[at++] = 0x80 | ((code >> 6) & 0x3f);
            out[at++] = 0x80 | (code & 0x3f);
        } else {
            out[at++] = 0xf0 | (code >> 18);
            out[at++] = 0x80 | ((code >> 12) & 0x3f);
            out[at++] = 0x80 | ((code >> 6) & 0x3f);
            out[at++] = 0x80 | (code & 0x3f);
        }
    }
    return out;
}

function codeOf(char: string): number {
    const code = char.codePointAt(0)!;
    return code >= 0xd800 && code <= 0xdfff ? 0xfffd : code;
}

/** `text` in UTF-16, code unit by code unit — little or big end first. */
export function utf16(text: string, littleEndian: boolean): Uint8Array {
    const out = new Uint8Array(text.length * 2);
    for (let at = 0; at < text.length; at++) {
        const unit = text.charCodeAt(at);
        out[2 * at + (littleEndian ? 0 : 1)] = unit & 0xff;
        out[2 * at + (littleEndian ? 1 : 0)] = unit >> 8;
    }
    return out;
}

/** The byte order marks a file may start with. */
export const BOMS = {
    "utf-8": [0xef, 0xbb, 0xbf],
    "utf-16le": [0xff, 0xfe],
    "utf-16be": [0xfe, 0xff],
} as const;

/** `bytes` with `prefix` in front. */
export function withPrefix(prefix: readonly number[], bytes: Uint8Array): Uint8Array {
    const out = new Uint8Array(prefix.length + bytes.length);
    out.set(prefix, 0);
    out.set(bytes, prefix.length);
    return out;
}

/** Whether `bytes` begin with `prefix`. */
export function startsWith(bytes: Uint8Array, prefix: readonly number[]): boolean {
    return prefix.length <= bytes.length && prefix.every((byte, at) => bytes[at] === byte);
}
