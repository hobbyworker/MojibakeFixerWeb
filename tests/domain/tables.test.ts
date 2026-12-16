import { describe, expect, it } from "vitest";
import { Tables, type CharsetId, type Decoder, type Reading } from "$domain";
import { ChromeDecoder } from "../support/chrome";

/** A charset of three bytes: 41 is A, C0 and C1 are both À. Counts what it is asked. */
class TinyDecoder implements Decoder {
    calls = 0;
    read(_charset: CharsetId, bytes: Uint8Array): Reading {
        this.calls++;
        const text = [...bytes]
            .map((byte) => (byte === 0x41 ? "A" : byte === 0xc0 || byte === 0xc1 ? "À" : ""))
            .join("");
        return { text, whole: text.length === bytes.length };
    }
}

const hex = (bytes: Uint8Array | null | undefined) =>
    bytes ? [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("") : null;

describe("a table made through a decoder", () => {
    it("keeps every sequence of a character, and is made once", () => {
        const decoder = new TinyDecoder();
        const tables = new Tables(decoder);
        const table = tables.table("windows-1252");
        expect(table.get(0x41)?.map(hex)).toEqual(["41"]);
        expect(table.get(0xc0)?.map(hex)).toEqual(["c0", "c1"]);
        expect(table.size).toBe(2);
        const calls = decoder.calls;
        tables.table("windows-1252");
        expect(decoder.calls).toBe(calls);
    });

    it("turns a text into parts, counting characters it does not have and keeping lost ones as nothing", () => {
        const encoded = new Tables(new TinyDecoder()).encode("AÀ�B", "windows-1252");
        expect(encoded.parts.map(hex)).toEqual(["41", "c0", null, null]);
        expect(encoded.foreign).toBe(1);
        expect(encoded.choices.map((each) => [each.at, each.alternatives.map(hex)])).toEqual([[1, ["c0", "c1"]]]);
    });

    it("writes UTF-8 and UTF-16 by arithmetic", () => {
        const decoder = new TinyDecoder();
        const tables = new Tables(decoder);
        expect(tables.encode("한😀", "utf-8").parts.map(hex)).toEqual(["ed959c", "f09f9880"]);
        expect(tables.encode("한", "utf-16le").parts.map(hex)).toEqual(["5cd5"]);
        expect(tables.encode("한", "utf-16be").parts.map(hex)).toEqual(["d55c"]);
        expect(decoder.calls).toBe(0);
    });
});

describe("the tables Chrome's reading makes", () => {
    const tables = new Tables(new ChromeDecoder());
    /** The sequences of `length` bytes or fewer beyond the first of each character. */
    const extra = (charset: CharsetId, length = 2) =>
        [...tables.table(charset).values()].reduce(
            (sum, each) => sum + Math.max(0, each.filter((bytes) => bytes.length <= length).length - 1),
            0,
        );

    it("have as many sequences that read as a character already read as Chrome has", () => {
        expect(extra("shift_jis")).toBe(398);
        expect(extra("big5")).toBe(100);
        expect(extra("euc-jp")).toBe(10);
        expect(extra("gbk")).toBe(2);
        expect(extra("euc-kr")).toBe(0);
        // EUC-JP's third plane (8F and two bytes) has characters the other two planes have too.
        expect(extra("euc-jp", 3)).toBe(291);
        for (const sequences of tables.table("euc-jp").values())
            expect(sequences[0]!.length).toBe(Math.min(...sequences.map((each) => each.length)));
    });

    it("put first the sequence the WHATWG encoder writes", () => {
        // ∵: JIS X 0208's, then NEC's row 13, then IBM's extension.
        expect(tables.table("shift_jis").get(0x2235)?.map(hex)).toEqual(["81e6", "879a", "fa5b"]);
        // 纊: IBM's extension before NEC's selection of it (ED–EE).
        expect(tables.table("shift_jis").get(0x7e8a)?.map(hex)).toEqual(["fa5c", "ed40"]);
        // 卅 and ═: two of the six Big5 writes by their last sequence.
        expect(tables.table("big5").get(0x5341)?.map(hex)).toEqual(["a451", "a2cc"]);
        expect(tables.table("big5").get(0x2550)?.map(hex)).toEqual(["f9f9", "a2a4"]);
    });

    it("read the commonly used rows of the national standards", () => {
        expect(tables.characters("euc-kr", [[0xb0a1, 0xc8fe, 0xa1, 0xfe]]).size).toBe(2350);
        expect(tables.characters("gbk", [[0xb0a1, 0xd7f9, 0xa1, 0xfe]]).size).toBe(3755);
        expect(tables.characters("euc-jp", [[0xb0a1, 0xcfd3, 0xa1, 0xfe]]).size).toBe(2965);
    });
});
