import { describe, expect, it } from "vitest";
import { DEFAULT_PREFERENCES } from "$domain";
import { BOX_HOLDS_UP_TO, NOTICE_FOR, PAUSE_FOR, SETTLE_FOR, SHOWN_CANDIDATES } from "$presentation";
import { garble } from "../support/cases";
import { ChromeDecoder } from "../support/chrome";
import { settle } from "../support/fakes";
import { tool } from "../support/tool";

const decoder = new ChromeDecoder();
const HELLO = garble(decoder, "안녕하세요", "utf-8", "windows-1252")!;

/** Types `text` and lets the search run. */
async function typed(setup: ReturnType<typeof tool>, text: string) {
    setup.model.fix.setText(text);
    setup.timers.pass(PAUSE_FOR);
    await settle();
}

describe("the fixing tab", () => {
    it("is empty with no text, and with spaces alone", async () => {
        const setup = tool();
        expect(setup.model.fix.view.phase).toBe("empty");
        await typed(setup, "   ");
        expect(setup.model.fix.view.phase).toBe("empty");
        expect(setup.runner.of("fix")).toHaveLength(0);
    });

    it("searches once typing pauses, in the page's language, and calls a clear first the likeliest", async () => {
        const setup = tool({ locale: "ko" });
        const fix = setup.model.fix;
        for (let end = 1; end <= HELLO.length; end++) fix.setText(HELLO.slice(0, end));
        expect(fix.view.phase).toBe("working");
        setup.timers.pass(PAUSE_FOR);
        await settle();
        expect(setup.runner.of("fix")).toEqual([{ kind: "fix", text: HELLO, language: "ko" }]);
        const view = fix.view;
        expect(view.phase).toBe("done");
        expect(view.verdict).toBe("sure");
        expect(view.likeliest).toBe(true);
        expect(view.candidates[0]).toMatchObject({
            rank: 1,
            text: "안녕하세요",
            cut: false,
            lost: 0,
            current: true,
            copied: false,
            cause: { steps: [{ written: "utf-8", read: "windows-1252" }] },
        });
    });

    it("keeps the candidates of a moment ago while the next search runs, and they cannot be copied", async () => {
        const setup = tool();
        await typed(setup, HELLO);
        setup.model.fix.setText(`${HELLO} `);
        expect(setup.model.fix.view.stale).toBe(true);
        expect(setup.model.fix.view.candidates[0]?.current).toBe(false);
        setup.model.fix.copy(1);
        await settle();
        expect(setup.clipboard.texts).toEqual([]);
        setup.timers.pass(PAUSE_FOR);
        await settle();
        expect(setup.model.fix.view.stale).toBe(false);
    });

    it("shows that the search is under way, and a result of a moment ago while the next one runs", async () => {
        const setup = tool();
        const fix = setup.model.fix;
        expect(fix.view.results).toBe("none");
        fix.setText(HELLO);
        expect(fix.view.results).toBe("working");
        setup.timers.pass(PAUSE_FOR);
        await settle();
        expect(fix.view.results).toBe("result");
        fix.setText(`${HELLO} `);
        expect(fix.view).toMatchObject({ phase: "working", stale: true, results: "result" });
        setup.runner.failing = true;
        setup.timers.pass(PAUSE_FOR);
        await settle();
        expect(fix.view.results).toBe("failed");
    });

    it("says no way back was found when a search found the text garbled but nothing to show", async () => {
        const setup = tool();
        await typed(setup, HELLO);
        expect(setup.model.fix.view.nothingFound).toBe(false);
        setup.runner.alter = (output) =>
            output.kind === "fix" ? { ...output, fixing: { ...output.fixing, candidates: [] } } : output;
        await typed(setup, `${HELLO} `);
        expect(setup.model.fix.view).toMatchObject({ verdict: "sure", candidates: [], nothingFound: true });
        await typed(setup, "Hello");
        expect(setup.model.fix.view.nothingFound).toBe(false);
    });

    it("keeps candidates out of sight for a text that looks fine, until asked", async () => {
        const setup = tool({ locale: "en" });
        await typed(setup, "It’s a “quoted” word — fine.");
        const view = setup.model.fix.view;
        expect(view.verdict).toBe("intact");
        expect(view.candidates).toEqual([]);
        expect(view.withheld).toBeGreaterThan(0);
        setup.model.fix.reveal();
        expect(setup.model.fix.view.candidates.length).toBeGreaterThan(0);
        expect(setup.model.fix.view.likeliest).toBe(false);
        expect(setup.model.fix.view.withheld).toBe(0);
    });

    it("shows a few candidates and folds the rest away", async () => {
        const setup = tool({ kept: { language: "any" } });
        await typed(setup, "Ã©tÃ©");
        const view = setup.model.fix.view;
        const total = view.candidates.length + view.more;
        expect(total).toBeGreaterThan(SHOWN_CANDIDATES);
        expect(view.candidates).toHaveLength(SHOWN_CANDIDATES);
        setup.model.fix.expand(true);
        expect(setup.model.fix.view.candidates).toHaveLength(total);
        expect(setup.model.fix.view.more).toBe(0);
        expect(setup.model.fix.view.candidates.map((each) => each.rank)).toEqual(
            Array.from({ length: total }, (_, at) => at + 1),
        );
        setup.model.fix.setText("Ã©tÃ© ");
        expect(setup.model.fix.view.expanded).toBe(false);
    });

    it("tells why a text cannot come back, and keeps out of sight candidates that read no better", async () => {
        const setup = tool();
        await typed(setup, "占쏙옙占쏙옙 확인");
        const view = setup.model.fix.view;
        expect(view.signs).toContainEqual({ kind: "replacement-pair", charset: "euc-kr", text: "占쏙옙" });
        expect(view.verdict).toBe("lost");
        expect(view.candidates).toEqual([]);
        expect(view.withheld).toBeGreaterThan(0);
        setup.model.fix.reveal();
        expect(setup.model.fix.view.candidates.length).toBeGreaterThan(0);
    });

    it("shows what comes back of a text that lost some characters", async () => {
        const setup = tool();
        // UTF-8 read as EUC-KR: some of it is lost, the rest comes back.
        await typed(setup, garble(decoder, "한글이 깨져 보입니다", "utf-8", "euc-kr")!);
        const view = setup.model.fix.view;
        expect(view.verdict).toBe("lost");
        expect(view.withheld).toBe(0);
        expect(view.candidates[0]?.lost).toBeGreaterThan(0);
    });

    it("takes the text to be in the page's language — the one it shows next too — or in the one chosen", async () => {
        const setup = tool({ locale: "es-419" });
        await typed(setup, HELLO);
        expect(setup.runner.of("fix").at(-1)).toMatchObject({ language: "es" });
        expect(setup.model.fix.view.language).toMatchObject({ setting: "page", page: "es" });
        setup.model.setLocale("ko");
        await settle();
        expect(setup.runner.of("fix").at(-1)).toMatchObject({ language: "ko" });
        setup.model.fix.setLanguage("ru");
        await settle();
        expect(setup.runner.of("fix").at(-1)).toMatchObject({ language: "ru" });
        expect(setup.store.saved).toMatchObject({ language: "ru" });
        expect(setup.events).toContainEqual({ type: "setting", setting: "language", value: "ru" });
        const searches = setup.runner.of("fix").length;
        setup.model.setLocale("ja");
        await settle();
        expect(setup.runner.of("fix")).toHaveLength(searches);
    });

    it("follows what another tab chose, without keeping it again", async () => {
        const setup = tool();
        await typed(setup, HELLO);
        const saves = setup.store.saves;
        setup.store.elsewhere({ ...DEFAULT_PREFERENCES, language: "ja", tab: "explain" });
        await settle();
        expect(setup.runner.of("fix").at(-1)).toMatchObject({ language: "ja" });
        expect(setup.store.saves).toBe(saves);
        expect(setup.model.tabs.view.tab).toBe("fix");
    });

    it("copies a candidate whole, says so a moment, and counts it", async () => {
        const setup = tool();
        await typed(setup, HELLO);
        setup.model.fix.copy(1);
        await settle();
        expect(setup.clipboard.texts).toEqual(["안녕하세요"]);
        expect(setup.model.fix.view.candidates[0]?.copied).toBe(true);
        expect(setup.events).toContainEqual({ type: "copy", source: "candidate", rank: 1 });
        setup.timers.pass(NOTICE_FOR);
        expect(setup.model.fix.view.candidates[0]?.copied).toBe(false);
    });

    it("lets a copy's notice go with what was copied: a new text, a copy that lands after it, a choice by hand", async () => {
        const setup = tool();
        await typed(setup, HELLO);
        setup.model.fix.copy(1);
        await settle();
        setup.model.fix.setText("ÇÑ±Û", true);
        expect(setup.model.fix.view.candidates.some((candidate) => candidate.copied)).toBe(false);
        await settle();
        expect(setup.model.fix.view.candidates.some((candidate) => candidate.copied)).toBe(false);

        setup.model.fix.copy(1);
        setup.model.fix.setText(HELLO, true);
        await settle();
        expect(setup.model.fix.view.candidates.some((candidate) => candidate.copied)).toBe(false);
        expect(setup.events.filter((event) => event.type === "copy")).toHaveLength(2);

        setup.model.fix.openManual(true);
        await settle();
        setup.model.fix.copyManual();
        await settle();
        expect(setup.model.fix.view.manual.result?.copied).toBe(true);
        setup.model.fix.chooseManual("utf-8", "iso-8859-2");
        expect(setup.model.fix.view.manual.result?.copied ?? false).toBe(false);
    });

    it("says when the browser would not copy, and counts nothing", async () => {
        const setup = tool({ clipboard: false });
        await typed(setup, HELLO);
        setup.model.fix.copy(1);
        await settle();
        expect(setup.model.fix.view.copyFailed).toBe(true);
        expect(setup.events.filter((event) => event.type === "copy")).toEqual([]);
    });

    it("counts a search once the text stays a moment — never the same text twice in a row", async () => {
        const setup = tool();
        await typed(setup, HELLO);
        expect(setup.events.filter((event) => event.type === "fix")).toEqual([]);
        setup.timers.pass(SETTLE_FOR);
        expect(setup.events.filter((event) => event.type === "fix")).toEqual([
            {
                type: "fix",
                verdict: "sure",
                count: expect.any(Number),
                written: "utf-8",
                read: "windows-1252",
                layers: 1,
                language: "ko",
            },
        ]);
        // An edit undone before it settled: the text counted last is there again.
        await typed(setup, `${HELLO}x`);
        await typed(setup, HELLO);
        setup.timers.pass(SETTLE_FOR);
        expect(setup.events.filter((event) => event.type === "fix")).toHaveLength(1);
        await typed(setup, `${HELLO}x`);
        setup.timers.pass(SETTLE_FOR);
        await typed(setup, HELLO);
        setup.timers.pass(SETTLE_FOR);
        expect(setup.events.filter((event) => event.type === "fix")).toHaveLength(3);
    });

    it("never sends the text, a candidate or a file's name", async () => {
        const setup = tool();
        await typed(setup, HELLO);
        setup.timers.pass(SETTLE_FOR);
        setup.model.fix.copy(1);
        await settle();
        const sent = JSON.stringify(setup.events);
        expect(sent).not.toContain("안녕");
        expect(sent).not.toContain(HELLO.slice(0, 4));
    });

    it("says when the search could not run, and runs it again", async () => {
        const setup = tool();
        setup.runner.failing = true;
        await typed(setup, HELLO);
        expect(setup.model.fix.view.phase).toBe("failed");
        setup.runner.failing = false;
        setup.model.fix.retry();
        await settle();
        expect(setup.model.fix.view.phase).toBe("done");
    });

    it("holds a text too long for the box aside, and searches it all the same", async () => {
        const setup = tool();
        const times = Math.ceil(BOX_HOLDS_UP_TO / HELLO.length) + 1;
        const long = `${HELLO} `.repeat(times);
        await typed(setup, long);
        expect(setup.model.fix.view.long).toBe(long.length);
        expect(setup.model.fix.view.candidates[0]?.cut).toBe(true);
        setup.model.fix.copy(1);
        await settle();
        expect(setup.clipboard.texts).toEqual(["안녕하세요 ".repeat(times)]);
        setup.model.fix.clear();
        expect(setup.model.fix.view).toMatchObject({ text: "", long: null, phase: "empty" });
    });
});

describe("a garbling chosen by hand", () => {
    it("starts at the first candidate's garbling, and gives what it reads", async () => {
        const setup = tool();
        await typed(setup, HELLO);
        setup.model.fix.openManual(true);
        await settle();
        const manual = setup.model.fix.view.manual;
        expect(manual).toMatchObject({ open: true, written: "utf-8", read: "windows-1252", phase: "done" });
        expect(manual.result?.text).toBe("안녕하세요");
        expect(manual.writtenChoices).toContain("iso-2022-jp");
        expect(manual.readChoices).not.toContain("iso-2022-jp");
        setup.model.fix.copyManual();
        await settle();
        expect(setup.clipboard.texts).toEqual(["안녕하세요"]);
        expect(setup.events).toContainEqual({ type: "copy", source: "manual", rank: 0 });
    });

    it("says why a garbling gives nothing, and counts what was chosen", async () => {
        const setup = tool();
        await typed(setup, HELLO);
        setup.model.fix.openManual(true);
        setup.model.fix.chooseManual("euc-kr", "euc-kr");
        await settle();
        expect(setup.model.fix.view.manual).toMatchObject({ result: null, failure: { kind: "same" } });
        expect(setup.events).toContainEqual({ type: "manual", written: "euc-kr", read: "euc-kr", result: "same" });
        setup.model.fix.chooseManual("utf-8", "windows-1252");
        await settle();
        expect(setup.model.fix.view.manual.result?.text).toBe("안녕하세요");
        setup.model.fix.openManual(false);
        setup.model.fix.openManual(true);
        expect(setup.model.fix.view.manual).toMatchObject({ written: "utf-8", read: "windows-1252" });
    });

    it("runs only while open", async () => {
        const setup = tool();
        await typed(setup, HELLO);
        expect(setup.runner.of("fix-with")).toHaveLength(0);
        setup.model.fix.openManual(true);
        await typed(setup, `${HELLO}!`);
        expect(setup.runner.of("fix-with").length).toBeGreaterThan(0);
    });
});

describe("taking the fixer away", () => {
    it("stops its jobs, its timers and what it hears", async () => {
        const setup = tool();
        setup.model.fix.setText(HELLO);
        setup.model.dispose();
        setup.timers.pass(PAUSE_FOR);
        await settle();
        expect(setup.runner.of("fix")).toHaveLength(0);
        expect(setup.runner.closed).toBe(true);
        setup.store.elsewhere({ ...DEFAULT_PREFERENCES, language: "ja" });
        expect(setup.runner.of("fix")).toHaveLength(0);
    });
});
