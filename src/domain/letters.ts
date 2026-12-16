// What kind of character a code point is, as far as telling a text from a garbled one needs: the script it belongs to,
// whether it is a symbol garbling tends to leave, a control character, or a sign that bytes were lost.

export type CharClass =
    | "space"
    | "digit"
    | "ascii-letter"
    | "ascii-punct"
    | "latin-letter"
    | "latin-symbol"
    | "punct"
    | "symbol"
    | "box"
    | "combining"
    | "greek"
    | "cyrillic"
    | "hebrew"
    | "arabic"
    | "devanagari"
    | "thai"
    | "hangul"
    | "jamo"
    | "kana"
    | "halfwidth-kana"
    | "han"
    | "han-rare"
    | "cjk-punct"
    | "control"
    | "private"
    | "replacement"
    | "surrogate"
    | "other";

/** The script family a class belongs to, for counting changes of script inside a word; null for those that go with any. */
export type Family = "latin" | "greek" | "cyrillic" | "hebrew" | "arabic" | "devanagari" | "thai" | "hangul" | "cjk";

const between = (code: number, from: number, to: number) => code >= from && code <= to;

export function classify(code: number): CharClass {
    if (code < 0x80) {
        if (code === 0x20 || code === 0x09 || code === 0x0a || code === 0x0d) return "space";
        if (code < 0x20 || code === 0x7f) return "control";
        if (between(code, 0x30, 0x39)) return "digit";
        if (between(code, 0x41, 0x5a) || between(code, 0x61, 0x7a)) return "ascii-letter";
        return "ascii-punct";
    }
    if (code < 0xa0) return "control";
    if (code === 0xa0) return "space";
    if (code < 0xc0) return "latin-symbol";
    if (code === 0xd7 || code === 0xf7) return "latin-symbol";
    if (code < 0x250) return "latin-letter";
    if (between(code, 0x250, 0x2af)) return "latin-letter";
    if (between(code, 0x2b0, 0x2ff)) return "symbol";
    if (between(code, 0x300, 0x36f)) return "combining";
    if (between(code, 0x370, 0x3ff)) return "greek";
    if (between(code, 0x400, 0x52f)) return "cyrillic";
    if (between(code, 0x590, 0x5ff)) return "hebrew";
    if (between(code, 0x600, 0x6ff) || between(code, 0x750, 0x77f)) return "arabic";
    if (between(code, 0x900, 0x97f)) return "devanagari";
    if (between(code, 0xe00, 0xe7f)) return "thai";
    if (between(code, 0x1100, 0x11ff)) return "jamo";
    if (between(code, 0x1e00, 0x1eff)) return "latin-letter";
    if (between(code, 0x2000, 0x200a) || code === 0x202f || code === 0x205f) return "space";
    if (between(code, 0x200b, 0x200f) || between(code, 0x2028, 0x202e) || between(code, 0x2060, 0x206f))
        return "control";
    if (between(code, 0x2010, 0x205e)) return "punct";
    if (code === 0x20ac || code === 0x2122) return "punct";
    if (between(code, 0x2500, 0x259f)) return "box";
    if (between(code, 0x2070, 0x2bff)) return "symbol";
    if (code === 0x3000) return "space";
    if (between(code, 0x3001, 0x303f)) return "cjk-punct";
    if (between(code, 0x3040, 0x30ff) || between(code, 0x31f0, 0x31ff)) return "kana";
    if (between(code, 0x3130, 0x318f)) return "jamo";
    if (between(code, 0x3400, 0x4dbf)) return "han-rare";
    if (between(code, 0x4e00, 0x9fff)) return "han";
    if (between(code, 0xa960, 0xa97f) || between(code, 0xd7b0, 0xd7ff)) return "jamo";
    if (between(code, 0xac00, 0xd7a3)) return "hangul";
    if (between(code, 0xd800, 0xdfff)) return "surrogate";
    if (between(code, 0xe000, 0xf8ff)) return "private";
    if (between(code, 0xf900, 0xfaff)) return "han-rare";
    if (between(code, 0xfb50, 0xfdff) || between(code, 0xfe70, 0xfefe)) return "arabic";
    if (code === 0xfeff) return "control";
    if (between(code, 0xff01, 0xff60) || between(code, 0xffe0, 0xffe6)) return "cjk-punct";
    if (between(code, 0xff61, 0xff9f)) return "halfwidth-kana";
    if (code === 0xfffd) return "replacement";
    if (between(code, 0xfff0, 0xffff)) return "control";
    if (between(code, 0x20000, 0x3ffff)) return "han-rare";
    if (code >= 0xf0000) return "private";
    return "other";
}

const FAMILIES: Readonly<Partial<Record<CharClass, Family>>> = {
    "ascii-letter": "latin",
    "latin-letter": "latin",
    greek: "greek",
    cyrillic: "cyrillic",
    hebrew: "hebrew",
    arabic: "arabic",
    devanagari: "devanagari",
    thai: "thai",
    hangul: "hangul",
    jamo: "hangul",
    kana: "cjk",
    "halfwidth-kana": "cjk",
    han: "cjk",
    "han-rare": "cjk",
};

export function familyOf(type: CharClass): Family | null {
    return FAMILIES[type] ?? null;
}
