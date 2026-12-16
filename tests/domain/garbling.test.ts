import { describe, expect, it } from "vitest";
import { Garbler, Tables } from "$domain";
import { ChromeDecoder } from "../support/chrome";

const decoder = new ChromeDecoder();
const garbler = new Garbler(decoder, new Tables(decoder));

describe("garbling on purpose", () => {
    it("writes in one charset and reads in another, as Chrome reads", () => {
        expect(garbler.garble({ text: "café", written: "utf-8", read: "windows-1252" })).toBe("cafÃ©");
        expect(garbler.garble({ text: "한글", written: "euc-kr", read: "windows-1252" })).toBe("ÇÑ±Û");
        expect(garbler.garble({ text: "Привет", written: "windows-1251", read: "windows-1252" })).toBe("Ïðèâåò");
        expect(garbler.garble({ text: "你好", written: "utf-8", read: "gbk" })).toBe("浣犲ソ");
    });

    it("writes U+FFFD in UTF-8: two of them are a word of their own in EUC-KR", () => {
        expect(garbler.garble({ text: "��", written: "utf-8", read: "euc-kr" })).toBe("占쏙옙");
    });

    it("gives nothing for a character the charset has no bytes for, or one that writes by escapes", () => {
        expect(garbler.garble({ text: "한글", written: "windows-1252", read: "utf-8" })).toBeNull();
        expect(garbler.garble({ text: "日本", written: "iso-2022-jp", read: "utf-8" })).toBeNull();
    });
});
