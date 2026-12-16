import { describe, expect, it } from "vitest";
import { Scorer, Tables, type LanguageChoice } from "$domain";
import { ChromeDecoder } from "../support/chrome";

const scorer = new Scorer(new Tables(new ChromeDecoder()));
const better = (text: string, than: string, language: LanguageChoice = "any") =>
    expect(scorer.score(text, language), `${text} over ${than}`).toBeGreaterThan(scorer.score(than, language));

describe("the marks of garbling", () => {
    const marks = (text: string, language: LanguageChoice = "any") => scorer.measure(text, language).marks;
    it("a symbol between two letters of a word, and not at a word's edge", () => {
        expect(marks("f¸r")).toBeGreaterThanOrEqual(1.4);
        expect(marks("wcze¶niej")).toBeGreaterThanOrEqual(1.4);
        expect(marks("m² x² ¿Qué ©Disney 1½kg")).toBe(0);
    });
    it("a capital after a small letter beyond ASCII, scripts meeting in a word", () => {
        expect(marks("rÈunion")).toBeGreaterThanOrEqual(1.4);
        expect(marks("Prиvet")).toBeGreaterThan(0);
        expect(marks("Größe café")).toBe(0);
    });
    it("quotation marks between two letters, and not an apostrophe or a dash", () => {
        expect(marks("M”tet b”rjar")).toBeGreaterThan(0);
        expect(marks("it’s l’été, 1990–2000")).toBe(0);
    });
    it("letters the language chosen does not write are counted apart", () => {
        expect(scorer.measure("Toplantý baþlýyor", "tr").unknown).toBe(3);
        expect(scorer.measure("Toplantı başlıyor", "tr").unknown).toBe(0);
        expect(scorer.measure("Toplantý baþlýyor", "any").unknown).toBe(0);
    });
});

describe("what counts against", () => {
    it("a change of script inside a word", () => better("café", "cafÃ©"));
    it("a capital after a small letter beyond ASCII", () => better("Привет", "пРИВЕТ"));
    it("a Latin word with no ASCII letter", () => better("Größe", "ùìåí"));
    it("a capital beyond ASCII alone after a word that ends in a small letter", () =>
        better("perché è lungo", "perché Ú lungo", "it"));
    it("a character beyond ASCII every other character, the third time on", () => better("ÑaXbYcZd", "ÑaÑbÑcÑd"));
    it("a Thai mark with nothing to sit on", () => better("สวัสดี", "ัสวสดี"));
    it("a Hebrew final letter inside a word", () => better("שלום", "םלוש"));
    it("a Greek final sigma inside a word", () => better("κόσμος", "κόςμοσ"));
    it("a Russian word starting with ы", () => better("это", "ыто"));
    it("three Russian vowels in a row", () => better("номер", "ноуаеп"));
    it("Hangul syllables with the same initial consonant", () => better("한국어", "첫챙책"));
    it("a space between Chinese characters", () => better("你好世界", "你好 世界", "zh-hans"));
    it("control characters, private use and lost characters", () => {
        better("abc", "ab\u0001");
        better("abc", "ab");
        better("abc", "ab�");
    });
    it("rarer Han characters, by the standards' rows", () => {
        better("你们", "鐱縞", "zh-hans");
        better("日本", "鐱縞", "ja");
    });
    it("rarer Hangul syllables, by how often Korean writing has them", () => {
        // 의 is the 4th most frequent syllable of the treebanks, 영 the 136th; 챕 is never met.
        better("의", "영", "ko");
        better("영", "챕", "ko");
        expect(scorer.score("챕", "ko")).toBeCloseTo(0.6, 5);
        // Common writing keeps its score: the syllables of talk come late in written prose, but not by much.
        expect(scorer.score("안녕하세요", "ko")).toBeGreaterThan(0.98);
        expect(scorer.score("오늘 회의는 세 시에 시작합니다.", "ko")).toBeGreaterThan(0.98);
    });

    it("rarer Han characters, by how often Japanese and Chinese writing have them", () => {
        // 会 is among the 500 most frequent of the Japanese treebank, 誤 the 1,151st, 辿 the 1,828th; 硯 is met once.
        better("会", "誤", "ja");
        better("誤", "辿", "ja");
        better("辿", "硯", "ja");
        expect(scorer.score("会", "ja")).toBe(1);
        expect(scorer.score("硯", "ja")).toBeCloseTo(0.3, 5);
        better("前", "茅", "zh-hans");
        better("外", "矇", "zh-hant");
        // Writing keeps its score; the same bytes read in another charset do not.
        expect(scorer.score("明日の会議は三時から始まります。", "ja")).toBeGreaterThan(0.95);
        better("안녕하세요", "照括馬室推", "any");
        better("Привет", "厥外奄", "any");
    });

    it("Latin letters in a text of another script, as letters of a script aside", () => {
        // caf辿 has three Latin letters and one kanji: in Japanese it reads no better than café does.
        better("café", "caf辿", "ja");
        better("café", "caf茅", "zh-hans");
        expect(scorer.score("東京", "ja")).toBeGreaterThan(scorer.score("Tokyo東京", "ja"));
    });

    it("Thai vowels written after a consonant, only after one", () => {
        better("กา", "ะา", "th");
        better("น้ำ", "ำน", "th");
    });

    it("punctuation inside a word, with other symbols beside it", () => {
        // UTF-8 read as Windows-1252 and then as Windows-1251 leaves • and … between letters, with € next to them.
        expect(scorer.measure("м•€л…•", "ru").marks).toBeGreaterThan(0);
        expect(scorer.measure("слово • слово", "ru").marks).toBe(0);
    });
});

describe("the language", () => {
    it("counts its own script first, others a little less", () => {
        expect(scorer.score("안녕하세요", "ko") - scorer.score("안녕하세요", "ja")).toBeCloseTo(0.2, 5);
        expect(scorer.score("안녕하세요", "any")).toBe(scorer.score("안녕하세요", "ko"));
    });

    it("counts a Latin language's own letters", () => {
        expect(scorer.score("Zażółć", "pl")).toBeGreaterThan(scorer.score("Zażółć", "fr"));
    });

    it("gives nothing to score nothing", () => {
        expect(scorer.score("", "ko")).toBe(-Infinity);
        expect(scorer.score("  \n", "any")).toBe(-Infinity);
    });
});
