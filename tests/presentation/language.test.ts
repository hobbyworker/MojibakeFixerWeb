import { describe, expect, it } from "vitest";
import { LANGUAGES } from "$domain";
import {
    intlLocale,
    isRightToLeft,
    localeOf,
    LOCALES,
    pickLocale,
    textLanguageOf,
    type PageReading,
} from "$presentation";
import { tool } from "../support/tool";

describe("pickLocale", () => {
    it("speaks the language the page says, even when the browser prefers another", () => {
        expect(pickLocale({ declared: "ko", browser: ["ja"] })).toBe("ko");
    });

    it("speaks English on a page whose language it does not speak or that says it is unknown", () => {
        expect(pickLocale({ declared: "uk", browser: ["ko"] })).toBe("en");
        expect(pickLocale({ declared: "", browser: ["ko"] })).toBe("en");
    });

    it("takes the browser's first language it speaks only when nothing on the page says one", () => {
        expect(pickLocale({ declared: null, browser: ["uk", "pt-BR", "en"] })).toBe("pt-br");
        expect(pickLocale({ declared: null, browser: [] })).toBe("en");
    });
});

describe("localeOf", () => {
    it.each([
        ["en-GB", "en"],
        ["ko-KR", "ko"],
        ["zh-hans", "zh-hans"],
        ["zh-TW", "zh-hant"],
        ["zh-Hant-CN", "zh-hant"],
        ["pt_BR", "pt-br"],
        ["pt-PT", "pt"],
        ["es-MX", "es-419"],
        ["es-ES", "es"],
        ["in", "id"],
        ["ar-EG", "ar"],
    ])("%s → %s", (code, locale) => {
        expect(localeOf(code)).toBe(locale);
    });

    it("knows none of the others", () => {
        expect(localeOf("uk")).toBeNull();
        expect(localeOf("")).toBeNull();
    });
});

describe("the locales", () => {
    it("are the blog's 22, each a code of its own", () => {
        expect(LOCALES).toHaveLength(22);
        for (const locale of LOCALES) expect(localeOf(locale)).toBe(locale);
    });

    it("are written right to left for Arabic alone", () => {
        expect(LOCALES.filter(isRightToLeft)).toEqual(["ar"]);
    });

    it("as Intl writes them, with digits 0–9", () => {
        expect(intlLocale("zh-hant")).toBe("zh-Hant-u-nu-latn");
        expect(intlLocale("pt")).toBe("pt-PT-u-nu-latn");
        expect(intlLocale("ar")).toBe("ar-u-nu-latn");
    });

    it("each take texts to be in a language the fixer knows — one Spanish, one Portuguese", () => {
        expect(textLanguageOf("es-419")).toBe("es");
        expect(textLanguageOf("pt-br")).toBe("pt");
        expect(new Set(LOCALES.map(textLanguageOf))).toEqual(new Set(LANGUAGES));
    });
});

describe("following the page", () => {
    it("speaks the page's language now and when it changes, and takes texts to be in it while the setting is the page's", () => {
        const setup = tool();
        let reading: PageReading = { declared: "ja", browser: ["en"] };
        let changed: (reading: PageReading) => void = () => {};
        const shown: string[] = [];
        const stop = setup.model.followPage(
            {
                read: () => reading,
                watch: (run) => {
                    changed = run;
                    return () => (changed = () => {});
                },
            },
            (locale) => shown.push(locale),
        );
        expect(shown).toEqual(["ja"]);
        expect(setup.model.fix.view.language.page).toBe("ja");
        expect(setup.model.fix.view.language.settings.slice(0, 3)).toEqual(["page", "any", "ko"]);
        reading = { declared: "pt-BR", browser: ["en"] };
        changed(reading);
        expect(shown).toEqual(["ja", "pt-br"]);
        expect(setup.model.fix.view.language.page).toBe("pt");
        stop();
        changed({ declared: "ko", browser: [] });
        expect(shown).toEqual(["ja", "pt-br"]);
    });
});
