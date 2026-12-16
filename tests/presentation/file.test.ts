import { describe, expect, it } from "vitest";
import { NOTICE_FOR, SHOWN_READINGS } from "$presentation";
import { bytesOf } from "../support/cases";
import { ChromeDecoder } from "../support/chrome";
import { fileOf, settle } from "../support/fakes";
import { LIMIT, tool } from "../support/tool";

const decoder = new ChromeDecoder();
const LIST = "이름,나이,주소\n김철수,34,서울특별시 종로구\n이영희,28,부산광역시 해운대구\n";
const EUC_KR = bytesOf(decoder, LIST, "euc-kr")!;
const UTF8_BOM = Uint8Array.of(0xef, 0xbb, 0xbf);

/** `bytes` as UTF-8 text, without and with a byte order mark. */
const utf8 = (text: string) => new TextEncoder().encode(text);
const withBom = (bytes: Uint8Array) => Uint8Array.of(...UTF8_BOM, ...bytes);

describe("a file opened", () => {
    it("finds the charset, reads the file whole in it, and saves it as UTF-8 — a table with a byte order mark", async () => {
        const setup = tool();
        setup.model.file.choose(fileOf("목록.csv", EUC_KR));
        expect(setup.model.file.view.phase).toBe("reading");
        await settle();
        const view = setup.model.file.view;
        expect(view).toMatchObject({
            phase: "done",
            verdict: "sure",
            chosen: "euc-kr",
            whole: "done",
            lost: 0,
            unicode: false,
            bom: "auto",
            bomChoices: ["auto", "on", "off"],
            bomOn: true,
            savedName: "목록-utf8.csv",
            canSave: true,
        });
        expect(view.preview?.text).toBe(LIST);
        expect(view.readings[0]).toMatchObject({ charset: "euc-kr", chosen: true });
        expect(setup.events).toContainEqual({ type: "file", result: "sure", charset: "euc-kr", size: "under_100kb" });
        setup.model.file.save();
        expect(setup.files.saved).toEqual([{ content: withBom(utf8(LIST)), name: "목록-utf8.csv" }]);
        expect(setup.model.file.view.saved).toBe(true);
        expect(setup.events).toContainEqual({ type: "download", charset: "euc-kr", bom: "true" });
        setup.timers.pass(NOTICE_FOR);
        expect(setup.model.file.view.saved).toBe(false);
    });

    it("lets the notice of a file saved go with it, for the next file or none", async () => {
        const setup = tool();
        setup.model.file.choose(fileOf("목록.csv", EUC_KR));
        await settle();
        setup.model.file.save();
        expect(setup.model.file.view.saved).toBe(true);
        setup.model.file.choose(fileOf("memo.txt", EUC_KR));
        expect(setup.model.file.view.saved).toBe(false);
        await settle();
        setup.model.file.save();
        setup.files.allows = false;
        setup.model.file.save();
        expect(setup.model.file.view.saveFailed).toBe(true);
        setup.model.file.clear();
        expect(setup.model.file.view).toMatchObject({ saved: false, saveFailed: false });
    });

    it("saves other files without a byte order mark by default — or as the setting says", async () => {
        const setup = tool();
        setup.model.file.choose(fileOf("memo.txt", EUC_KR));
        await settle();
        expect(setup.model.file.view.bomOn).toBe(false);
        setup.model.file.save();
        expect(setup.files.saved.at(-1)?.content).toEqual(utf8(LIST));
        setup.model.file.setBom("on");
        expect(setup.model.file.view.bomOn).toBe(true);
        expect(setup.store.saved).toMatchObject({ bom: "on" });
        expect(setup.events).toContainEqual({ type: "setting", setting: "bom", value: "on" });
        setup.model.file.save();
        expect(setup.files.saved.at(-1)?.content).toEqual(withBom(utf8(LIST)));
    });

    it("takes a file UTF-8 already, to put its byte order mark in or take it out", async () => {
        const setup = tool({ kept: { bom: "off" } });
        setup.model.file.choose(fileOf("list.csv", withBom(utf8(LIST))));
        await settle();
        expect(setup.model.file.view).toMatchObject({ verdict: "bom", chosen: "utf-8", marked: true, unicode: true });
        setup.model.file.save();
        expect(setup.files.saved.at(-1)?.content).toEqual(utf8(LIST));
    });

    it("reads the file in another charset chosen", async () => {
        const setup = tool();
        setup.model.file.choose(fileOf("memo.txt", EUC_KR));
        await settle();
        const other = setup.model.file.view.readings[1]!.charset;
        setup.model.file.chooseCharset(other);
        expect(setup.model.file.view).toMatchObject({ chosen: other, whole: "reading", canSave: false });
        await settle();
        expect(setup.model.file.view).toMatchObject({ chosen: other, whole: "done", canSave: true });
        expect(setup.events).toContainEqual({ type: "charset", charset: other });
        setup.model.file.chooseCharset("iso-2022-jp");
        expect(setup.model.file.view.chosen).toBe(other);
    });

    it("folds the readings beyond a few away, the one chosen kept in sight", async () => {
        const setup = tool({ kept: { language: "any" } });
        setup.model.file.choose(fileOf("memo.txt", EUC_KR));
        await settle();
        const view = setup.model.file.view;
        expect(view.readings).toHaveLength(SHOWN_READINGS);
        expect(view.more).toBeGreaterThan(0);
        setup.model.file.expand(true);
        const all = setup.model.file.view.readings;
        expect(all).toHaveLength(SHOWN_READINGS + view.more);
        setup.model.file.chooseCharset(all.at(-1)!.charset);
        setup.model.file.expand(false);
        expect(setup.model.file.view.readings).toHaveLength(SHOWN_READINGS + 1);
        expect(setup.model.file.view.readings.at(-1)?.chosen).toBe(true);
    });

    it("refuses a file larger than the limit before reading it", async () => {
        const setup = tool();
        setup.model.file.choose({ name: "big.csv", size: LIMIT + 1, bytes: null });
        await settle();
        expect(setup.model.file.view).toMatchObject({ failure: "too-large", file: null, phase: "empty" });
        expect(setup.files.reads).toBe(0);
        expect(setup.events).toContainEqual({ type: "file", result: "too_large", charset: "none", size: "over_10mb" });
    });

    it("says when the browser could not read the file", async () => {
        const setup = tool();
        setup.model.file.choose({ name: "gone.txt", size: 10, bytes: null });
        await settle();
        expect(setup.model.file.view).toMatchObject({ failure: "unreadable", file: null });
    });

    it("does not take what is not text, and says so of an empty file", async () => {
        const setup = tool();
        setup.model.file.choose(fileOf("photo.png", Uint8Array.of(0x89, 0x50, 0x4e, 0x47, 0, 0, 0, 0x0d)));
        await settle();
        expect(setup.model.file.view).toMatchObject({ verdict: "binary", chosen: null, canSave: false, readings: [] });
        setup.model.file.choose(fileOf("empty.txt", new Uint8Array(0)));
        await settle();
        expect(setup.model.file.view).toMatchObject({ verdict: "empty", canSave: false });
    });

    it("finds the charset again when the language changes", async () => {
        const setup = tool({ locale: "en" });
        setup.model.file.choose(fileOf("memo.txt", EUC_KR));
        await settle();
        setup.model.fix.setLanguage("ko");
        await settle();
        expect(setup.runner.of("detect").map((job) => job.kind === "detect" && job.language)).toEqual(["en", "ko"]);
        expect(setup.model.file.view.chosen).toBe("euc-kr");
        expect(setup.events.filter((event) => event.type === "file")).toHaveLength(1);
    });

    it("lets a file taken go for the next, and for none", async () => {
        const setup = tool();
        setup.model.file.choose(fileOf("first.txt", EUC_KR));
        setup.model.file.choose(fileOf("second.txt", withBom(utf8("두 번째"))));
        await settle();
        expect(setup.model.file.view).toMatchObject({ file: { name: "second.txt" }, chosen: "utf-8" });
        expect(setup.model.file.view.preview?.text).toBe("두 번째");
        setup.model.file.clear();
        expect(setup.model.file.view).toMatchObject({ file: null, phase: "empty", readings: [], preview: null });
    });

    it("never sends a file's name or what is in it", async () => {
        const setup = tool();
        setup.model.file.choose(fileOf("비밀.csv", EUC_KR));
        await settle();
        setup.model.file.save();
        const sent = JSON.stringify(setup.events);
        expect(sent).not.toContain("비밀");
        expect(sent).not.toContain("김철수");
    });
});
