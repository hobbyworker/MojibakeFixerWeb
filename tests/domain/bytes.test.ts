import { describe, expect, it } from "vitest";
import { BOMS, startsWith, utf16, utf8, withPrefix } from "$domain";

describe("bytes", () => {
    it("UTF-8, a lone surrogate written as U+FFFD", () => {
        expect([...utf8("aé한😀")]).toEqual([0x61, 0xc3, 0xa9, 0xed, 0x95, 0x9c, 0xf0, 0x9f, 0x98, 0x80]);
        expect([...utf8("\ud800")]).toEqual([0xef, 0xbf, 0xbd]);
    });

    it("UTF-16 by code unit, either end first", () => {
        expect([...utf16("a😀", true)]).toEqual([0x61, 0, 0x3d, 0xd8, 0x00, 0xde]);
        expect([...utf16("a😀", false)]).toEqual([0, 0x61, 0xd8, 0x3d, 0xde, 0x00]);
    });

    it("byte order marks", () => {
        const bytes = withPrefix(BOMS["utf-8"], Uint8Array.of(0x61));
        expect([...bytes]).toEqual([0xef, 0xbb, 0xbf, 0x61]);
        expect(startsWith(bytes, BOMS["utf-8"])).toBe(true);
        expect(startsWith(Uint8Array.of(0xef), BOMS["utf-8"])).toBe(false);
    });
});
