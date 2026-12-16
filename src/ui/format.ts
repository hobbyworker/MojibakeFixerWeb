// How values go into the words: placeholders filled, numbers and sizes in the language shown, and runs of code kept
// left to right in a language written right to left. Pure, so the tests read them.

/** `text` with each `{name}` replaced by `values[name]`; a placeholder without a value stays as written. */
export function fill(text: string, values: Readonly<Record<string, string | number>> = {}): string {
    return text.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
        const value = values[name];
        return value === undefined ? placeholder : String(value);
    });
}

/** `count` in `locale`: "1,000". */
export const counted = (count: number, locale: string): string => new Intl.NumberFormat(locale).format(count);

/** The units a size is written in, each a thousand times the one before — as the systems' file browsers count. */
const UNITS = ["byte", "kilobyte", "megabyte", "gigabyte"] as const;

/** `bytes` as a short size in `locale` — "512 bytes", "4.2 MB". */
export function fileSize(bytes: number, locale: string): string {
    let unit = 0;
    let size = bytes;
    while (size >= 1000 && unit < UNITS.length - 1) {
        size /= 1000;
        unit += 1;
    }
    return new Intl.NumberFormat(locale, {
        style: "unit",
        unit: UNITS[unit],
        unitDisplay: unit === 0 ? "long" : "short",
        maximumFractionDigits: unit === 0 || size >= 100 ? 0 : 1,
    }).format(size);
}

/** First-strong isolate and its pop: a value set into a right-to-left sentence keeps its own direction. */
const FSI = String.fromCharCode(0x2068);
const PDI = String.fromCharCode(0x2069);

/** `value` isolated for a sentence written right to left; as it is for one written left to right. */
export function isolated(value: string, rightToLeft: boolean): string {
    return rightToLeft ? `${FSI}${value}${PDI}` : value;
}
/** Left-to-right isolate: what it holds is laid out left to right, whatever the sentence around it. */
const LRI = String.fromCharCode(0x2066);

/** A word not written right to left — no Hebrew or Arabic letter, no isolate, none of the marks that join a sentence's
 * parts (quotes, dashes, arrows) — and the words after it, a space apart. */
const WORD = "[^\\s\\u0590-\\u08FF\\uFB1D-\\uFDFF\\uFE70-\\uFEFF\\u2066-\\u2069«»—←→↔]+";
const RUN = new RegExp(`${WORD}(?: ${WORD})*`, "g");

/** The sentence's own marks, where they meet a run: its full stop or comma after it, a colon right after a word. */
const SENTENCE_START = /^[.,:;!?]+/;
const SENTENCE_END = /[.,:;!?]+$/;
/** A sign between a run and the words written right to left around it: "32 + البايتات", "… أحرف / Base45". */
const SIGN_START = /^[+\-×÷=/·]+\s+/;
const SIGN_END = /\s+[+\-×÷=/·]+$/;
/** An entity's semicolon is the code's, not the sentence's: "&amp;." keeps "&amp;". */
const ENTITY = /&#?\w+;$/;

/** Where `run` has a parenthesis that opens or closes outside it — the sentence's, not the run's. */
function strayParentheses(run: string): readonly number[] {
    const open: number[] = [];
    const stray: number[] = [];
    for (let at = 0; at < run.length; at += 1) {
        if (run[at] === "(") open.push(at);
        else if (run[at] === ")" && open.pop() === undefined) stray.push(at);
    }
    return [...stray, ...open].sort((a, b) => a - b);
}

/** `piece` isolated left to right if it holds a letter, a digit or more than one sign — its spaces at either end
 * outside, and a sign at an end that meets words written right to left (`open`: the start, the end). */
function isolatedPiece(piece: string, open: { readonly start: boolean; readonly end: boolean }): string {
    let [, before = "", core = "", after = ""] = /^(\s*)(.*?)(\s*)$/su.exec(piece) ?? [];
    const start = open.start ? SIGN_START.exec(core) : null;
    if (start !== null) {
        before += start[0];
        core = core.slice(start[0].length);
    }
    const end = open.end ? SIGN_END.exec(core) : null;
    if (end !== null) {
        after = end[0] + after;
        core = core.slice(0, end.index);
    }
    // One sign alone reads the same either way; two can turn around ("\'" as "'\").
    const turns = /[\p{L}\p{N}]/u.test(core) || core.replace(/\s/g, "").length > 1;
    return turns ? `${before}${LRI}${core}${PDI}${after}` : piece;
}

/**
 * `text`, a sentence written right to left, with each run of numbers, code or left-to-right words in it isolated left to
 * right: "0–9", "⌈n ÷ 5⌉ × 8" and "\n" keep their order, where the sentence's direction would turn their numbers and signs
 * around. The sentence's own marks in a run stay outside it: a full stop after it, a colon right after the word before
 * it, a sign between it and the words around it, a parenthesis that opens or closes around words written right to left.
 */
export function leftToRightRuns(text: string): string {
    return text.replace(RUN, (run: string, at: number) => {
        let core = run;
        let before = "";
        let after = "";
        const attached = at > 0 && !/\s/.test(text[at - 1] ?? "");
        const start = attached ? SENTENCE_START.exec(core) : null;
        if (start !== null) {
            before = start[0];
            core = core.slice(before.length);
        }
        const end = text[at + run.length] === "»" ? null : SENTENCE_END.exec(core);
        if (end !== null) {
            const cut =
                core[end.index] === ";" && ENTITY.test(core.slice(0, end.index + 1)) ? end.index + 1 : end.index;
            after = core.slice(cut);
            core = core.slice(0, cut);
        }
        // Words written right to left before the run, or after it — a space between.
        const wordsBefore = !attached && text.slice(0, at).trim() !== "";
        const next = at + run.length;
        const wordsAfter = after === "" && /^\s+\S/.test(text.slice(next));
        let pieces = "";
        let from = 0;
        for (const stray of strayParentheses(core)) {
            pieces += isolatedPiece(core.slice(from, stray), { start: from > 0 || wordsBefore, end: true });
            pieces += core[stray];
            from = stray + 1;
        }
        return (
            before +
            pieces +
            isolatedPiece(core.slice(from), { start: from > 0 || wordsBefore, end: wordsAfter }) +
            after
        );
    });
}

/** `table` — texts in records and arrays, nothing else, as a language's words are — with the runs in each text isolated
 * by `leftToRightRuns`. A copy: the table itself is left as it is. */
export function runsIsolatedIn<Table>(table: Table): Table {
    return JSON.parse(JSON.stringify(table), (_key, value: unknown) =>
        typeof value === "string" ? leftToRightRuns(value) : value,
    );
}

/** `text` without the isolates `leftToRightRuns` put in — for what leaves the screen, as copied text does. */
export function withoutIsolates(text: string): string {
    return text.replace(/[\u2066-\u2069]/g, "");
}
