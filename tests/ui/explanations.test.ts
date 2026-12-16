// The explanations: Korean is the draft, English is made from it, and every other language from English. Each table has
// the shape English has — the same topics, paragraphs, lists, examples and words around them, none empty — with the
// same placeholders, and keeps every number, code and charset English writes: a translation may reword a sentence,
// never a fact in it.

import { describe, expect, it } from "vitest";
import { EXAMPLES, isRightToLeft, LOCALES, TOPIC_EXAMPLES, TOPICS, type Locale } from "$presentation";
import { leftToRightRuns } from "$ui";
import { en } from "../../src/ui/explain/en";
import type { Explanation } from "../../src/ui/explain/table";
import { Explanations } from "../../src/ui/explanations.svelte";
import { factsOf, keeps } from "../support/facts";

/** Each language's table, loaded only by its own tests — one that does not load fails alone. */
const LOADERS = import.meta.glob<Record<string, Explanation>>(["../../src/ui/explain/*.ts", "!**/table.ts"]);

async function table(language: Locale): Promise<Explanation> {
    const load = LOADERS[`../../src/ui/explain/${language}.ts`];
    expect(load, `${language} has no table`).toBeDefined();
    const values = Object.values(await load!());
    expect(values, language).toHaveLength(1);
    return values[0]!;
}

type Shape = "text" | readonly Shape[] | { readonly [key: string]: Shape };

/** What a table holds, without its words: each string a "text", arrays and keys as they are. */
function shapeOf(value: unknown): Shape {
    if (typeof value === "string") return "text";
    if (Array.isArray(value)) return value.map(shapeOf);
    if (value !== null && typeof value === "object")
        return Object.fromEntries(
            Object.entries(value)
                .sort(([a], [b]) => (a < b ? -1 : 1))
                .map(([key, inner]) => [key, shapeOf(inner)]),
        );
    return String(value) as "text";
}

/** Every string of `english` with the string at the same place in `other`, by its path. */
function* pairs(english: unknown, other: unknown, path: string): Generator<[string, string, string]> {
    if (typeof english === "string") {
        yield [path, english, typeof other === "string" ? other : ""];
        return;
    }
    if (english !== null && typeof english === "object")
        for (const [key, inner] of Object.entries(english))
            yield* pairs(inner, (other as Record<string, unknown> | null)?.[key], `${path}.${key}`);
}

const placeholders = (text: string): string[] => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]!).sort();

describe("English", () => {
    it("has every topic, and a place for the examples in each topic that has them — and only there", () => {
        expect(Object.keys(en.topics).sort()).toEqual([...TOPICS].sort());
        for (const topic of TOPICS) {
            const places = en.topics[topic].blocks.filter((block) => "examples" in block).length;
            expect(places, topic).toBe(TOPIC_EXAMPLES[topic].length > 0 ? 1 : 0);
        }
    });

    it("says what the shape of every example looks like", () => {
        expect(Object.keys(en.shapes).sort()).toEqual(EXAMPLES.map((each) => each.id).sort());
    });
});

describe.each(LOCALES)("%s explanations", (language) => {
    it("have the shape English has, none empty", async () => {
        const explained = await table(language);
        expect(shapeOf(explained)).toEqual(shapeOf(en));
        for (const [path, , text] of pairs(en, explained, language)) expect(text.trim(), path).not.toBe("");
    });

    it("keep each placeholder", async () => {
        const explained = await table(language);
        for (const [path, english, text] of pairs(en, explained, language))
            expect(placeholders(text), path).toEqual(placeholders(english));
    });

    it("keep every number, code and charset English writes", async () => {
        // Korean is the draft English is made from: its facts are checked against the standards, not against English.
        if (language === "ko") return;
        const explained = await table(language);
        const lost: string[] = [];
        for (const [path, english, text] of pairs(en, explained, language))
            for (const fact of factsOf(english)) if (!keeps(text, fact)) lost.push(`${path}: ${fact}`);
        expect(lost).toEqual([]);
    });
});

describe("the tables", () => {
    it("are one for each language, and no other", () => {
        expect(
            Object.keys(LOADERS)
                .map((path) => path.replace(/^.*\/|\.ts$/g, ""))
                .sort(),
        ).toEqual([...LOCALES].sort());
    });
});

describe("the explanations shown", () => {
    it("are the language's own", async () => {
        for (const language of LOCALES.filter((language) => !isRightToLeft(language))) {
            const explanations = new Explanations();
            await explanations.show(language);
            expect(explanations.table, language).toBe(await table(language));
        }
    });

    it("have the numbers and code isolated left to right, in a language written right to left", async () => {
        for (const language of LOCALES.filter(isRightToLeft)) {
            const explanations = new Explanations();
            await explanations.show(language);
            const own = await table(language);
            expect(shapeOf(explanations.table), language).toEqual(shapeOf(own));
            for (const [path, written, shown] of pairs(own, explanations.table, language))
                expect(shown, path).toBe(leftToRightRuns(written));
        }
    });

    it("are the last language asked for, when an earlier one loads later", async () => {
        const explanations = new Explanations();
        const first = explanations.show("de");
        await explanations.show("ja");
        await first;
        expect(explanations.table).toBe(await table("ja"));
    });
});
