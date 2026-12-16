// What the guide asks of a web part's styles and code, read from the sources: every light-dark() has its light colour for
// a browser without it, the colour scheme is declared in one place, nothing reads a page's own marks of dark mode, and
// no case change or comparison follows the browser's language.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(import.meta.dirname, "../..");

/** Every source file under `dir`. */
function sources(dir: string): string[] {
    return readdirSync(join(ROOT, dir), { recursive: true, encoding: "utf8" })
        .filter((name) => /\.(ts|svelte)$/.test(name))
        .map((name) => join(ROOT, dir, name));
}

const ALL = sources("src");
const SVELTE = ALL.filter((file) => file.endsWith(".svelte"));
const read = (file: string): string => readFileSync(file, "utf8");
/** `file` without its CSS, HTML and line comments — what it says, not what it explains. */
const code = (file: string): string =>
    read(file)
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/^\s*\/\/.*$/gm, "");

describe("colours", () => {
    it("gives every property set with light-dark() its light value for a browser without it", () => {
        const app = read(join(ROOT, "src/ui/App.svelte"));
        const fallback = app.slice(app.indexOf("@supports not (color: light-dark(#000, #fff))"));
        const set = [...app.matchAll(/(--mf-[\w-]+):\s*([^;]*light-dark\([^;]*);/g)];
        expect(set.length).toBeGreaterThan(5);
        for (const [, property, value] of set) {
            const light = value!
                .replace(/light-dark\(\s*((?:[^,()]|\([^()]*\))+),(?:[^()]|\([^()]*\))+\)/g, "$1")
                .trim();
            expect(fallback, property).toContain(`${property}: ${light};`);
        }
    });

    it("uses light-dark() only in the properties of the colours", () => {
        for (const file of SVELTE) {
            for (const line of code(file).split("\n")) {
                if (line.includes("light-dark(") && !line.includes("@supports")) expect(line, file).toMatch(/--mf-/);
            }
        }
    });

    it("declares the colour scheme on the host alone", () => {
        const declared = SVELTE.flatMap((file) =>
            [...code(file).matchAll(/color-scheme:\s*([^;]+);/g)].map((match) => `${file}: ${match[1]}`),
        );
        expect(declared).toEqual([`${join(ROOT, "src/ui/App.svelte")}: light dark`]);
    });

    it("reads no page's own marks of dark mode", () => {
        for (const file of ALL) {
            expect(code(file), file).not.toMatch(/data-theme|prefers-color-scheme|classList\.contains\(["']dark/);
        }
    });
});

describe("language", () => {
    it("changes case and compares without the browser's language", () => {
        for (const file of ALL) {
            const text = code(file);
            expect(text, file).not.toMatch(/\.toLocale(?:Upper|Lower)Case\(\s*\)|\.localeCompare\(\s*[^,()]+\)/);
            expect(text, file).not.toMatch(/text-transform/);
        }
    });

    it("uses only logical directions in the styles", () => {
        for (const file of SVELTE) {
            const style = code(file).split("<style>")[1] ?? "";
            expect(style, file).not.toMatch(/(?:margin|padding|border)-(?:left|right)\b|(?<![\w-])(?:left|right):/);
            expect(style, file).not.toMatch(/text-align:\s*(?:left|right)/);
        }
    });
});
