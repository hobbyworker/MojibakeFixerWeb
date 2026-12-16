import { describe, expect, it } from "vitest";
import { LANGUAGES, PROFILES, isLanguage, usualness } from "$domain";

describe("languages", () => {
    it("are the tool's, each with its script and old charsets", () => {
        expect(LANGUAGES).toHaveLength(20);
        expect(isLanguage("ko")).toBe(true);
        expect(isLanguage("any")).toBe(false);
        expect(PROFILES.ko.charsets[0]).toBe("euc-kr");
        expect(PROFILES.ru.script).toBe("cyrillic");
    });

    it("tell how usual a garbling is", () => {
        expect(usualness("utf-8", "windows-1252", "ko")).toBe(1);
        expect(usualness("utf-8", "euc-kr", "ko")).toBeGreaterThan(usualness("utf-8", "gbk", "ko"));
        expect(usualness("euc-kr", "windows-1252", "ko")).toBeGreaterThan(usualness("gbk", "windows-1252", "ko"));
        expect(usualness("big5", "gbk", "any")).toBeLessThan(usualness("big5", "windows-1252", "any"));
    });
});
