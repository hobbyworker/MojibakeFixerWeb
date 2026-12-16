import { describe, expect, it } from "vitest";
import { Fixer, Scorer, Tables } from "$domain";
import { ChromeDecoder } from "../support/chrome";
import { CASES, SENTENCES, garble } from "../support/cases";
import { INTACT } from "../support/intact";

const decoder = new ChromeDecoder();
const tables = new Tables(decoder);
const fixer = new Fixer(decoder, tables, new Scorer(tables));

describe("texts that are not garbled are left as they are", () => {
    for (const [text, language] of INTACT)
        it(text, () => {
            for (const each of new Set([language, "any", "ko", "en"] as const))
                expect(fixer.fix(text, each).verdict, each).toBe("intact");
        });
});

describe("a page in another language than the text", () => {
    for (const page of ["ko", "en", "ja", "zh-hans"] as const)
        it(`still finds each garbling on a page in ${page}`, () => {
            for (const [sentence, written, read] of CASES) {
                const text = garble(decoder, SENTENCES[sentence], written, read)!;
                if (text.includes("�")) continue;
                expect(fixer.fix(text, page).candidates[0]?.text, `${sentence} ${written} ${read}`).toBe(
                    SENTENCES[sentence],
                );
            }
        });
});
