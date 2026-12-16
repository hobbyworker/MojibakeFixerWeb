import { describe, expect, it } from "vitest";
import {
    changedShare,
    Fixer,
    LANGUAGES,
    nearly,
    onlySymbols,
    probeOf,
    Scorer,
    Tables,
    type CharsetId,
    type LanguageChoice,
} from "$domain";
import { ChromeDecoder } from "../support/chrome";
import { CASES, SENTENCES, garble, languageOf, type Sentence } from "../support/cases";

const decoder = new ChromeDecoder();
const tables = new Tables(decoder);
const fixer = new Fixer(decoder, tables, new Scorer(tables));

const garbled = (text: string, written: CharsetId, read: CharsetId) => garble(decoder, text, written, read)!;
const top = (text: string, language: LanguageChoice) => fixer.fix(text, language).candidates[0]?.text;

/** Garblings that lose most of the text: bytes of a two-byte charset read as UTF-8, and Shift_JIS read as EUC-JP. */
const HOPELESS = new Set(["ko euc-kr utf-8", "ja shift_jis utf-8", "zh-hans gbk utf-8", "ja shift_jis euc-jp"]);

describe("the experiment's garblings", () => {
    for (const [sentence, written, read] of CASES) {
        const original = SENTENCES[sentence];
        const name = `${sentence} ${written} ${read}`;
        it(`${sentence}: ${written} read as ${read}`, () => {
            const text = garbled(original, written, read);
            for (const language of new Set([languageOf(sentence), "any"] as const)) {
                const fixing = fixer.fix(text, language);
                if (HOPELESS.has(name)) {
                    expect(fixing.verdict).toBe("lost");
                    continue;
                }
                // What comes back is the sentence, or where bytes were lost on the way, all that the cause gives back.
                const manual = fixer.fixWith(text, written, read, language);
                const expected = text.includes("�") && manual.ok ? manual.value.text : original;
                expect(fixing.candidates[0]?.text, language).toBe(expected);
                expect(fixing.candidates[0]?.causes[0]?.steps, language).toEqual([{ written, read }]);
                if (!text.includes("�")) expect(fixing.verdict, language).toBe("sure");
            }
        });
    }
});

describe("the samples tried on other services", () => {
    const japanese = "文字化けを直す";
    const withControls = garbled(japanese, "utf-8", "windows-1252");

    it("① UTF-8 read as Windows-1252, its invisible characters kept", () => {
        expect(withControls).toContain("\u0081");
        expect(top(withControls, "ja")).toBe(japanese);
        expect(fixer.fix(withControls, "any").verdict).toBe("sure");
    });

    it("② the same with the invisible characters dropped in copying", () => {
        const dropped = withControls.replace(/\u0081/gu, "");
        const fixing = fixer.fix(dropped, "ja");
        expect(fixing.candidates[0]?.text).toBe(japanese);
        expect(fixing.candidates[0]?.causes[0]?.filled).toBe(2);
        expect(top(dropped, "any")).toBe(japanese);
    });

    it("③ Korean UTF-8 read as Windows-1252", () => {
        expect(top("ì•ˆë…•í•˜ì„¸ìš”", "ko")).toBe("안녕하세요");
        expect(top("ì•ˆë…•í•˜ì„¸ìš”", "any")).toBe("안녕하세요");
    });

    it("a byte dropped in the middle of a syllable, put back where the more frequent syllable has it", () => {
        // 의 is EC 9D 98: its 9D, a control character in Windows-1252, is dropped in copying. EC 98 81 (영) would make
        // a syllable too, from the same bytes and a byte after them.
        const dropped = garbled("오늘 회의는", "utf-8", "windows-1252").replace(/\u009d/gu, "");
        expect(dropped).toBe("ì˜¤ëŠ˜ íšŒì˜ëŠ”");
        const fixing = fixer.fix(dropped, "ko");
        expect(fixing.candidates[0]?.text).toBe("오늘 회의는");
        expect(fixing.candidates[0]?.causes[0]?.filled).toBe(1);
        expect(top(dropped, "any")).toBe("오늘 회의는");
    });

    it("a short word with the language's own letters in reach: café in every language, not caf챕 or caf辿", () => {
        // EUC-KR, EUC-JP, GBK and Big5 read as Windows-1252 make caf챕, caf辿, caf茅 and caf矇 of the same bytes: a
        // syllable Korean writing has never been met with, characters Japanese and Chinese writing seldom use — and
        // the Latin letters around them are no more theirs than café's are.
        for (const language of [...LANGUAGES, "any"] as LanguageChoice[])
            expect(top("cafÃ©", language), language).toBe("café");
    });

    it("a short word read in the usual way rather than garbled twice: España, not Espa–a", () => {
        // Windows-1252's – read as Mac OS Roman is ñ: Espa–a garbled twice makes EspaÃ±a too, but a short text gives
        // few characters to tell them apart by, and UTF-8 read as Windows-1252 is far likelier.
        for (const language of ["en", "fr", "de", "es", "any"] as const) {
            expect(top("EspaÃ±a", language), language).toBe("España");
            expect(top("seÃ±or", language), language).toBe("señor");
        }
    });

    it("a short word in another script than the language's: Russian and Korean read back whatever the page", () => {
        // Hanja read from EUC-KR (厥外奄) and kanji from EUC-JP (戚硯) are as often used as random characters are.
        for (const language of ["en", "ko", "ja", "any"] as const)
            expect(top("Ïðèâåò", language), language).toBe("Привет");
        for (const language of ["en", "ko", "any"] as const) expect(top("ÀÌ¸§", language), language).toBe("이름");
        for (const language of ["en", "ko", "ru", "any"] as const)
            expect(top("ì•ˆë…•", language), language).toBe("안녕");
    });

    it("④ Korean EUC-KR read as Windows-1252, two characters", () => {
        expect(top("ÇÑ±Û", "ko")).toBe("한글");
    });

    it("⑤ Japanese UTF-8 read as Shift_JIS, some bytes lost: the rest comes back", () => {
        const fixing = fixer.fix("譁�ｭ怜喧縺代ｒ逶ｴ縺�", "ja");
        const first = fixing.candidates[0]!;
        expect(first.causes[0]?.steps).toEqual([{ written: "utf-8", read: "shift_jis" }]);
        expect(first.text).toContain("化けを直");
        expect(first.lost).toBeGreaterThan(0);
    });

    it("⑥ Russian UTF-8 read as Windows-1252", () => {
        const text = garbled("Привет, мир", "utf-8", "windows-1252");
        expect(top(text, "ru")).toBe("Привет, мир");
        expect(top(text, "ko")).toBe("Привет, мир");
    });

    it("⑦ garbled twice", () => {
        const fixing = fixer.fix("Ã¬â€¢Ë†Ã«â€¦â€¢", "ko");
        expect(fixing.candidates[0]?.text).toBe("안녕");
        expect(fixing.candidates[0]?.causes[0]?.steps).toHaveLength(2);
    });

    it("⑧ 占쏙옙 — lost before it came, and said so", () => {
        const fixing = fixer.fix("占쏙옙", "ko");
        expect(fixing.verdict).toBe("lost");
        expect(fixing.signs).toContainEqual({ kind: "replacement-pair", charset: "euc-kr", text: "占쏙옙" });
        // What is left of it is as good as it gets: no candidate reads better.
        expect(fixer.fix("占쏙옙占쏙옙 테스트", "ko")).toMatchObject({ verdict: "lost", improves: false });
    });

    it("⑨ ⑩ texts that are not garbled", () => {
        for (const [text, language] of [
            ["こんにちは、普通の文章です。", "ja"],
            ["Hello, this is normal text.", "en"],
        ] as const) {
            expect(fixer.fix(text, language).verdict, text).toBe("intact");
            expect(fixer.fix(text, "any").verdict, text).toBe("intact");
        }
    });
});

describe("garbled more than once", () => {
    const UTF8_1252 = { written: "utf-8", read: "windows-1252" };

    // Garbled text saved again in UTF-8 and read as Windows-1252 again: with one garbling undone it often reads no
    // better than with both (Latin, Cyrillic, Japanese), and still has to be undone once more.
    for (const sentence of Object.keys(SENTENCES) as Sentence[]) {
        it(`${sentence}: UTF-8 read as Windows-1252 two and three times`, () => {
            const original = SENTENCES[sentence];
            let text: string = original;
            for (let layers = 1; layers <= 3; layers++) {
                text = garbled(text, "utf-8", "windows-1252");
                if (layers === 1) continue;
                for (const language of new Set([languageOf(sentence), "any"] as const)) {
                    const fixing = fixer.fix(text, language);
                    expect(fixing.candidates[0]?.text, `${layers} ${language}`).toBe(original);
                    expect(fixing.candidates[0]?.causes[0]?.steps, `${layers} ${language}`).toEqual(
                        Array.from({ length: layers }, () => UTF8_1252),
                    );
                }
            }
        });
    }

    it("a long text, which the search reads a part of", () => {
        const original = "안녕하세요. 한글이 깨져 보입니다. 오늘은 날씨가 맑고 바람이 시원합니다. ".repeat(150);
        const text = garbled(garbled(original, "utf-8", "windows-1252"), "utf-8", "windows-1252");
        const fixing = fixer.fix(text, "ko");
        expect(fixing.candidates[0]?.text).toBe(original);
        expect(fixing.candidates[0]?.causes[0]).toMatchObject({ steps: [UTF8_1252, UTF8_1252], filled: 0 });
        // A reading that lost most of its characters is no rival to one that lost none.
        const french = "Le café est déjà fermé à midi, mais la crème brûlée reste à la carte. ".repeat(60);
        const twice = garbled(garbled(french, "utf-8", "windows-1252"), "utf-8", "windows-1252");
        const fixing2 = fixer.fix(twice, "en");
        expect(fixing2.candidates[0]?.text).toBe(french);
        expect(fixing2.verdict).toBe("sure");
    });

    it("never as written in ISO-2022-JP when the bytes have the eighth bit", () => {
        const text = garbled(
            garbled(garbled("Le café est prêt.", "utf-8", "windows-1252"), "utf-8", "windows-1252"),
            "utf-8",
            "windows-1252",
        );
        const fixing = fixer.fix(text, "en");
        expect(fixing.candidates[0]?.text).toBe("Le café est prêt.");
        expect(fixing.verdict).toBe("sure");
        for (const candidate of fixing.candidates)
            for (const cause of candidate.causes) expect(cause.steps.at(-1)?.written).not.toBe("iso-2022-jp");
    });
});

describe("a word or two garbled in a long text", () => {
    // How usual a cause is counts over the part of the text it changes; a candidate that reads only a little better is
    // a way back when it is UTF-8 read whole, or takes away marks of garbling.
    const cases: readonly (readonly [string, CharsetId, CharsetId, LanguageChoice])[] = [
        ["The meeting starts at three — please read the notes first.", "utf-8", "windows-1252", "en"],
        ["De vergadering begint om drie uur; lees de stukken vooraf, ’t is veel.", "utf-8", "windows-1252", "nl"],
        ["Die Besprechung beginnt um drei; bitte lest vorher die Unterlagen für Dienstag.", "utf-8", "macintosh", "de"],
        ["La réunion commence à trois heures ; lisez le dossier avant.", "windows-1252", "macintosh", "fr"],
        [
            "Die Besprechung beginnt um drei; bitte lest vorher die Unterlagen für Dienstag.",
            "windows-1252",
            "macintosh",
            "de",
        ],
        [
            "Spotkanie zaczyna się o trzeciej, proszę wcześniej przeczytać materiały.",
            "iso-8859-2",
            "windows-1250",
            "pl",
        ],
        [
            "Spotkanie zaczyna się o trzeciej, proszę wcześniej przeczytać materiały.",
            "windows-1250",
            "windows-1252",
            "pl",
        ],
        ["Toplantı saat üçte başlıyor; lütfen belgeleri önceden okuyun.", "windows-1254", "windows-1252", "tr"],
        ["La riunione inizia alle tre: leggete prima il documento, perché è lungo.", "utf-8", "iso-8859-15", "it"],
    ];
    for (const [original, written, read, language] of cases)
        it(`${language}: ${written} read as ${read}`, () => {
            const text = garbled(original, written, read);
            const fixing = fixer.fix(text, language);
            expect(fixing.improves).toBe(true);
            expect(fixing.candidates[0]?.text).toBe(original);
            expect(fixing.candidates[0]?.causes[0]?.steps).toEqual([{ written, read }]);
        });

    it("with any language, when it was written in UTF-8 or shows marks of garbling", () => {
        for (const [original, written, read] of cases.slice(0, 5)) {
            const fixing = fixer.fix(garbled(original, written, read), "any");
            expect(fixing.improves, original).toBe(true);
            expect(fixing.candidates.map((each) => each.text).slice(0, 5), original).toContain(original);
        }
    });

    it("garbled two and three times, one word of it", () => {
        for (const original of [
            "The meeting starts at three — please read the notes first.",
            "La réunion commence à trois heures ; lisez le dossier avant.",
            "La reunión empieza a las tres; lea el informe antes, por favor.",
        ]) {
            let text = original;
            for (let layers = 1; layers <= 3; layers++) {
                text = garbled(text, "utf-8", "windows-1252");
                if (layers === 1) continue;
                for (const language of ["en", "fr", "es", "any"] as const) {
                    const fixing = fixer.fix(text, language);
                    expect(fixing.candidates[0]?.text, `${layers} ${language} ${original}`).toBe(original);
                    expect(fixing.candidates[0]?.causes[0]?.steps.length, `${layers} ${language}`).toBe(layers);
                }
            }
        }
    });

    it("the part a candidate changes, word for word", () => {
        expect(changedShare("a bb ccc", "a bb ccc")).toBeCloseTo(1 / 6);
        expect(changedShare("a bb cxc", "a bb ccc")).toBeCloseTo(3 / 6);
        expect(changedShare("aa bb", "aa x bb")).toBeCloseTo(1 / 5);
    });

    it("a symbol here and there, none between letters, is all a candidate changes", () => {
        expect(onlySymbols("25 m² and 3 m³", "25 mē and 3 mģ")).toBe(true);
        expect(onlySymbols("© 2024, 25°C", "İ 2024, 25ºC")).toBe(true);
        expect(onlySymbols("wcze¶niej", "wcześniej")).toBe(false);
        expect(onlySymbols("rÈunion", "réunion")).toBe(false);
        expect(onlySymbols("three â€” please", "three — please")).toBe(false);
    });
});

describe("a rival a letter apart", () => {
    it("is the same text read otherwise in a long text, and another word in a short one", () => {
        expect(nearly("café", "caf챕")).toBe(false);
        expect(nearly("오늘 회의는", "오늘 회영는")).toBe(false);
        const long = "Le café de la gare ouvre à six heures.";
        expect(nearly(long, long.replace("é", "è"))).toBe(true);
        expect(nearly(long, long.replace("é", "è").replace("à", "á").replace("six", "sax"))).toBe(false);
    });

    it("keeps a short text from being sure when another word is close behind", () => {
        // In English, Straße comes first and Straþe (read as ISO-8859-1's Icelandic letters) close behind: a letter
        // apart, the two are different words.
        const fixing = fixer.fix("StraÃŸe", "en");
        expect(fixing.candidates.slice(0, 2).map((each) => each.text)).toEqual(["Straße", "Straþe"]);
        expect(fixing.verdict).not.toBe("sure");
    });
});

describe("the part the search reads", () => {
    it("ends after a line break or a space that follows ASCII, near the 4,000th character", () => {
        expect(probeOf("short")).toBe("short");
        const line = "x".repeat(3000) + "\n" + "y".repeat(2000);
        expect(probeOf(line)).toBe("x".repeat(3000) + "\n");
        // A space after a garbled character may stand for its no-break space: the cut goes after the next one.
        const spaced = "a".repeat(3990) + "Ã  b" + "c".repeat(2000);
        expect(probeOf(spaced)).toBe("a".repeat(3990) + "Ã  ");
        expect([...probeOf("é".repeat(5000))]).toHaveLength(4000);
    });
});

describe("what is put back", () => {
    it("a no-break space that came back as a space", () => {
        expect(top("dÃ©jÃ  vu", "fr")).toBe("déjà vu");
    });

    it("ISO-2022-JP's escape characters", () => {
        const fixing = fixer.fix("$B$3$s$K$A$O(B", "ja");
        expect(fixing.candidates[0]?.text).toBe("こんにちは");
        expect(fixing.candidates[0]?.causes[0]?.escapes).toBe(true);
    });

    it("a combining mark that only a wrong reading leaves is not a letter's", () => {
        // UTF-8's CC A9 is U+0329: "cafÃ©" written in Mac OS Roman and read as UTF-8 is "caf" and a mark.
        for (const language of ["en", "fr", "any"] as const) {
            const fixing = fixer.fix(garbled("café", "utf-8", "windows-1252"), language);
            expect(fixing.candidates[0]?.text, language).toBe("café");
            expect(fixing.verdict, language).toBe("sure");
        }
    });

    it("Vietnamese tone marks that Windows-1258 writes apart", () => {
        // Windows-1258 has no "ế": the bytes are ê and the acute that follows it.
        const text = "Tiê\u0301ng Viê\u0323t có nhiê\u0300u dâ\u0301u.";
        const fixing = fixer.fix(garbled(text, "windows-1258", "windows-1252"), "vi");
        expect(fixing.candidates[0]?.text.normalize("NFC")).toBe(text.normalize("NFC"));
        expect(fixing.candidates[0]?.causes[0]?.steps).toEqual([{ written: "windows-1258", read: "windows-1252" }]);
    });

    it("decomposed Hangul and Latin letters", () => {
        for (const text of ["한글 파일.txt", "Café"]) {
            const fixing = fixer.fix(text.normalize("NFD"), "any");
            expect(fixing.candidates[0]?.text).toBe(text);
            expect(fixing.candidates[0]?.causes[0]).toMatchObject({ steps: [], composed: true });
        }
    });

    it("the byte sequence that reads, of a character's several", () => {
        // UTF-8's ED (Hangul from 퀀 on), read as Shift_JIS, starts NEC's selection of IBM's extension — characters
        // Shift_JIS also has from FA on, the sequence its reverse table gives first, which UTF-8 does not read.
        const read = garbled("한글 파일", "utf-8", "shift_jis");
        expect(tables.encode(read, "shift_jis").choices).toHaveLength(2);
        expect(top(read, "ko")).toBe("한글 파일");
        expect(top(read, "any")).toBe("한글 파일");
    });
});

describe("texts that are fine", () => {
    it("symbols that read as letters in another charset", () => {
        for (const [text, language] of [
            ["© 2024 Hobby Corp. All rights reserved.", "en"],
            ["The area is 25 m² and the volume 3 m³; x² + y² = r².", "en"],
            ["Temperature: 25°C ± 0.5°C, humidity ½ of the usual.", "en"],
            ["Brand™ products® © Company, Inc.", "en"],
            ["5‰ of €12.50 is 6¢.", "en"],
        ] as const)
            for (const each of [language, "any", "ko", "fr", "de"] as const)
                expect(fixer.fix(text, each).verdict, `${each} ${text}`).toBe("intact");
    });

    it("accented letters on a page in a language with another script", () => {
        expect(fixer.fix("perché è lungo così", "ko").verdict).toBe("intact");
        expect(fixer.fix("Größe: 5 µm² — siehe § 3 Abs. 2.", "ko").verdict).toBe("intact");
    });

    it("a language chosen that writes other letters than the text's", () => {
        expect(fixer.fix("Spotkanie zaczyna się jutro o piętnastej; wysłałem już slajdy.", "fr").verdict).toBe(
            "intact",
        );
        expect(fixer.fix("Mötet börjar klockan tre, så läs igenom underlagen före mötet.", "fr").verdict).toBe(
            "intact",
        );
    });

    for (const [text, language] of [
        ["안녕하세요. 오늘은 날씨가 좋네요.", "ko"],
        ["Le café est fermé.", "fr"],
        ["Привет, как дела?", "ru"],
        ["你好，世界。", "zh-hans"],
        ["สวัสดีครับ", "th"],
        ["مرحبا بالعالم", "ar"],
    ] as const)
        it(text, () => {
            expect(fixer.fix(text, language).verdict).toBe("intact");
            expect(fixer.fix(text, "any").verdict).toBe("intact");
        });

    it("nothing", () => {
        expect(fixer.fix("  \n", "ko")).toEqual({ verdict: "empty", candidates: [], signs: [], improves: false });
    });
});

describe("a pair chosen by hand", () => {
    it("reads the text back by it", () => {
        const result = fixer.fixWith("ÇÑ±Û", "euc-kr", "windows-1252", "ko");
        expect(result).toMatchObject({ ok: true, value: { text: "한글", lost: 0 } });
    });

    it("says when the two are the same", () => {
        expect(fixer.fixWith("abc", "utf-8", "utf-8", "ko")).toEqual({ ok: false, error: { kind: "same" } });
    });

    it("says when the text has characters the charset it was read in does not have", () => {
        expect(fixer.fixWith("한글", "utf-8", "windows-1252", "ko")).toEqual({
            ok: false,
            error: { kind: "foreign", count: 2 },
        });
    });
});
