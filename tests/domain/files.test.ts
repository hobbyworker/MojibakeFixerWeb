import { describe, expect, it } from "vitest";
import {
    convertedName,
    Detector,
    savedText,
    Scorer,
    Tables,
    Toolbox,
    wantsBom,
    type CharsetId,
    type LanguageChoice,
} from "$domain";
import { ChromeDecoder } from "../support/chrome";
import { bytesOf } from "../support/cases";

const decoder = new ChromeDecoder();
const detector = new Detector(decoder, new Scorer(new Tables(decoder)));

const LINES: Readonly<Record<string, string>> = {
    ko: "이름,나이,주소\n김철수,34,서울특별시 종로구\n이영희,28,부산광역시 해운대구\n",
    ja: "名前,ふりがな,住所\n山田太郎,やまだたろう,東京都千代田区\n佐藤花子,さとうはなこ,大阪府大阪市\n",
    "zh-hans": "姓名,年龄,地址\n张伟,34,北京市朝阳区\n王芳,28,上海市浦东新区\n",
    "zh-hant": "姓名,年齡,地址\n陳大文,34,臺北市中正區\n林小美,28,高雄市前鎮區\n",
    ru: "Имя,Возраст,Адрес\nИван Петров,34,Москва\nМария Иванова,28,Санкт-Петербург\n",
    fr: "Nom,Âge,Adresse\nÉlodie Lefèvre,34,Montréal\nFrançois Dubois,28,Genève\n",
    el: "Όνομα,Ηλικία,Διεύθυνση\nΓιώργος Παπαδόπουλος,34,Αθήνα\n",
};

const detect = (text: string, charset: CharsetId, language: LanguageChoice) =>
    detector.detect(bytesOf(decoder, text, charset)!, language);

describe("a file's charset", () => {
    for (const [sentence, charset, language] of [
        ["ko", "euc-kr", "ko"],
        ["ko", "utf-8", "ko"],
        ["ja", "shift_jis", "ja"],
        ["ja", "euc-jp", "ja"],
        ["zh-hans", "gbk", "zh-hans"],
        ["zh-hant", "big5", "zh-hant"],
        ["ru", "windows-1251", "ru"],
        ["ru", "koi8-r", "ru"],
        ["fr", "windows-1252", "fr"],
        ["el", "windows-1253", "any"],
    ] as const)
        it(`${sentence} in ${charset}`, () => {
            for (const each of new Set([language, "any"] as const)) {
                const detection = detect(LINES[sentence]!, charset, each);
                expect(detection.verdict, each).toBe("sure");
                expect(detection.readings[0]?.charset, each).toBe(charset);
                expect(detection.readings[0]?.sample, each).toBe(LINES[sentence]);
            }
        });

    it("in another script than the language's: the reading counts, the language only a little", () => {
        // EUC-KR read as Windows-874 is Thai letters, as EUC-JP and GBK it is common-looking Han characters — and a file
        // is long: how much more a language's own script counts, held for each of its characters, would outweigh it.
        const files = [
            "이름,값\r\n사과,1\r\n배,2\r\n",
            "상품명,가격,수량\n사과,1000,3\n바나나,2500,1\n우유,1800,2\n",
            LINES["ko"]!,
        ];
        for (const text of files)
            for (const language of ["th", "ja", "zh-hans", "zh-hant", "ru", "en"] as const) {
                const detection = detect(text, "euc-kr", language);
                expect(detection.readings[0]?.charset, `${language} ${text}`).toBe("euc-kr");
                expect(detection.verdict, `${language} ${text}`).toBe("sure");
            }
        const chinese = detect(LINES["zh-hans"]!, "gbk", "ja");
        expect(chinese.readings[0]?.charset).toBe("gbk");
    });

    it("says which charsets read it alike", () => {
        const [first] = detect(LINES["fr"]!, "windows-1252", "fr").readings;
        expect(first?.alike).toContain("iso-8859-15");
    });

    it("by a byte order mark", () => {
        const bytes = savedText("한글", true);
        expect(detector.detect(bytes, "any")).toMatchObject({
            verdict: "bom",
            readings: [{ charset: "utf-8", bom: true, sample: "한글" }],
        });
        const sixteen = Uint8Array.of(0xff, 0xfe, 0x5c, 0xd5);
        expect(detector.detect(sixteen, "any").readings[0]).toMatchObject({ charset: "utf-16le", sample: "한" });
    });

    it("UTF-16 with no byte order mark, by its NULs", () => {
        const little = bytesOf(decoder, "Name,Age\nKim,34\n", "utf-16le")!;
        expect(detector.detect(little, "any")).toMatchObject({ verdict: "sure", readings: [{ charset: "utf-16le" }] });
        const big = bytesOf(decoder, "Name,Age\nKim,34\n", "utf-16be")!;
        expect(detector.detect(big, "any").readings[0]?.charset).toBe("utf-16be");
    });

    it("ASCII, nothing, and what is not text", () => {
        expect(detector.detect(Uint8Array.of(0x61, 0x62, 0x0a), "ko").verdict).toBe("ascii");
        expect(detector.detect(new Uint8Array(0), "ko")).toEqual({ verdict: "empty", readings: [] });
        const png = Uint8Array.of(
            0x89,
            0x50,
            0x4e,
            0x47,
            0x0d,
            0x0a,
            0x1a,
            0x0a,
            0,
            0,
            0,
            0x0d,
            0x49,
            0x48,
            0x44,
            0x52,
            0xff,
            0x10,
        );
        expect(detector.detect(png, "ko").verdict).toBe("binary");
    });

    it("past a start that is ASCII alone: a long table whose first rows are numbers", () => {
        const numbers = "id,count,total\n" + "1024,2048,4096\n".repeat(6000);
        const korean = bytesOf(decoder, LINES["ko"]!, "euc-kr")!;
        const ascii = new TextEncoder().encode(numbers);
        expect(ascii.length).toBeGreaterThan(65_536);
        const file = new Uint8Array(ascii.length + korean.length);
        file.set(ascii);
        file.set(korean, ascii.length);
        const detection = detector.detect(file, "ko");
        expect(detection.verdict).toBe("sure");
        expect(detection.readings[0]!.charset).toBe("euc-kr");
        expect(detection.readings[0]!.sample).toContain("김철수");
        expect(detector.detect(ascii, "ko").verdict).toBe("ascii");
    });

    it("ISO-2022-JP, by its escapes", () => {
        const bytes = Uint8Array.from("\u001b$B$3$s$K$A$O\u001b(B\n", (char) => char.charCodeAt(0));
        expect(detector.detect(bytes, "ja").readings[0]).toMatchObject({
            charset: "iso-2022-jp",
            sample: "こんにちは\n",
        });
    });

    it("reads the whole file in the one chosen, its byte order mark left out", () => {
        expect(detector.read(savedText("한글", true), "utf-8")).toEqual({ text: "한글", lost: 0 });
        expect(detector.read(Uint8Array.of(0xc7, 0xd1, 0xff), "euc-kr")).toEqual({ text: "한�", lost: 1 });
    });
});

describe("saving as UTF-8", () => {
    it("with a byte order mark or not", () => {
        expect([...savedText("é", true)]).toEqual([0xef, 0xbb, 0xbf, 0xc3, 0xa9]);
        expect([...savedText("é", false)]).toEqual([0xc3, 0xa9]);
    });

    it("a mark by default for tables", () => {
        expect(wantsBom("list.CSV")).toBe(true);
        expect(wantsBom("data.tsv")).toBe(true);
        expect(wantsBom("subtitles.srt")).toBe(false);
    });

    it("names the file it saves", () => {
        expect(convertedName("목록.csv")).toBe("목록-utf8.csv");
        expect(convertedName("README")).toBe("README-utf8");
        expect(convertedName(".hidden")).toBe(".hidden-utf8");
    });
});

describe("the toolbox", () => {
    it("does each job", () => {
        const toolbox = new Toolbox(decoder);
        const fix = toolbox.perform({ kind: "fix", text: "ÇÑ±Û", language: "ko" });
        expect(fix.kind === "fix" && fix.fixing.candidates[0]?.text).toBe("한글");
        expect(
            toolbox.perform({
                kind: "fix-with",
                text: "ÇÑ±Û",
                written: "euc-kr",
                read: "windows-1252",
                language: "ko",
            }),
        ).toMatchObject({
            kind: "fix-with",
            result: { ok: true, value: { text: "한글" } },
        });
        expect(toolbox.perform({ kind: "detect", bytes: Uint8Array.of(0x61), language: "ko" })).toMatchObject({
            kind: "detect",
            detection: { verdict: "ascii" },
        });
        expect(toolbox.perform({ kind: "read", bytes: Uint8Array.of(0xc7, 0xd1), charset: "euc-kr" })).toEqual({
            kind: "read",
            text: "한",
            lost: 0,
        });
    });
});
