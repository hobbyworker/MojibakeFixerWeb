import { describe, expect, it } from "vitest";
import { counted, fileSize, fill, leftToRightRuns, runsIsolatedIn, withoutIsolates } from "$ui";

describe("filling", () => {
    it("puts each value in its placeholder, and leaves one without a value as written", () => {
        expect(fill("{written}(으)로 쓴 글", { written: "UTF-8" })).toBe("UTF-8(으)로 쓴 글");
        expect(fill("중괄호 {…} {missing}")).toBe("중괄호 {…} {missing}");
    });
});

describe("numbers", () => {
    it("count in the language shown, with the digits 0–9", () => {
        expect(counted(1234567, "en")).toBe("1,234,567");
        expect(counted(1234567, "ar-u-nu-latn")).toMatch(/^1.234.567$/);
    });

    it("say a file's size in its unit", () => {
        expect(fileSize(46, "en")).toMatch(/^46\s?byte/);
        expect(fileSize(10_000_000, "en")).toMatch(/^10\s?MB$/);
    });
});

describe("right to left", () => {
    it("isolates numbers and code left to right, and takes the isolates away again", () => {
        const written = "UTF-8 ‏كتب";
        const shown = leftToRightRuns(written);
        expect(shown).not.toBe(written);
        expect(withoutIsolates(shown)).toBe(written);
        expect(runsIsolatedIn({ a: [written] })).toEqual({ a: [shown] });
    });
});
