// What the interface says of the models' values: how a text was garbled, the marks on a candidate, the languages by name
// and tag.

import { describe, expect, it } from "vitest";
import { LANGUAGES, type Cause } from "$presentation";
import { byName, causeSentences, causeTags, fill, languageName, languageTag } from "$ui";
import { en } from "../../src/ui/words/en";

const t = (key: keyof typeof en, values?: Readonly<Record<string, string | number>>) => fill(en[key], values);
const count = (value: number) => String(value);
const NONE = { filled: 0, escapes: false, composed: false } as const;

describe("a cause", () => {
    it("is a sentence a garbling, the first one first, the charsets by name", () => {
        const cause: Cause = {
            steps: [
                { written: "utf-8", read: "windows-1252" },
                { written: "utf-8", read: "windows-1252" },
            ],
            ...NONE,
        };
        expect(causeSentences(cause, t)).toEqual([
            "Written in UTF-8, read as Windows-1252.",
            "Then saved as UTF-8 and read as Windows-1252 again.",
        ]);
    });

    it("ends with the letters put together, alone when that is all", () => {
        expect(causeSentences({ steps: [], ...NONE, composed: true }, t)).toEqual([en.causeComposed]);
        expect(causeSentences({ steps: [{ written: "utf-8", read: "euc-kr" }], ...NONE, composed: true }, t)).toEqual([
            "Written in UTF-8, read as EUC-KR.",
            en.causeComposed,
        ]);
    });

    it("marks what it did besides, and a caution for what was lost", () => {
        const cause: Cause = {
            steps: [
                { written: "utf-8", read: "windows-1252" },
                { written: "utf-8", read: "windows-1252" },
            ],
            filled: 2,
            escapes: true,
            composed: true,
        };
        expect(causeTags(cause, 3, t, count)).toEqual([
            { text: "Garbled 2 times", caution: false },
            { text: "3 characters lost", caution: true },
            { text: "2 invisible characters put back", caution: false },
            { text: en.tagEscapes, caution: false },
            { text: en.tagComposed, caution: false },
        ]);
        expect(causeTags({ steps: [], ...NONE, composed: true }, 0, t, count)).toEqual([]);
    });
});

describe("the languages", () => {
    it("are named in the language shown, and sorted as it sorts them", () => {
        expect(languageName("ko", "ko")).toBe("한국어");
        expect(languageName("ja", "en")).toBe("Japanese");
        expect(languageName("zh-hans", "en")).toMatch(/Chinese/);
        expect(languageName("zh-hant", "en")).not.toBe(languageName("zh-hans", "en"));
        const sorted = byName(LANGUAGES, "en");
        expect([...sorted].sort()).toEqual([...LANGUAGES].sort());
        expect(sorted[0]).toBe("ar");
        expect(languageTag("zh-hant")).toBe("zh-Hant");
        expect(languageTag("pt")).toBe("pt");
    });
});
