// The word tables: every language has each key English has and no other, with the same placeholders, none empty, and
// the names that are not translated kept as they are.

import { describe, expect, it } from "vitest";
import { isRightToLeft, LOCALES, type Locale } from "$presentation";
import { leftToRightRuns, Words as Shown } from "$ui";
import { en, type Words } from "../../src/ui/words/en";

const TABLES = import.meta.glob<Record<string, Words>>("../../src/ui/words/*.ts", { eager: true });

/** The table of `language`. */
function table(language: Locale): Words {
    const module = TABLES[`../../src/ui/words/${language}.ts`];
    expect(module, language).toBeDefined();
    const values = Object.values(module!);
    expect(values, language).toHaveLength(1);
    return values[0]!;
}

const placeholders = (text: string): string[] => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]!).sort();

describe.each(LOCALES)("%s", (language) => {
    const words = table(language);

    it("has each key English has, and no other", () => {
        expect(Object.keys(words)).toEqual(Object.keys(en));
    });

    it("keeps each sentence's placeholders, and leaves none empty", () => {
        for (const key of Object.keys(en) as (keyof Words)[]) {
            expect(words[key].trim(), `${language}.${key}`).not.toBe("");
            expect(placeholders(words[key]), `${language}.${key}`).toEqual(placeholders(en[key]));
        }
    });

    it("keeps the names that are not translated", () => {
        expect(words.bom).toContain("BOM");
        expect(words.save).toContain("UTF-8");
        expect(words.fileAscii).toContain("UTF-8");
        expect(words.fileUnicode).toContain("UTF-8");
        expect(words.causeComposed).toContain("NFD");
        expect(words.signPair).toContain("�");
        expect(words.signReplacement).toContain("�");
    });

    it("is shown as written — with its numbers and code isolated left to right, when written right to left", async () => {
        const shown = new Shown();
        await shown.show(language);
        expect(shown.language).toBe(language);
        for (const key of Object.keys(en) as (keyof Words)[]) {
            const written = words[key];
            expect(shown.t(key), key).toBe(isRightToLeft(language) ? leftToRightRuns(written) : written);
        }
    });
});

describe("the tables", () => {
    it("are one for each language, and no other", () => {
        expect(
            Object.keys(TABLES)
                .map((path) => path.replace(/^.*\/|\.ts$/g, ""))
                .sort(),
        ).toEqual([...LOCALES].sort());
    });
});

describe("the words shown", () => {
    it("are the last language asked for, when an earlier one loads later", async () => {
        const shown = new Shown();
        const first = shown.show("de");
        await shown.show("ja");
        await first;
        expect(shown.language).toBe("ja");
        expect(shown.t("tabFix")).toBe(table("ja").tabFix);
    });

    it("fill their placeholders, and count with the digits 0–9", async () => {
        const shown = new Shown();
        await shown.show("en");
        expect(shown.t("textLength", { count: shown.number(51234) })).toBe("51,234 characters");
        await shown.show("ar");
        expect(shown.number(51234)).toMatch(/^51.234$/);
    });
});
