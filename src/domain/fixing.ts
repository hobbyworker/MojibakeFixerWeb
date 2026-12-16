// Turning garbled text back: for every charset it may have been read in, the text becomes that charset's bytes, and the
// bytes are read in every charset they may have been written in. Each reading is a candidate; the score puts them in
// order. What garbling loses on the way is put back where it can be told:
//
// - Invisible characters dropped in copying. Windows-1252 reads five bytes as control characters nobody sees (and the
//   ISO-8859 charsets thirty-two), and NBSP often comes back as a space. Where UTF-8 then misses a byte, each byte that
//   could have been there is tried and the most likely character kept.
// - Which of a character's byte sequences it came from, when it has several (Shift_JIS has hundreds): the usual one
//   first, the others where the usual one does not read.
// - ISO-2022-JP's escape characters, which copying drops: `$B…(B` gets them back.
// - A text garbled again after it was garbled: the best candidates, and those read back as UTF-8 — the charset garbled
//   text is saved in again — are taken back once more, up to three times.
// - Decomposed characters (a Mac's file names): put together again.
//
// Bytes that were already lost (U+FFFD) stay lost — they are counted, and the rest comes back around them.
//
// A garbled word or two in a long text moves its score little, while how usual a cause is would count over the whole of
// it. So a cause counts as much as the part of the text it changes, and a candidate that reads only a little better
// is a way back all the same when it shows why: it was written in UTF-8 and reads in it whole — text read in a wrong
// charset seldom makes UTF-8 by chance — or it takes away marks of garbling (see score.ts). And one that only changes
// a symbol here and there, none inside a word (m², 25°C, ½, ©), is no way back unless it is UTF-8 read whole: a symbol
// reads as a letter in many charsets, and writing has symbols. Nor is a text taken back from UTF-8 into a charset of
// two bytes a character, when nothing of it was lost: such bytes seldom read whole as UTF-8, and only words of rare
// characters would have — what is taken back is a text that has the characters UTF-8 makes of them (é → 챕).

import { keepsAscii, kindOf, READ_SIDE, WRITE_SIDE, type CharsetId } from "./charsets";
import { usualness, PROFILES, type LanguageChoice } from "./languages";
import { classify, familyOf } from "./letters";
import { lostSigns, type LostSign } from "./lost";
import type { Decoder } from "./ports";
import { fail, ok, type Result } from "./result";
import type { Scorer } from "./score";
import type { Encoded, Tables } from "./tables";

/** One garbling: bytes written in one charset and read in another. */
export interface Step {
    readonly written: CharsetId;
    readonly read: CharsetId;
}

/** How a text came to be garbled, and what was put back to undo it. */
export interface Cause {
    /** The garblings, first one first. Empty when the text was only decomposed. */
    readonly steps: readonly Step[];
    /** Invisible characters put back (dropped, or turned into spaces, when the garbled text was copied). */
    readonly filled: number;
    /** ISO-2022-JP's escape characters put back. */
    readonly escapes: boolean;
    /** Decomposed characters put together (NFC). */
    readonly composed: boolean;
}

export interface Candidate {
    readonly text: string;
    /** Every way to this text, the most usual first. */
    readonly causes: readonly Cause[];
    /** Characters that could not come back (U+FFFD). */
    readonly lost: number;
    /** Higher is more like writing — for order only, never shown. */
    readonly score: number;
}

/**
 * What came of it: nothing to fix; a text that looks fine as it is; a candidate clearly better than the rest; candidates
 * none of which stands out; or a text whose characters were lost before it got here.
 */
export type Verdict = "empty" | "intact" | "sure" | "unsure" | "lost";

export interface Fixing {
    readonly verdict: Verdict;
    readonly candidates: readonly Candidate[];
    readonly signs: readonly LostSign[];
    /** The first candidate reads better than the text as it is — when it does not, they need not be looked at. */
    readonly improves: boolean;
}

/** Why a charset pair chosen by hand gives nothing. */
export type ManualFailure = { readonly kind: "same" } | { readonly kind: "foreign"; readonly count: number };

/** How deep garbling is undone, and how far. */
const DEPTH = 3;
/** How many candidates of a layer are taken back once more. */
const DEEPER = 4;
/** How many characters the search reads; the chosen causes are then applied to the whole text. */
const PROBE = 4000;
/** How much better than the text as it is a candidate must read to be a way back at all, when it shows no more than that. */
const IMPROVES_BY = 0.05;
/** How many marks of garbling a candidate must take away to show it: two changes of script in a word, or a capital in one. */
const MARKS_BY = 1.4;
/**
 * What a Latin letter the language chosen does not write counts as a mark, when the candidate has none left: three of
 * them (Toplantý, baþlýyor) show it.
 */
const UNKNOWN = 0.5;
/** How many candidates are kept. */
const KEPT = 24;
/** How many of a character's alternative sequences are tried, at most, in one reading. */
const CHOICES = 64;
/** The share of a candidate's characters lost beyond which the text counts as lost. */
const LOST_SHARE = 0.3;
/** How much the most usual cause of a text adds to its score, and what each garbling beyond the first takes away. */
const NUDGE = 0.08;
const LAYER = 0.1;
/**
 * How usual a cause is holds for the whole text once, while a score is an average over its characters: in a text shorter
 * than SHORT characters (not counting spaces) it counts SHORT ÷ its length times as much — a short word gives a few
 * characters to tell readings apart by, and the garbling seen everywhere is far likelier than a rare one or two at once.
 */
const SHORT = 20;

/** A candidate as it is found. */
interface Draft {
    readonly text: string;
    readonly cause: Cause;
    readonly score: number;
}

const NONE: Omit<Cause, "steps"> = { filled: 0, escapes: false, composed: false };

const countOf = (text: string, char: string) => text.split(char).length - 1;

export class Fixer {
    readonly #decoder: Decoder;
    readonly #tables: Tables;
    readonly #scorer: Scorer;

    constructor(decoder: Decoder, tables: Tables, scorer: Scorer) {
        this.#decoder = decoder;
        this.#tables = tables;
        this.#scorer = scorer;
    }

    /** Every way `text` may come back, in order, and what to say about it, for a text in `language`. */
    fix(text: string, language: LanguageChoice): Fixing {
        if (text.trim() === "") return { verdict: "empty", candidates: [], signs: [], improves: false };
        const signs = lostSigns(text, this.#decoder);
        // A pair of lost characters as an old charset shows it is put back as the two it is, and goes no further.
        const source = signs.reduce(
            (each, sign) => (sign.kind === "replacement-pair" ? each.replaceAll(sign.text, "��") : each),
            text,
        );
        const probe = probeOf(source);
        const whole = probe.length === source.length;
        const raw = this.#scorer.score(probe, language);
        const scale = Math.max(1, SHORT / [...probe].filter((char) => !/\s/u.test(char)).length);
        const drafts: Draft[] = [];
        const add = (draft: Draft) => drafts.push(draft);
        this.#search(probe, language, [], 1, raw + scale * NUDGE, add);
        const composed = probe.normalize("NFC");
        if (composed !== probe)
            add({
                text: composed,
                cause: { steps: [], ...NONE, composed: true },
                score: this.#scorer.score(composed, language),
            });
        const found = this.#group(drafts, language, probe, scale).filter((each) => each.text !== probe);
        const { verdict, improves } = this.#judge(probe, raw, found, signs, language, scale);
        // The search read a part; the causes found are applied to all of it, and keep the order they had.
        const candidates = whole
            ? found
            : this.#group(
                  found.flatMap((each) =>
                      each.causes.flatMap((cause) => {
                          const out = this.#apply(source, cause, language);
                          return out === null
                              ? []
                              : [{ text: out.text, cause: { ...cause, filled: out.filled }, score: each.score }];
                      }),
                  ),
                  language,
                  null,
                  1,
              );
        return { verdict, candidates, signs, improves };
    }

    /** `text` taken back as written in `written` and read in `read`, chosen by hand. */
    fixWith(
        text: string,
        written: CharsetId,
        read: CharsetId,
        language: LanguageChoice,
    ): Result<Candidate, ManualFailure> {
        if (written === read) return fail({ kind: "same" });
        const encoded = this.#tables.encode(text, read);
        if (encoded.foreign > 0) return fail({ kind: "foreign", count: encoded.foreign });
        const reading = this.#readBack(encoded, written, read, language);
        return ok({
            text: reading.text,
            causes: [{ steps: [{ written, read }], ...NONE, filled: reading.filled }],
            lost: countOf(reading.text, "�"),
            score: this.#scorer.score(reading.text, language),
        });
    }

    /** Every reading of `text` one garbling back, then again for the best of them. */
    #search(
        text: string,
        language: LanguageChoice,
        after: readonly Step[],
        depth: number,
        floor: number,
        add: (draft: Draft) => void,
    ): void {
        const found: Draft[] = [];
        const ascii = !/[^\u0000-\u007f]/u.test(text);
        for (const read of READ_SIDE) {
            // An ASCII text is the same bytes in every charset that keeps ASCII: one is enough.
            if (ascii && keepsAscii(read) && read !== "windows-1252") continue;
            const encoded = this.#tables.encode(text, read);
            if (encoded.foreign > 0) continue;
            // ISO-2022-JP is written in seven bits: bytes beyond them were never its, and read in it they are all lost.
            const eight = encoded.parts.some((part) => part?.some((byte) => byte >= 0x80));
            for (const written of this.#writtenSides(read, language, depth, after)) {
                if (ascii && keepsAscii(written) && written !== "iso-2022-jp") continue;
                if (eight && written === "iso-2022-jp") continue;
                const reading = this.#readBack(encoded, written, read, language);
                if (reading.text === text || reading.text === "") continue;
                found.push({
                    text: reading.text,
                    cause: { steps: [{ written, read }, ...after], ...NONE, filled: reading.filled },
                    score: this.#scorer.score(reading.text, language),
                });
            }
        }
        const escaped = this.#escapesBack(text);
        if (escaped !== null)
            found.push({
                text: escaped,
                cause: { steps: [{ written: "iso-2022-jp", read: "utf-8" }, ...after], ...NONE, escapes: true },
                score: this.#scorer.score(escaped, language),
            });
        for (const draft of found) add(draft);
        if (depth >= DEPTH) return;
        // The best of these, if better than what they came from, may be garbled text themselves — and so may one that
        // came back read as UTF-8, however it scores: garbled text is saved again in UTF-8, and with one of two
        // garblings undone it often reads no better than with both (cafÃƒÂ© → cafÃ©, Japanese, Russian).
        // A text found by several causes goes on with the most usual: its steps are the ones the deeper causes repeat.
        const usual = (draft: Draft) => usualness(draft.cause.steps[0]!.written, draft.cause.steps[0]!.read, language);
        const byText = new Map<string, Draft>();
        for (const each of found) {
            const kept = byText.get(each.text);
            if (!kept || usual(each) > usual(kept)) byText.set(each.text, each);
        }
        const sound = [...byText.values()].filter((each) => !each.text.includes("�")).sort((a, b) => b.score - a.score);
        const best = sound.filter((each) => each.score > floor).slice(0, DEEPER);
        const resaved = sound
            .filter((each) => each.cause.steps[0]!.written === "utf-8" && !best.includes(each))
            .slice(0, DEEPER);
        for (const each of [...best, ...resaved])
            this.#search(each.text, language, each.cause.steps, depth + 1, each.score + 0.1, (draft) =>
                add({
                    ...draft,
                    cause: {
                        ...draft.cause,
                        filled: draft.cause.filled + each.cause.filled,
                        escapes: draft.cause.escapes || each.cause.escapes,
                    },
                }),
            );
    }

    /**
     * The charsets bytes may have been written in. The first time, any; when undoing a garbling of a garbling, the ones
     * a garbled text is saved in again — UTF-8, the language's own, and the one the next garbling wrote in.
     */
    #writtenSides(
        read: CharsetId,
        language: LanguageChoice,
        depth: number,
        after: readonly Step[],
    ): readonly CharsetId[] {
        const sides =
            depth === 1
                ? WRITE_SIDE
                : [
                      ...new Set<CharsetId>([
                          "utf-8",
                          ...(language === "any" ? [] : PROFILES[language].charsets),
                          ...after.map((step) => step.written),
                      ]),
                  ];
        return sides.filter((written) => written !== read);
    }

    /** `encoded` read in `written`, with what was lost on the way put back where it can be. */
    #readBack(
        encoded: Encoded,
        written: CharsetId,
        read: CharsetId,
        language: LanguageChoice,
    ): { text: string; filled: number } {
        const first = this.#readParts(encoded.parts, written);
        if (first.whole) return { text: first.text, filled: 0 };
        if (written === "utf-8" && !encoded.parts.includes(null)) {
            const filled = this.#fillInvisible(join(encoded.parts), read, language);
            if (filled.count > 0) {
                const reading = this.#decoder.read("utf-8", filled.bytes);
                if (reading.text.split("�").length < first.text.split("�").length)
                    return { text: reading.text, filled: filled.count };
            }
        }
        if (encoded.choices.length > 0) return { text: this.#choose(encoded, written, language), filled: 0 };
        return { text: first.text, filled: 0 };
    }

    /** The parts read in `written`; a lost character (null) ends a run, comes back as U+FFFD, and the next run starts anew. */
    #readParts(parts: readonly (Uint8Array | null)[], written: CharsetId): { text: string; whole: boolean } {
        let text = "";
        let whole = true;
        let run: Uint8Array[] = [];
        const flush = () => {
            if (run.length === 0) return;
            const reading = this.#decoder.read(written, join(run));
            text += reading.text;
            whole &&= reading.whole;
            run = [];
        };
        for (const part of parts) {
            if (part) run.push(part);
            else {
                flush();
                text += "�";
                whole = false;
            }
        }
        flush();
        return { text, whole };
    }

    /** For a character with several sequences, the one that reads best — taken one character at a time, in order. */
    #choose(encoded: Encoded, written: CharsetId, language: LanguageChoice): string {
        const parts = [...encoded.parts];
        let current = this.#readParts(parts, written).text;
        let best = this.#scorer.score(current, language);
        for (const { at, alternatives } of encoded.choices.slice(0, CHOICES)) {
            const kept = parts[at]!;
            for (const alternative of alternatives.slice(1)) {
                parts[at] = alternative;
                const text = this.#readParts(parts, written).text;
                const score = this.#scorer.score(text, language);
                if (score > best) {
                    best = score;
                    current = text;
                } else parts[at] = kept;
            }
        }
        return current;
    }

    /**
     * UTF-8 bytes with the bytes copying dropped put back: where a sequence misses continuation bytes, the bytes the
     * reading charset shows as nothing are tried in each place they may have been, and a space may have been its
     * no-break space. Of the characters that come out, the one that scores best is kept.
     */
    #fillInvisible(bytes: Uint8Array, read: CharsetId, language: LanguageChoice): { bytes: Uint8Array; count: number } {
        const invisible = this.#invisibleBytes(read);
        const nbsp = this.#tables
            .table(read)
            .get(0xa0)
            ?.find((each) => each.length === 1)?.[0];
        const space = nbsp !== undefined && isContinuation(nbsp) ? nbsp : undefined;
        if (invisible.length === 0 && space === undefined) return { bytes, count: 0 };
        if (!this.#mostlyUtf8(bytes)) return { bytes, count: 0 };
        const out: number[] = [];
        let count = 0;
        let at = 0;
        while (at < bytes.length) {
            const lead = bytes[at]!;
            const need =
                lead >= 0xf0 && lead <= 0xf4
                    ? 3
                    : lead >= 0xe0 && lead <= 0xef
                      ? 2
                      : lead >= 0xc2 && lead <= 0xdf
                        ? 1
                        : 0;
            out.push(lead);
            at++;
            let present = 0;
            while (present < need && isContinuation(bytes[at + present])) present++;
            if (present === need) continue;
            const pick = this.#likeliest(lead, need, bytes, at, invisible, space, language);
            if (!pick) continue;
            out.push(...pick.tail);
            at = pick.next;
            count += pick.filled;
        }
        return { bytes: Uint8Array.from(out), count };
    }

    /**
     * Whether `bytes` look like UTF-8 that lost a byte here and there: of its sequences beyond ASCII, at least two in
     * three whole (or one broken, in a short text). Bytes that were never UTF-8 break nearly all of theirs, and trying to fill them is only work.
     */
    #mostlyUtf8(bytes: Uint8Array): boolean {
        let whole = 0;
        let broken = 0;
        let at = 0;
        while (at < bytes.length) {
            const lead = bytes[at]!;
            at++;
            if (lead < 0x80) continue;
            const need =
                lead >= 0xf0 && lead <= 0xf4
                    ? 3
                    : lead >= 0xe0 && lead <= 0xef
                      ? 2
                      : lead >= 0xc2 && lead <= 0xdf
                        ? 1
                        : 0;
            let present = 0;
            while (present < need && isContinuation(bytes[at + present])) present++;
            at += present;
            if (need > 0 && present === need) whole++;
            else broken++;
        }
        return broken <= Math.max(1, whole / 2);
    }

    /**
     * The likeliest way to complete the sequence `lead` starts at `at`: the continuation bytes there, with invisible
     * bytes (at most two) between or after them, or a space read as a no-break space. None if none makes a character.
     */
    #likeliest(
        lead: number,
        need: number,
        bytes: Uint8Array,
        at: number,
        invisible: readonly number[],
        space: number | undefined,
        language: LanguageChoice,
    ): { tail: readonly number[]; next: number; filled: number } | null {
        let best: { tail: readonly number[]; next: number; filled: number } | null = null;
        let bestScore = -Infinity;
        const walk = (tail: readonly number[], next: number, filled: number): void => {
            if (tail.length === need) {
                // A continuation byte left over would belong to nothing.
                if (isContinuation(bytes[next])) return;
                const reading = this.#decoder.read("utf-8", Uint8Array.of(lead, ...tail));
                if (!reading.whole || [...reading.text].length !== 1) return;
                const score = this.#scorer.score(reading.text, language);
                if (score > bestScore || (score === bestScore && best !== null && filled < best.filled)) {
                    bestScore = score;
                    best = { tail, next, filled };
                }
                return;
            }
            const byte = bytes[next];
            if (isContinuation(byte)) walk([...tail, byte!], next + 1, filled);
            if (byte === 0x20 && space !== undefined) walk([...tail, space], next + 1, filled + 1);
            if (filled < 2) for (const each of invisible) walk([...tail, each], next, filled + 1);
        };
        walk([], at, 0);
        return best;
    }

    /** The bytes from 80 to BF a charset reads as control characters — invisible, and dropped when copied. */
    #invisibleBytes(read: CharsetId): readonly number[] {
        const out: number[] = [];
        for (const [code, sequences] of this.#tables.table(read))
            if (code >= 0x80 && code <= 0x9f)
                for (const each of sequences)
                    if (each.length === 1 && each[0]! >= 0x80 && each[0]! <= 0xbf) out.push(each[0]!);
        return out.sort((a, b) => a - b);
    }

    /** An ISO-2022-JP text whose escape characters were dropped, with them back — or null if it does not look like one. */
    #escapesBack(text: string): string | null {
        if (!/\$[B@][!-~]{2}/u.test(text) || /[^\u0000-\u007f]/u.test(text)) return null;
        const escaped = text.replace(/\u001b?(\$[B@]|\([BJ])/gu, "\u001b$1");
        const reading = this.#decoder.read(
            "iso-2022-jp",
            Uint8Array.from(escaped, (char) => char.charCodeAt(0)),
        );
        return reading.text === text ? null : reading.text;
    }

    /** `text` taken back by `cause`, with how many invisible characters were put back — null when it cannot be. */
    #apply(text: string, cause: Cause, language: LanguageChoice): { text: string; filled: number } | null {
        let out = text;
        let filled = 0;
        for (const step of [...cause.steps].reverse()) {
            const encoded = this.#tables.encode(out, step.read);
            if (encoded.foreign > 0) return null;
            const reading = this.#readBack(encoded, step.written, step.read, language);
            out = reading.text;
            filled += reading.filled;
        }
        return { text: cause.composed ? out.normalize("NFC") : out, filled };
    }

    /**
     * The drafts by text — one candidate each, its causes the most usual first — best first, as many as are kept. Read
     * from `probe`, a candidate's cause counts as much as the part of it that differs from `probe`; with none, the
     * drafts' scores already count it.
     */
    #group(drafts: readonly Draft[], language: LanguageChoice, probe: string | null, scale: number): Candidate[] {
        const byText = new Map<string, { score: number; causes: Cause[] }>();
        for (const draft of drafts) {
            const entry = byText.get(draft.text);
            if (entry) {
                entry.score = Math.max(entry.score, draft.score);
                if (!entry.causes.some((cause) => sameCause(cause, draft.cause))) entry.causes.push(draft.cause);
            } else byText.set(draft.text, { score: draft.score, causes: [draft.cause] });
        }
        const weight = (cause: Cause) => this.#weight(cause, language);
        return [...byText]
            .map(([text, { score, causes }]) => {
                causes.sort((a, b) => weight(b) - weight(a));
                return {
                    text,
                    causes,
                    lost: countOf(text, "�"),
                    score:
                        probe === null
                            ? score
                            : score +
                              this.#usual(causes[0]!, language, changedShare(probe, text), !text.includes("�"), scale),
                };
            })
            .sort((a, b) => b.score - a.score)
            .slice(0, KEPT);
    }

    /** How usual a cause is, 0 to 1. */
    #weight(cause: Cause, language: LanguageChoice): number {
        return (
            cause.steps.reduce((product, step) => product * usualness(step.written, step.read, language), 1) -
            cause.filled * 0.01
        );
    }

    /**
     * What a cause adds to the score of a text it changes `share` of: the most usual most, and less for each garbling
     * beyond the first. One garbling is free — one written in UTF-8, if there is one. Each other written in UTF-8, the
     * text read whole (`sound`), counts over the part changed too; the rest over the whole text, as a reading of
     * single bytes as other single bytes can be made of nearly any text.
     */
    #usual(cause: Cause, language: LanguageChoice, share: number, sound: boolean, scale: number): number {
        const utf8 = sound ? cause.steps.filter((step) => step.written === "utf-8").length : 0;
        const other = cause.steps.length - utf8;
        const extraUtf8 = Math.max(0, utf8 - 1);
        const extraOther = utf8 > 0 ? other : Math.max(0, other - 1);
        return scale * (share * (NUDGE * this.#weight(cause, language) - LAYER * extraUtf8) - LAYER * extraOther);
    }

    /**
     * Whether the first candidate is a way back from `probe` (which scores `raw`), and what to say. The text as it is
     * counts as if read by the most usual cause — no garbling is at least as usual as any — over the part the first
     * candidate changes, as that candidate's cause does.
     */
    #judge(
        probe: string,
        raw: number,
        candidates: readonly Candidate[],
        signs: readonly LostSign[],
        language: LanguageChoice,
        scale: number,
    ): { verdict: Verdict; improves: boolean } {
        const [first] = candidates;
        const none = signs.length > 0 ? "lost" : "intact";
        if (!first) return { verdict: none, improves: false };
        // How much better it reads, its cause counted over the whole text (as the text as it is), and over the part it
        // changes.
        const share = changedShare(probe, first.text);
        const usual = this.#usual(first.causes[0]!, language, 1, true, scale);
        const gain = this.#scorer.score(first.text, language) + usual - (raw + scale * NUDGE);
        const partGain = first.score - (raw + share * scale * NUDGE);
        const utf8 = soundUtf8(first);
        const shows = utf8 || this.#marksGone(probe, first, language);
        const unlikely =
            !probe.includes("�") &&
            first.causes.every((cause) => {
                const step = cause.steps[cause.steps.length - 1];
                return step !== undefined && step.read === "utf-8" && kindOf(step.written) === "multi";
            });
        const improves =
            !unlikely && (utf8 || !onlySymbols(probe, first.text)) && (gain > IMPROVES_BY || (partGain > 0 && shows));
        if (!improves) return { verdict: none, improves };
        // Most of it gone: whatever comes back is a few characters, not the text.
        if (mostlyLost(first)) return { verdict: "lost", improves };
        // The nearest rival that is another text, not the same one with a letter or two read otherwise — and not one
        // mostly lost when the first lost nothing: that one is no way the text could have read. How far behind it is
        // counts over the part of the text the two change.
        const rival = candidates
            .slice(1)
            .find((each) => !nearly(each.text, first.text) && !(first.lost === 0 && mostlyLost(each)));
        const clear = !rival || (first.score - rival.score) / Math.max(share, changedShare(probe, rival.text)) >= 0.06;
        const sure = first.score >= 0.55 && (gain >= 0.1 || (partGain > 0 && shows)) && clear;
        return { verdict: sure ? "sure" : "unsure", improves };
    }

    /**
     * Whether `candidate` is without marks of garbling `probe` has — letters the language chosen does not write among
     * them, when the candidate has none of those left.
     */
    #marksGone(probe: string, candidate: Candidate, language: LanguageChoice): boolean {
        const before = this.#scorer.measure(probe, language);
        const after = this.#scorer.measure(candidate.text, language);
        const letters = after.unknown === 0 ? UNKNOWN * before.unknown : 0;
        return before.marks + letters - after.marks >= MARKS_BY;
    }
}

/**
 * The part of `text` the search reads: its first PROBE characters, ending after a line break, or after a space that
 * follows an ASCII character, near the end. Cut inside a character's bytes, the part would end in a lost character —
 * no reading of it would be sound enough to take back again, and what was cut would be "put back". A space that stands
 * for a no-break space (one of a garbled character's bytes) follows the character, not ASCII.
 */
export function probeOf(text: string): string {
    const chars = [...text];
    if (chars.length <= PROBE) return text;
    for (let end = PROBE; end > PROBE / 2; end--) {
        const last = chars[end - 1]!;
        const before = chars[end - 2]!;
        if (last === "\n" || ((last === " " || last === "\t") && before.codePointAt(0)! < 0x80))
            return chars.slice(0, end).join("");
    }
    return chars.slice(0, PROBE).join("");
}

/**
 * The share of `text`'s characters, spaces aside, in the words where it differs from `from`: word for word when both
 * have as many words, else from the first word that differs to the last.
 */
export function changedShare(from: string, text: string): number {
    const before = wordsOf(from);
    const after = wordsOf(text);
    const length = (words: readonly string[]) => words.reduce((sum, word) => sum + [...word].length, 0);
    const total = length(after);
    if (total === 0) return 1;
    let changed: readonly string[];
    if (before.length === after.length) changed = after.filter((word, at) => word !== before[at]);
    else {
        let start = 0;
        while (start < before.length && start < after.length && before[start] === after[start]) start++;
        let end = 0;
        while (
            end < before.length - start &&
            end < after.length - start &&
            before[before.length - 1 - end] === after[after.length - 1 - end]
        )
            end++;
        changed = after.slice(start, after.length - end);
    }
    return Math.max(1, length(changed)) / total;
}

const wordsOf = (text: string) => text.split(/\s+/u).filter((word) => word !== "");

/** Whether a candidate was written in UTF-8 (each time) and read back whole. */
function soundUtf8(candidate: Candidate): boolean {
    return (
        candidate.lost === 0 &&
        candidate.causes.some(
            (cause) => cause.steps.length > 0 && cause.steps.every((step) => step.written === "utf-8"),
        )
    );
}

const isLetter = (char: string | undefined) => char !== undefined && familyOf(classify(char.codePointAt(0)!)) !== null;

/**
 * Whether all `text` changes of `from`, word for word, is a character here and there that is not a letter and not
 * between two letters: a symbol read as something else.
 */
export function onlySymbols(from: string, text: string): boolean {
    const before = wordsOf(from);
    const after = wordsOf(text);
    if (before.length !== after.length) return false;
    return before.every((word, at) => {
        const other = after[at]!;
        if (word === other) return true;
        const left = [...word];
        const right = [...other];
        let start = 0;
        while (start < left.length && start < right.length && left[start] === right[start]) start++;
        let end = 0;
        while (
            end < left.length - start &&
            end < right.length - start &&
            left[left.length - 1 - end] === right[right.length - 1 - end]
        )
            end++;
        if (left.length - start - end !== 1) return false;
        const char = left[start];
        return !isLetter(char) && !(isLetter(left[start - 1]) && isLetter(left[start + 1]));
    });
}

/** Whether most of a candidate's characters were lost: what comes back of it is a few characters, not the text. */
function mostlyLost(candidate: Candidate): boolean {
    return candidate.lost > [...candidate.text].filter((char) => char.trim() !== "").length * LOST_SHARE;
}

const isContinuation = (byte: number | undefined) => byte !== undefined && byte >= 0x80 && byte <= 0xbf;

function join(parts: readonly (Uint8Array | null)[]): Uint8Array {
    let length = 0;
    for (const part of parts) length += part?.length ?? 0;
    const out = new Uint8Array(length);
    let at = 0;
    for (const part of parts) {
        if (!part) continue;
        out.set(part, at);
        at += part.length;
    }
    return out;
}

/**
 * Two texts of the same length that differ in at most one character in twenty: one read otherwise in a letter or two.
 * A text shorter than twenty characters has no letter to spare — one letter read otherwise there is another word (café
 * and caf챕), so only the same text is near.
 */
export function nearly(a: string, b: string): boolean {
    const left = [...a];
    const right = [...b];
    if (left.length !== right.length) return false;
    let differ = 0;
    for (let at = 0; at < left.length; at++) if (left[at] !== right[at]) differ++;
    return differ <= Math.floor(left.length / 20);
}

function sameCause(a: Cause, b: Cause): boolean {
    return (
        a.filled === b.filled &&
        a.escapes === b.escapes &&
        a.composed === b.composed &&
        a.steps.length === b.steps.length &&
        a.steps.every((step, at) => step.written === b.steps[at]!.written && step.read === b.steps[at]!.read)
    );
}
