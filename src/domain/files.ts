// A file whose charset nobody said: which one it was written in. A byte order mark says it; bytes with no byte beyond
// ASCII read alike in all of them; a NUL every other byte is UTF-16. Otherwise the start of the file is read in every
// charset and each reading scored like a candidate of a garbled text, in whatever language it reads best — UTF-8 that
// reads whole counts for more, since other charsets' text seldom does, and the language's own charsets a little more.
// Nothing is changed in the bytes: the one chosen is read whole and saved as UTF-8.

import { BOMS, startsWith, utf8, withPrefix } from "./bytes";
import { charsetKind, READ_SIDE, type CharsetId } from "./charsets";
import { nearly } from "./fixing";
import { PROFILES, type LanguageChoice } from "./languages";
import type { Decoder } from "./ports";
import type { Scorer } from "./score";

/** The file as one charset reads it. */
export interface FileReading {
    readonly charset: CharsetId;
    /** Other charsets that read the start of the file the same. */
    readonly alike: readonly CharsetId[];
    /** The file starts with this charset's byte order mark. */
    readonly bom: boolean;
    /** How many characters of the start could not be read (U+FFFD). */
    readonly lost: number;
    /** The start of the file as read, for a look. */
    readonly sample: string;
    /** Higher is more like writing — for order only. */
    readonly score: number;
}

/**
 * What the file looks like: nothing in it; a byte order mark that says; ASCII only, which every charset reads alike; one
 * charset clearly better than the rest; several close; or not text at all.
 */
export type FileVerdict = "empty" | "bom" | "ascii" | "sure" | "unsure" | "binary";

export interface FileDetection {
    readonly verdict: FileVerdict;
    /** Best first. */
    readonly readings: readonly FileReading[];
}

/** How many bytes of the start are read in each charset, and how many characters of that are scored and shown. */
const SAMPLE_BYTES = 65_536;
const SCORED = 4000;
const SHOWN = 2000;
/** What reading whole counts for UTF-8, and a charset the language keeps its text in. */
const UTF8_WHOLE = 0.3;
const OWN = 0.05;
/** How much the first must be above the next to be sure. */
const CLEAR = 0.06;

const ESCAPE = 0x1b;

export class Detector {
    readonly #decoder: Decoder;
    readonly #scorer: Scorer;

    constructor(decoder: Decoder, scorer: Scorer) {
        this.#decoder = decoder;
        this.#scorer = scorer;
    }

    /** The charsets `bytes` may be in, best first, for a text in `language`. */
    detect(bytes: Uint8Array, language: LanguageChoice): FileDetection {
        if (bytes.length === 0) return { verdict: "empty", readings: [] };
        for (const charset of ["utf-8", "utf-16le", "utf-16be"] as const)
            if (startsWith(bytes, BOMS[charset]))
                return {
                    verdict: "bom",
                    readings: [this.#reading(charset, bytes.subarray(BOMS[charset].length), true)],
                };
        const sample = sampleOf(bytes);
        const sixteen = utf16Order(sample);
        if (sixteen) return { verdict: "sure", readings: [this.#reading(sixteen, sample, false)] };
        if (sample.includes(0)) return { verdict: "binary", readings: [] };
        if (sample.every(isPlain)) return { verdict: "ascii", readings: [this.#reading("utf-8", sample, false)] };
        const own = language === "any" ? [] : PROFILES[language].charsets;
        const charsets = [...READ_SIDE.filter((charset) => charsetKind(charset) !== "unicode"), "utf-8" as const];
        if (sample.includes(ESCAPE)) charsets.push("iso-2022-jp");
        const readings = new Map<string, FileReading>();
        for (const charset of charsets) {
            const reading = this.#reading(charset, sample, false);
            const bonus =
                (charset === "utf-8" && reading.lost === 0 ? UTF8_WHOLE : 0) + (own.includes(charset) ? OWN : 0);
            const scored = { ...reading, score: reading.score + bonus };
            const same = readings.get(reading.sample);
            if (!same) readings.set(reading.sample, scored);
            else if (scored.score > same.score)
                readings.set(reading.sample, { ...scored, alike: [same.charset, ...same.alike] });
            else readings.set(reading.sample, { ...same, alike: [...same.alike, charset] });
        }
        const sorted = [...readings.values()].sort((a, b) => b.score - a.score);
        const [first] = sorted;
        // The nearest rival that reads another text, not the same one with a letter or two read otherwise.
        const rival = sorted.slice(1).find((each) => first !== undefined && !nearly(each.sample, first.sample));
        const sure = first !== undefined && first.lost === 0 && (!rival || first.score - rival.score >= CLEAR);
        return { verdict: sure ? "sure" : "unsure", readings: sorted };
    }

    /** `bytes` read whole in `charset`, and how many characters were lost. */
    read(bytes: Uint8Array, charset: CharsetId): { text: string; lost: number } {
        const bom = BOMS[charset as keyof typeof BOMS];
        const body = bom && startsWith(bytes, bom) ? bytes.subarray(bom.length) : bytes;
        const { text } = this.#decoder.read(charset, body);
        return { text, lost: countLost(text) };
    }

    #reading(charset: CharsetId, bytes: Uint8Array, bom: boolean): FileReading {
        const { text } = this.#decoder.read(charset, bytes);
        const sample = [...text.slice(0, SHOWN * 2)].slice(0, SHOWN).join("");
        const scored = [...text.slice(0, SCORED * 2)].slice(0, SCORED).join("");
        return {
            charset,
            alike: [],
            bom,
            lost: countLost(scored),
            sample,
            // How it reads, whatever the language: the language only says which charsets are likelier (OWN). A file
            // is long, and how much more a language's own script counts holds for each character — it would outweigh
            // the reading itself.
            score: this.#scorer.score(scored, "any"),
        };
    }
}

/** `text` as a UTF-8 file, with a byte order mark in front or not. */
export function savedText(text: string, bom: boolean): Uint8Array {
    const bytes = utf8(text);
    return bom ? withPrefix(BOMS["utf-8"], bytes) : bytes;
}

/** Whether a byte order mark goes in front of `name` saved as UTF-8 by default: a table, which a spreadsheet opens. */
export function wantsBom(name: string): boolean {
    return /\.(csv|tsv)$/iu.test(name);
}

/** The name `name` is saved as once it is UTF-8: `-utf8` before its extension. */
export function convertedName(name: string): string {
    const dot = name.lastIndexOf(".");
    return dot > 0 ? `${name.slice(0, dot)}-utf8${name.slice(dot)}` : `${name}-utf8`;
}

/**
 * The part of `bytes` the charset is told from: the start — or, when the start is ASCII alone, from the line where the
 * first byte beyond ASCII is (a long table whose first rows are numbers). Cut at the end of a line so the last character
 * is not cut in two. A start with a NUL is never moved: UTF-16 must start on an even byte.
 */
function sampleOf(bytes: Uint8Array): Uint8Array {
    const start = bytes.subarray(0, SAMPLE_BYTES);
    let from = 0;
    if (!start.includes(0) && start.every(isPlain)) {
        const beyond = bytes.findIndex((byte) => !isPlain(byte));
        if (beyond > 0) from = bytes.lastIndexOf(0x0a, beyond) + 1;
    }
    const rest = bytes.subarray(from);
    if (rest.length <= SAMPLE_BYTES) return rest;
    const cut = rest.lastIndexOf(0x0a, SAMPLE_BYTES);
    return rest.subarray(0, cut > SAMPLE_BYTES / 2 ? cut + 1 : SAMPLE_BYTES);
}

/** A byte every charset but UTF-16 reads as the same ASCII character. */
const isPlain = (byte: number) => byte < 0x80 && byte !== ESCAPE;

/**
 * UTF-16 with no byte order mark: text mostly in ASCII has a NUL in every other byte, on the side of the high byte —
 * the second for little-endian, the first for big-endian.
 */
function utf16Order(bytes: Uint8Array): "utf-16le" | "utf-16be" | null {
    const pairs = Math.floor(Math.min(bytes.length, 4096) / 2);
    if (pairs < 2) return null;
    let even = 0;
    let odd = 0;
    for (let at = 0; at < pairs * 2; at += 2) {
        if (bytes[at] === 0) even++;
        if (bytes[at + 1] === 0) odd++;
    }
    if (odd >= pairs * 0.4 && even <= pairs * 0.05) return "utf-16le";
    if (even >= pairs * 0.4 && odd <= pairs * 0.05) return "utf-16be";
    return null;
}

const countLost = (text: string) => text.split("�").length - 1;
