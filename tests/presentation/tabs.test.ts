import { describe, expect, it } from "vitest";
import { DEFAULT_PREFERENCES } from "$domain";
import { EXAMPLES, SETTLE_FOR, TOPIC_EXAMPLES, TOPICS, type ExampleId } from "$presentation";
import { fileOf, settle, TOOLBOX } from "../support/fakes";
import { LIMIT, tool } from "../support/tool";

describe("the tabs", () => {
    it("open on the tab the address names, which becomes the one used last", () => {
        const setup = tool({ address: "fix", kept: { tab: "explain" } });
        expect(setup.model.tabs.view).toEqual({ tabs: ["fix", "explain"], tab: "fix", takesFiles: true, box: "text" });
        expect(setup.store.saved).toMatchObject({ tab: "fix" });
        expect(setup.address.written).toEqual([]);
    });

    it("open on the tab used last when the address names none", () => {
        expect(tool({ kept: { tab: "explain" } }).model.tabs.view.tab).toBe("explain");
        expect(tool().model.tabs.view.tab).toBe("fix");
    });

    it("turn: kept for the next time, in the address, and counted", () => {
        const setup = tool();
        setup.model.tabs.choose("explain");
        setup.model.tabs.choose("explain");
        expect(setup.model.tabs.view).toMatchObject({ tab: "explain", takesFiles: false });
        expect(setup.store.saved).toMatchObject({ tab: "explain" });
        expect(setup.address.written).toEqual(["explain"]);
        expect(setup.events).toEqual([{ type: "tab", tab: "explain" }]);
    });

    it("take a file in the fixing tab's box, in place of the text — not while the explanations are read", async () => {
        const setup = tool();
        setup.model.fix.setText("ÇÑ±Û", true);
        await settle();
        setup.model.tabs.takeFile(fileOf("a.txt", Uint8Array.of(0x61)));
        expect(setup.model.tabs.view).toMatchObject({ tab: "fix", box: "file" });
        expect(setup.model.fix.view).toMatchObject({ text: "", phase: "empty" });
        await settle();
        expect(setup.model.file.view.file?.name).toBe("a.txt");
        setup.model.tabs.choose("explain");
        setup.model.tabs.takeFile(fileOf("b.txt", Uint8Array.of(0x62)));
        expect(setup.model.tabs.view.tab).toBe("explain");
        expect(setup.model.file.view.file?.name).toBe("a.txt");
        setup.model.tabs.choose("fix");
        setup.model.file.clear();
        expect(setup.model.tabs.view.box).toBe("text");
    });

    it("let a file go for an example tried, and forget a file refused once the text changes", async () => {
        const setup = tool({ locale: "en" });
        await settle();
        setup.model.tabs.takeFile(fileOf("a.txt", Uint8Array.of(0x61)));
        setup.model.tabs.tryExample("accent");
        expect(setup.model.tabs.view.box).toBe("text");
        expect(setup.model.file.view.file).toBeNull();
        expect(setup.model.fix.view.text).toBe("cafÃ©");

        setup.model.tabs.takeFile({ name: "huge.txt", size: LIMIT + 1, bytes: null });
        expect(setup.model.tabs.view.box).toBe("text");
        expect(setup.model.file.view.failure).toBe("too-large");
        setup.model.fix.setText("Ã©");
        expect(setup.model.file.view.failure).toBeNull();
    });

    it("stay on their own tab when another tab of the browser turns", () => {
        const setup = tool();
        setup.store.elsewhere({ ...DEFAULT_PREFERENCES, tab: "explain" });
        expect(setup.model.tabs.view.tab).toBe("fix");
    });
});

describe("the explanations", () => {
    it("open on why text breaks, and show a topic asked for — counted", async () => {
        const setup = tool();
        expect(setup.model.explain.view.topic).toBe("why");
        setup.model.explain.show("shapes");
        expect(setup.model.explain.view).toMatchObject({ topic: "shapes", asked: 1 });
        expect(setup.events).toEqual([{ type: "explain", topic: "shapes" }]);
        setup.model.explain.show("lost", true);
        expect(setup.events).toHaveLength(1);
    });

    it("garble their examples with the browser's reading, once, as the fixer opens", async () => {
        const setup = tool();
        setup.model.explain.show("shapes", true);
        expect(setup.model.explain.view.examples.every((example) => example.garbled === null)).toBe(true);
        expect(setup.model.explain.view.tries).toEqual([]);
        await settle();
        expect(setup.runner.of("garble")).toHaveLength(1);
        const accent = setup.model.explain.view.examples.find((example) => example.id === "accent");
        expect(accent).toMatchObject({ text: "café", garbled: "cafÃ©", written: "utf-8", read: "windows-1252" });
        setup.model.tabs.choose("fix");
        setup.model.tabs.choose("explain");
        await settle();
        expect(setup.runner.of("garble")).toHaveLength(1);
    });

    it("offer none that could not be made, and are made again on turning", async () => {
        const setup = tool({ locale: "ja" });
        setup.runner.failing = true;
        await settle();
        expect(setup.model.explain.view.tries).toEqual([]);
        setup.runner.failing = false;
        setup.model.tabs.choose("explain");
        await settle();
        expect(setup.runner.of("garble")).toHaveLength(2);
        expect(setup.model.explain.view.tries.map((each) => each.id)).toEqual(["japanese", "japanese-sjis", "accent"]);
        setup.model.tabs.choose("fix");
        await settle();
        expect(setup.runner.of("garble")).toHaveLength(2);
    });

    it("offer a few on the fixing tab, in the language texts are taken to be in", async () => {
        const setup = tool({ locale: "ja" });
        await settle();
        expect(setup.model.explain.view.tries.map((each) => each.id)).toEqual(["japanese", "japanese-sjis", "accent"]);
        expect(setup.model.explain.view.tries.every((each) => each.garbled !== null)).toBe(true);
        setup.model.fix.setLanguage("ru");
        expect(setup.model.explain.view.tries[0]?.id).toBe("russian");
    });

    it("try an example on the fixing tab, in its own language, the one chosen kept", async () => {
        const setup = tool({ address: "explain", locale: "zh-hans" });
        await settle();
        setup.model.tabs.tryExample("korean-legacy");
        expect(setup.model.tabs.view.tab).toBe("fix");
        expect(setup.model.fix.view.text).toBe("ÇÑ±Û");
        expect(setup.model.fix.view.language.setting).toBe("ko");
        await settle();
        expect(setup.model.fix.view.candidates[0]?.text).toBe("한글");
        expect(setup.events).toContainEqual({ type: "example", example: "korean-legacy" });
        setup.timers.pass(SETTLE_FOR);
        expect(setup.events).toContainEqual(expect.objectContaining({ type: "fix", language: "ko" }));
        expect(setup.store.saved?.language ?? "page").toBe("page");
    });

    it("go back to the language chosen once the text or the language is changed", async () => {
        const setup = tool({ address: "explain", locale: "en" });
        await settle();
        setup.model.tabs.tryExample("russian-legacy");
        await settle();
        expect(setup.model.fix.view.language.setting).toBe("ru");
        setup.model.fix.setText(setup.model.fix.view.text + " ");
        expect(setup.model.fix.view.language.setting).toBe("page");

        setup.model.tabs.tryExample("russian-legacy");
        await settle();
        setup.model.fix.setLanguage("page");
        expect(setup.model.fix.view.language.setting).toBe("page");
        await settle();
        expect(setup.model.fix.view.phase).toBe("done");
        expect(setup.events.filter((event) => event.type === "setting")).toEqual([]);
    });
});

describe("the examples", () => {
    const garbled = TOOLBOX.perform({ kind: "garble", garblings: EXAMPLES });
    const texts = garbled.kind === "garble" ? garbled.texts : [];

    it("are each shown by a topic, and each garbles", () => {
        expect(new Set(TOPICS.flatMap((topic) => TOPIC_EXAMPLES[topic]))).toEqual(new Set(EXAMPLES.map((e) => e.id)));
        expect(texts).toHaveLength(EXAMPLES.length);
        expect(texts.every((text) => text !== null && text !== "")).toBe(true);
    });

    it("hold no character one cannot see", () => {
        for (const text of texts) expect(text).not.toMatch(/[\u0000-\u001f\u007f-\u009f ­​-‏]/u);
    });

    it("come back, in the language they were written in — those that lost characters in part", () => {
        const lossy: readonly ExampleId[] = ["korean-euckr", "lost-utf8", "lost-pair"];
        EXAMPLES.forEach((example, at) => {
            const output = TOOLBOX.perform({ kind: "fix", text: texts[at]!, language: example.language });
            const fixing = output.kind === "fix" ? output.fixing : null;
            if (lossy.includes(example.id)) expect(fixing?.verdict, example.id).toBe("lost");
            else {
                expect(fixing?.candidates[0]?.text, example.id).toBe(example.text);
                expect(fixing?.verdict, example.id).toBe("sure");
            }
        });
        const partly = TOOLBOX.perform({ kind: "fix", text: texts[9]!, language: "ko" });
        expect(partly.kind === "fix" && partly.fixing.candidates[0]?.text).toContain("깨져 보입");
    });
});
