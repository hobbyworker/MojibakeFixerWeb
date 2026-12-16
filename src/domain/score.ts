// How much a text looks like something a person wrote, rather than bytes read in the wrong charset — the score that puts
// candidates in order. A text is scored as written in each script it has letters of (a Latin one in each language), and
// the best counts. In one script, each character counts for or against: the script's letters for, as much as they are
// common (a Hangul syllable or a Han character as often as Korean, Japanese or Chinese writing has it — a text read in
// the wrong charset is made of characters taken nearly at random from a standard's rows); Latin letters in a text of
// another script a little less; letters of other scripts, control characters, lost characters and private-use ones
// against; the symbols garbling leaves a little against. Some things a garbled text does and writing does not count
// against too: a change of script inside a word (a garbled word jumps between Latin letters, symbols, Cyrillic and
// Greek), a capital letter after a small one (and, a little, one beyond ASCII standing alone after a word that ends in a
// small letter), quotation marks and bullets between letters of a word (with other symbols beside them or not), a Latin
// word of three letters or more with none of them ASCII, a Thai mark or a Thai vowel written after a consonant with no
// consonant to sit on, a Greek, Hebrew or Arabic final letter inside a word, a Russian word that starts with ы, ь or ъ,
// has one of them after a vowel, three vowels in a row or five consonants, Hangul syllables in a row with the same
// initial consonant (garbled ones often come from one row of the standard), a character beyond ASCII that comes every
// other character (the lead byte of a two-byte charset, read one byte at a time), and a space between Chinese or
// Japanese characters, which are written without them. A language, when known, is the one tried first; the others count
// a little less.
//
// Those things are also counted apart, as marks: how much a text shows of garbling, however long it is. One garbled
// word in a long text moves the score little, and its marks tell it from a symbol that only reads as a letter in
// another charset. Letters beyond ASCII that the language chosen does not write are counted too, though they cost nothing.
import type { CharsetId } from "./charsets";
import { HAN_JAPANESE, HAN_SIMPLIFIED, HAN_TRADITIONAL } from "./han";
import { HANGUL_BY_FREQUENCY } from "./hangul";
import { LANGUAGES, PROFILES, type Language, type LanguageChoice, type Script } from "./languages";
import { classify, familyOf, type CharClass, type Family } from "./letters";
import type { CharacterRange, Tables } from "./tables";

/** The scripts a text is scored in: the languages' and two the tool has charsets for but no language of. */
type Writing = Script | "greek" | "hebrew";

/** The scripts Han characters are scored in by how often they are written. */
type HanWriting = "japanese" | "simplified" | "traditional";

const HAN_BY_WRITING: Readonly<Record<HanWriting, string>> = {
    japanese: HAN_JAPANESE,
    simplified: HAN_SIMPLIFIED,
    traditional: HAN_TRADITIONAL,
};

/** The often used characters of a national standard. */
type Common = "hangul" | "hanja" | "gb1" | "gb2" | "jis1" | "jis2" | "big5a" | "big5b";

/** Where each one is: the charset, and the rows. */
const COMMON_RANGES: Readonly<Record<Common, readonly [CharsetId, readonly CharacterRange[]]>> = {
    // KS X 1001: rows 16–40 Hangul (2,350), rows 42–93 Hanja (4,888).
    hangul: ["euc-kr", [[0xb0a1, 0xc8fe, 0xa1, 0xfe]]],
    hanja: ["euc-kr", [[0xcaa1, 0xfdfe, 0xa1, 0xfe]]],
    // GB 2312: level 1 rows 16–55 (3,755), level 2 rows 56–87 (3,008).
    gb1: ["gbk", [[0xb0a1, 0xd7f9, 0xa1, 0xfe]]],
    gb2: ["gbk", [[0xd8a1, 0xf7fe, 0xa1, 0xfe]]],
    // JIS X 0208: level 1 rows 16–47 (2,965), level 2 rows 48–84 (3,390).
    jis1: ["euc-jp", [[0xb0a1, 0xcfd3, 0xa1, 0xfe]]],
    jis2: ["euc-jp", [[0xd0a1, 0xf4a6, 0xa1, 0xfe]]],
    // Big5: frequently used A440–C67E (5,401), less frequently used C940–F9D5 (7,652).
    big5a: [
        "big5",
        [
            [0xa440, 0xc67e, 0x40, 0x7e],
            [0xa440, 0xc67e, 0xa1, 0xfe],
        ],
    ],
    big5b: [
        "big5",
        [
            [0xc940, 0xf9d5, 0x40, 0x7e],
            [0xc940, 0xf9d5, 0xa1, 0xfe],
        ],
    ],
};

/**
 * How common the letters of a script are, in three tiers, small letters given (capitals count the same): Russian for
 * Cyrillic (with Ukrainian's own letters among the rare), Greek, Hebrew, Arabic, Thai consonants. Letters of the script
 * outside the tiers count against — in Cyrillic, those of other languages that the Cyrillic charsets also have.
 */
const TIERS: Readonly<Partial<Record<Writing, readonly [string, string, string]>>> = {
    cyrillic: ["оеаинтсрвлкмдпу", "яыьгзбчйхжшю", "цщэфъёіїєґ"],
    greek: ["αοιετσνηυρπκμλωάέίόύήώς", "δγχθφβζξψϊϋΐΰ", ""],
    hebrew: ["יוהלרמאתבשנקדעכםן", "חפסגטזצךףץ", ""],
    arabic: ["اليمونرتبعهةد", "سفكقحجشصطخأإى", "ذزضثغظآؤئء"],
    thai: ["กนรมงยวทอดสลตบปคจขหพ", "ชซถผฝฟภญณธศษฉฐ", "ฎฏฑฒฆฌฬฮ"],
};

/** What a letter counts in each tier, and outside them. */
const TIER_WEIGHTS = [1, 0.7, 0.4, -0.3] as const;

/** What a change of script inside a word costs, a capital after a small letter, and a letter in the wrong place. */
const SWITCH = 0.7;
const CASE = 1.5;
const MISPLACED = 0.7;
/**
 * What a Hangul syllable of KS X 1001 counts in Hangul: from 1 for the most frequent down to RARE_HANGUL for the last
 * one met in the treebanks (hangul.ts), and UNMET_HANGUL for one never met — rarer than one in a million.
 */
const RARE_HANGUL = 0.9;
const UNMET_HANGUL = 0.6;
/**
 * What a Han character counts in Chinese or Japanese writing, by how often it is written there (han.ts): 1 for the
 * COMMON_HAN most frequent, then less as it gets rarer — as the logarithm of its place — down to RARE_HAN for the last
 * one met; UNMET_HAN for one of the standard's often used characters never met. A text read in the wrong charset is
 * made of characters taken nearly at random from the standard's rows, most of them rare in writing.
 */
const COMMON_HAN = 500;
const RARE_HAN = 0.5;
const UNMET_HAN = 0.3;

/** What two Hangul syllables in a row with the same initial consonant (other than ㅇ) cost. */
const SAME_INITIAL = 0.4;
/** What a character beyond ASCII coming every other character, the third time on, costs. */
const ALTERNATING = 1;
/** What a space between Chinese or Japanese characters costs. */
const CJK_SPACE = 2;
/** What a lost character costs. A run of them counts once: one character lost in bytes often comes back as several. */
const LOST = 1.2;
/** What each letter past the second of a Latin word with no ASCII letter costs. */
const NO_ASCII = 0.5;
/** What a capital beyond ASCII standing alone as a word costs, after a word that ends in a small letter (perché Ú lungo). */
const LONE = 0.5;
/** How much less a script other than the language's counts. */
const ASIDE = 0.2;
/** How a text reads in a script: its score, the marks of garbling in it, and its Latin letters beyond ASCII the language chosen does not write. */
export interface Measure {
    readonly score: number;
    readonly marks: number;
    readonly unknown: number;
}

const codesOf = (text: string): ReadonlySet<number> => new Set([...text].map((char) => char.codePointAt(0)!));

/** The Latin languages, each with its letters beyond ASCII. */
const LATIN: readonly (readonly [Language, ReadonlySet<number>])[] = LANGUAGES.filter(
    (language) => PROFILES[language].script === "latin",
).map((language) => [language, codesOf(PROFILES[language].letters)]);

/** The scripts a text may be in, for the families of its letters. */
const BY_FAMILY: Readonly<Record<Family, readonly Writing[]>> = {
    latin: ["latin"],
    greek: ["greek"],
    cyrillic: ["cyrillic"],
    hebrew: ["hebrew"],
    arabic: ["arabic"],
    devanagari: ["devanagari"],
    thai: ["thai"],
    hangul: ["hangul"],
    cjk: ["japanese", "simplified", "traditional"],
};

/** The family each script writes its letters in. */
const HOME: Readonly<Record<Writing, Family>> = {
    hangul: "hangul",
    japanese: "cjk",
    simplified: "cjk",
    traditional: "cjk",
    latin: "latin",
    cyrillic: "cyrillic",
    greek: "greek",
    hebrew: "hebrew",
    thai: "thai",
    arabic: "arabic",
    devanagari: "devanagari",
};

/** Punctuation outside ASCII that writing uses — and what garbling leaves of Windows-1252's 80–9F. */
const USUAL_PUNCT = codesOf("‘’“”„–—…•·‐");
const GARBLE_PUNCT = codesOf("†‡‰‹›‚ˆ˜™");
/** Punctuation that writing does not put between two letters of a word (an apostrophe, a dash or dots it does). */
const NOT_INSIDE = codesOf("“”„‟«»‹›•†‡‰‚");
/** ASCII punctuation prose uses. */
const PROSE_PUNCT = codesOf(".,!?'\"():;-/");

/** The tone marks Windows-1258 writes apart from their vowel (its bytes CC, EC, DE, D2, F2): grave, acute, tilde, hook above, dot below. */
const TONE_MARKS: ReadonlySet<number> = new Set([0x300, 0x301, 0x303, 0x309, 0x323]);

/** A Latin vowel a Vietnamese tone mark sits on — a, e, i, o, u, y, with or without a mark of its own (â, ơ, ư …). */
const isVowel = (code: number): boolean => /^[aeiouy]/i.test(String.fromCodePoint(code).normalize("NFD"));
const LOW_QUOTE = 0x201e;
/** Russian vowels, and the letters that never start a word nor come after a vowel. */
const VOWELS = codesOf("аеёиоуыэюя");
const SIGNS = codesOf("ыьъ");
const FINAL_SIGMA = 0x3c2;

/** A text taken apart once, to be scored in several scripts. */
interface Parsed {
    readonly codes: readonly number[];
    readonly types: readonly CharClass[];
    /** 1 for a capital, −1 for a small letter, 0 otherwise. */
    readonly cases: readonly number[];
    readonly families: ReadonlySet<Family>;
    /** The characters that are not spaces. */
    readonly count: number;
    /** How many times each Latin letter beyond ASCII comes, and how many there are. */
    readonly latin: ReadonlyMap<number, number>;
    readonly latinCount: number;
}

export class Scorer {
    readonly #tables: Tables;
    readonly #common = new Map<Common, ReadonlySet<number>>();
    readonly #tiers = new Map<Writing, ReadonlyMap<number, number>>();
    #hangul: ReadonlyMap<number, number> | null = null;
    readonly #han = new Map<HanWriting, ReadonlyMap<number, number>>();

    constructor(tables: Tables) {
        this.#tables = tables;
    }

    /** The score of `text`, about −3 to 1: higher looks more like writing. Nothing to score gives −Infinity. */
    score(text: string, language: LanguageChoice): number {
        return this.measure(text, language).score;
    }

    /** The score of `text`, and the marks of garbling it shows as read in the script it scores best in. */
    measure(text: string, language: LanguageChoice): Measure {
        const parsed = parse(text);
        if (parsed.count === 0) return { score: -Infinity, marks: 0, unknown: 0 };
        const own = language === "any" ? null : PROFILES[language].script;
        const writings = new Set<Writing>([...parsed.families].flatMap((family) => BY_FAMILY[family]));
        if (own) writings.add(own);
        if (writings.size === 0) return this.#scoreIn(parsed, null);
        let best: Measure = { score: -Infinity, marks: 0, unknown: 0 };
        for (const writing of writings) {
            const raw = this.#scoreIn(parsed, writing);
            if (writing !== "latin") {
                const score = raw.score - (own && writing !== own ? ASIDE : 0);
                if (score > best.score) best = { ...raw, score };
                continue;
            }
            // A Latin text in each Latin language: its letters beyond ASCII count for, the others not.
            // The letters the language chosen does not write — when it writes some beyond ASCII.
            let top = -Infinity;
            let unknown = 0;
            for (const [each, letters] of LATIN) {
                let known = 0;
                for (const [code, times] of parsed.latin) if (letters.has(code)) known += times;
                if (each === language && letters.size > 0) unknown = parsed.latinCount - known;
                top = Math.max(top, raw.score + known / parsed.count - (own && each !== language ? ASIDE : 0));
            }
            if (top > best.score) best = { score: top, marks: raw.marks, unknown };
        }
        return best;
    }

    /** A text as written in `writing` (a Latin one with no letter beyond ASCII counted yet), or in none. */
    #scoreIn(parsed: Parsed, writing: Writing | null): Measure {
        const { codes, types, cases } = parsed;
        const cjk = writing !== null && cjkWriting(writing);
        let sum = 0;
        let marks = 0;
        const mark = (cost: number) => {
            sum -= cost;
            marks += cost;
        };
        let counted = parsed.count;
        let vowels = 0;
        let consonants = 0;
        let wordLetters = 0;
        let previous: Family | "symbol" | null = null;
        let last: CharClass = "space";
        let lastCode = 0;
        let lastSeen: CharClass = "space";
        let spaced = true;
        // The case of the word's last letter, and its Latin letters: all of them, and the ASCII ones.
        let wordCase = 0;
        // Whether the symbols just read came after a letter of the word.
        let inside = false;
        // The characters of the word, and whether the word before it ended in a small letter.
        let wordChars = 0;
        let afterSmall = false;
        let latinLetters = 0;
        let asciiLetters = 0;
        const endWord = () => {
            if (writing === "latin" && asciiLetters === 0 && latinLetters > 2) sum -= NO_ASCII * (latinLetters - 2);
            if (wordChars === 1 && wordCase === 1 && lastCode >= 0x80 && afterSmall) sum -= LONE;
            afterSmall = wordChars > 0 && wordCase === -1 && familyOf(last) !== null;
            wordChars = 0;
            previous = null;
            inside = false;
            wordCase = 0;
            vowels = 0;
            consonants = 0;
            wordLetters = 0;
            latinLetters = 0;
            asciiLetters = 0;
        };
        for (let at = 0; at < codes.length; at++) {
            const code = codes[at]!;
            const type = types[at]!;
            if (type === "space") {
                endWord();
                if (last === "greek" && lastCode === 0x3c3) mark(MISPLACED);
                last = type;
                spaced = true;
                continue;
            }
            if (type === "replacement") {
                if (last !== "replacement") sum -= LOST;
                else counted--;
                last = type;
                lastSeen = type;
                spaced = false;
                continue;
            }
            if (NOT_INSIDE.has(code) && letterNear(types, at, -1) && letterNear(types, at, 1)) mark(MISPLACED);
            const weight = this.#weigh(code, type, last, lastCode, writing);
            sum += weight;
            wordChars++;
            // A mark on what it cannot sit on.
            if (type === "combining" && weight === -1) marks += 1;
            const family: Family | "symbol" | null =
                familyOf(type) ??
                (type === "latin-symbol" || type === "symbol" || type === "box" || type === "control"
                    ? "symbol"
                    : null);
            if (family) {
                if (previous && previous !== family) {
                    sum -= SWITCH;
                    // A mark where two scripts meet in a word, or a symbol has letters on both sides: one at a word's
                    // edge (¿Qué, m², ©Disney) is writing.
                    if (family !== "symbol" && previous !== "symbol") marks += SWITCH;
                    else if (family !== "symbol" && inside) marks += 2 * SWITCH;
                }
                inside = family === "symbol" && (inside || (previous !== null && previous !== "symbol"));
                previous = family;
            }
            const letterCase = cases[at]!;
            if (letterCase !== 0) {
                if (letterCase === 1 && wordCase === -1 && (code >= 0x80 || lastCode >= 0x80)) mark(CASE);
                wordCase = letterCase;
            }
            if (writing === "cyrillic" && type === "cyrillic") {
                const lower = code >= 0x410 && code <= 0x42f ? code + 0x20 : code;
                if (SIGNS.has(lower) && (wordLetters === 0 || vowels > 0)) mark(MISPLACED);
                vowels = VOWELS.has(lower) ? vowels + 1 : 0;
                if (vowels >= 3) mark(MISPLACED);
                consonants = VOWELS.has(lower) || SIGNS.has(lower) ? 0 : consonants + 1;
                if (consonants > 4) mark(MISPLACED);
            } else {
                vowels = 0;
                consonants = 0;
            }
            if (family && family !== "symbol") wordLetters++;
            if (type === "ascii-letter") asciiLetters++;
            if (type === "ascii-letter" || type === "latin-letter") latinLetters++;
            if (cjk && spaced && isCjk(type) && isCjk(lastSeen)) mark(CJK_SPACE);
            // A final letter goes at the end of a word: Hebrew's five, Greek's sigma, Arabic's tāʾ marbūṭa and alif maqṣūra.
            if (
                last === type &&
                ((type === "hebrew" && isHebrewFinal(lastCode) && isHebrewLetter(code)) ||
                    (type === "greek" && lastCode === FINAL_SIGMA) ||
                    (type === "arabic" && (lastCode === 0x629 || lastCode === 0x649) && code >= 0x621 && code <= 0x64a))
            )
                mark(MISPLACED);
            if (writing === "hangul" && type === "hangul" && last === "hangul") {
                const initial = Math.floor((code - 0xac00) / 588);
                if (initial !== 11 && initial === Math.floor((lastCode - 0xac00) / 588)) sum -= SAME_INITIAL;
            }
            if (
                code >= 0x80 &&
                type !== "cyrillic" &&
                type !== "greek" &&
                at >= 4 &&
                codes[at - 2] === code &&
                codes[at - 4] === code &&
                codes[at - 1] !== code &&
                codes[at - 3] !== code
            )
                mark(ALTERNATING);
            last = type;
            lastCode = code;
            lastSeen = type;
            spaced = false;
        }
        endWord();
        return { score: counted === 0 ? -Infinity : sum / counted, marks, unknown: 0 };
    }

    #weigh(code: number, type: CharClass, last: CharClass, lastCode: number, writing: Writing | null): number {
        const family = familyOf(type);
        // A letter of a script the text is not scored in.
        const away = writing !== null && family !== null && HOME[writing] !== family && type !== "ascii-letter";
        switch (type) {
            case "ascii-punct":
                // Chinese and Japanese end a clause with their own marks (，。、).
                if (writing !== null && cjkWriting(writing) && isCjk(last)) return 0.2;
                return PROSE_PUNCT.has(code) ? 0.8 : 0.2;
            case "punct":
                // A low quotation mark opens a quotation; after a letter it is what garbling leaves.
                if (code === LOW_QUOTE && last !== "space") return -0.3;
                return USUAL_PUNCT.has(code) ? 1 : GARBLE_PUNCT.has(code) ? -0.3 : code === 0x20ac ? 0 : 0.2;
            case "latin-letter":
                if (writing === "latin") return 0;
                return away ? -0.4 : 0.4;
            case "combining":
                // Windows-1258 writes Vietnamese tone marks apart; on a vowel they are part of it. Any other mark, and
                // a mark on anything else, is what a byte sequence read wrong leaves (UTF-8's CC A9 is U+0329).
                if (!TONE_MARKS.has(code) || !isVowel(lastCode)) return -1;
                return writing === "latin" ? 0.6 : 0;
            case "greek":
            case "cyrillic":
            case "hebrew":
                if (away) return -0.4;
                return writing === null ? 0.7 : this.#tier(writing, code, last);
            case "arabic":
                if (away) return -0.4;
                if (writing === null) return 0.8;
                return code >= 0x621 && code <= 0x64a
                    ? (this.#tiersOf("arabic").get(code) ?? TIER_WEIGHTS[3])
                    : arabic(code);
            case "thai":
                if (away) return -0.4;
                return writing === null ? 0.8 : this.#thai(code, last, lastCode);
            case "hangul":
                if (this.#has("hangul", code))
                    return writing === "hangul" ? this.#syllable(code) : writing === null ? 0.8 : -0.2;
                return writing === "hangul" ? -0.3 : -0.8;
            case "jamo":
                // Compatibility jamo stand alone in chat (ㅋㅋ, ㅠㅠ); the others only make up syllables.
                return writing === "hangul" && code >= 0x3131 && code <= 0x318e ? 0.5 : -0.4;
            case "kana":
                if (writing === "japanese") return 1;
                if (writing === null) return 0.9;
                return writing === "hangul" ? -0.6 : cjkWriting(writing) ? -0.5 : -0.4;
            case "halfwidth-kana":
                return writing === "japanese" ? -0.3 : -0.6;
            case "han":
                return this.#hanWeight(code, writing);
            case "han-rare":
                return -0.6;
            case "cjk-punct":
                // Full-width letters and digits are rarer than the marks.
                if (isFullwidthLetter(code))
                    return writing === null || writing === "hangul" || cjkWriting(writing) ? 0.3 : 0;
                return writing === null || writing === "hangul" || cjkWriting(writing) ? 1 : 0;
            case "digit":
                return 1;
            case "ascii-letter":
                // A Latin letter: in a text scored as written in another script, a letter of a script aside.
                return writing === null || writing === "latin" ? 1 : 1 - ASIDE;
            case "devanagari":
                return away ? -0.4 : writing === null ? 0.8 : 1;
            case "symbol":
                return -0.5;
            case "latin-symbol":
                return -0.3;
            case "box":
                return -0.8;
            case "replacement":
                return -LOST;
            case "private":
                return -2;
            case "control":
            case "surrogate":
                return -3;
            case "space":
                return 0;
            case "other":
                return -0.6;
        }
    }

    /** A letter of Cyrillic, Greek or Hebrew in its own script: as common as it is; a Hebrew point after a letter. */
    #tier(writing: Writing, code: number, last: CharClass): number {
        if (writing === "hebrew" && !isHebrewLetter(code)) {
            if (code >= 0x591 && code <= 0x5c7) return last === "hebrew" ? 0.3 : -1;
            return code >= 0x5f3 && code <= 0x5f4 ? 0.5 : -0.6;
        }
        return this.#tiersOf(writing).get(code) ?? TIER_WEIGHTS[3];
    }

    /** A Hangul syllable of KS X 1001 in Hangul: as frequent as it is in Korean writing. */
    #syllable(code: number): number {
        if (!this.#hangul) {
            const map = new Map<number, number>();
            const met = [...HANGUL_BY_FREQUENCY];
            met.forEach((char, at) => map.set(char.codePointAt(0)!, 1 - ((1 - RARE_HANGUL) * at) / (met.length - 1)));
            this.#hangul = map;
        }
        return this.#hangul.get(code) ?? UNMET_HANGUL;
    }

    /** What a Han character met in `writing`'s treebank counts, by its place there; none for one never met. */
    #frequent(writing: HanWriting, code: number): number | undefined {
        let map = this.#han.get(writing);
        if (!map) {
            const ranked = [...HAN_BY_WRITING[writing]];
            const span = Math.log(ranked.length / COMMON_HAN);
            const made = new Map<number, number>();
            ranked.forEach((char, at) =>
                made.set(
                    char.codePointAt(0)!,
                    at < COMMON_HAN ? 1 : 1 - ((1 - RARE_HAN) * Math.log((at + 1) / COMMON_HAN)) / span,
                ),
            );
            map = made;
            this.#han.set(writing, map);
        }
        return map.get(code);
    }

    #tiersOf(writing: Writing): ReadonlyMap<number, number> {
        let tiers = this.#tiers.get(writing);
        if (!tiers) {
            const map = new Map<number, number>();
            (TIERS[writing] ?? []).forEach((letters, tier) => {
                for (const char of letters)
                    for (const each of [char, char.toUpperCase()]) map.set(each.codePointAt(0)!, TIER_WEIGHTS[tier]!);
            });
            tiers = map;
            this.#tiers.set(writing, tiers);
        }
        return tiers;
    }

    /**
     * A Thai character in Thai. Vowel signs above and below and tone marks sit on a consonant (or on such a sign), and so
     * do the vowels written after one (ะ า ำ); the vowels written before a consonant need one after them.
     */
    #thai(code: number, last: CharClass, lastCode: number): number {
        const after = last === "thai" ? lastCode : 0;
        if (isThaiLeading(after) && !isThaiConsonant(code)) return -1;
        if (isThaiConsonant(code)) return this.#tiersOf("thai").get(code) ?? TIER_WEIGHTS[3];
        if (isThaiMark(code) || isThaiFollowing(code)) return isThaiConsonant(after) || isThaiMark(after) ? 1 : -1;
        if (isThaiLeading(code) || code === 0xe2f || code === 0xe46) return 1;
        // Thai digits: writing uses Arabic ones far more.
        if (code >= 0xe50 && code <= 0xe59) return 0.3;
        if (code === 0xe3f) return 0.5;
        return -1;
    }

    /**
     * A Han character: as frequent as it is in the writing (or, never met there, as common as the standard of the script
     * keeps it) — or, in no script, as common as any of the standards keeps it.
     */
    #hanWeight(code: number, writing: Writing | null): number {
        switch (writing) {
            case "simplified":
                return (
                    this.#frequent(writing, code) ??
                    (this.#has("gb1", code) ? UNMET_HAN : this.#has("gb2", code) ? 0.3 : -0.5)
                );
            case "traditional":
                return (
                    this.#frequent(writing, code) ??
                    (this.#has("big5a", code) ? UNMET_HAN : this.#has("big5b", code) ? 0.3 : -0.5)
                );
            case "japanese":
                return (
                    this.#frequent(writing, code) ??
                    (this.#has("jis1", code) ? UNMET_HAN : this.#has("jis2", code) ? 0.2 : -0.5)
                );
            case "hangul":
                return this.#has("hanja", code) ? 0 : -0.6;
            case null:
                if (this.#has("gb1", code) || this.#has("big5a", code) || this.#has("jis1", code)) return 0.8;
                if (this.#has("gb2", code) || this.#has("big5b", code) || this.#has("jis2", code)) return 0.2;
                return -0.5;
            default:
                return -0.5;
        }
    }

    #has(common: Common, code: number): boolean {
        let set = this.#common.get(common);
        if (!set) {
            const [charset, ranges] = COMMON_RANGES[common];
            set = this.#tables.characters(charset, ranges);
            this.#common.set(common, set);
        }
        return set.has(code);
    }
}

function parse(text: string): Parsed {
    const codes: number[] = [];
    const types: CharClass[] = [];
    const cases: number[] = [];
    const families = new Set<Family>();
    const latin = new Map<number, number>();
    let count = 0;
    let latinCount = 0;
    for (const char of text) {
        const code = char.codePointAt(0)!;
        const type = classify(code);
        codes.push(code);
        types.push(type);
        if (type !== "space") count++;
        const family = familyOf(type);
        if (family) families.add(family);
        if (type === "latin-letter") {
            latin.set(code, (latin.get(code) ?? 0) + 1);
            latinCount++;
        }
        cases.push(
            type === "ascii-letter" || type === "latin-letter" || type === "greek" || type === "cyrillic"
                ? char.toLowerCase() !== char
                    ? 1
                    : char.toUpperCase() !== char
                      ? -1
                      : 0
                : 0,
        );
    }
    return { codes, types, cases, families, count, latin, latinCount };
}

const cjkWriting = (writing: Writing) =>
    writing === "japanese" || writing === "simplified" || writing === "traditional";
const isFullwidthLetter = (code: number) =>
    (code >= 0xff10 && code <= 0xff19) || (code >= 0xff21 && code <= 0xff3a) || (code >= 0xff41 && code <= 0xff5a);
const isCjk = (type: CharClass) =>
    type === "han" || type === "han-rare" || type === "kana" || type === "halfwidth-kana";
const isHebrewLetter = (code: number) => code >= 0x5d0 && code <= 0x5ea;
const isHebrewFinal = (code: number) =>
    code === 0x5da || code === 0x5dd || code === 0x5df || code === 0x5e3 || code === 0x5e5;
const isThaiConsonant = (code: number) => code >= 0xe01 && code <= 0xe2e;
const isThaiMark = (code: number) =>
    code === 0xe31 || (code >= 0xe34 && code <= 0xe3a) || (code >= 0xe47 && code <= 0xe4e);
const isThaiLeading = (code: number) => code >= 0xe40 && code <= 0xe44;

/** How far past other symbols a letter of the same word is looked for, on either side of punctuation inside a word. */
const NEAR = 3;

/** Whether a letter of the same word comes within NEAR characters of `at` in `direction`, past symbols only. */
function letterNear(types: readonly CharClass[], at: number, direction: 1 | -1): boolean {
    for (let step = 1; step <= NEAR; step++) {
        const type = types[at + direction * step];
        if (type === undefined || type === "space") return false;
        if (familyOf(type) !== null) return true;
    }
    return false;
}
const isThaiFollowing = (code: number) => code === 0xe30 || code === 0xe32 || code === 0xe33;

/** An Arabic character other than a letter, in Arabic: digits and its punctuation for; vowel signs a little; the rest little. */
function arabic(code: number): number {
    if (code >= 0x660 && code <= 0x669) return 1;
    if (code === 0x60c || code === 0x61b || code === 0x61f || code === 0x640) return 1;
    if (code >= 0x64b && code <= 0x652) return 0.3;
    if (code >= 0xfb50) return 0;
    return 0.5;
}
