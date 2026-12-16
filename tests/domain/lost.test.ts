import { describe, expect, it } from "vitest";
import { lostSigns } from "$domain";
import { ChromeDecoder } from "../support/chrome";

const decoder = new ChromeDecoder();

describe("signs that characters were lost", () => {
    it("two U+FFFD saved in UTF-8 and read in an old charset", () => {
        expect(lostSigns("이름: 占쏙옙", decoder)).toEqual([
            { kind: "replacement-pair", charset: "euc-kr", text: "占쏙옙" },
        ]);
        expect(lostSigns("锟斤拷锟斤拷", decoder)).toContainEqual({
            kind: "replacement-pair",
            charset: "gbk",
            text: "锟斤拷",
        });
        expect(lostSigns("鐃緒申", decoder)).toContainEqual({
            kind: "replacement-pair",
            charset: "euc-jp",
            text: "鐃緒申",
        });
    });

    it("U+FFFD itself", () => {
        expect(lostSigns("a�b��", decoder)).toEqual([{ kind: "replacement", count: 3 }]);
    });

    it("question marks where letters were, not questions", () => {
        expect(lostSigns("??? ???? ??", decoder)).toEqual([{ kind: "question-marks", count: 9 }]);
        expect(lostSigns("Name: ????", decoder)).toEqual([{ kind: "question-marks", count: 4 }]);
        expect(lostSigns("What? Why? How?", decoder)).toEqual([]);
        expect(lostSigns("Really???", decoder)).toEqual([]);
    });
});
