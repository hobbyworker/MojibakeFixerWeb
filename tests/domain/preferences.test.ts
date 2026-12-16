import { describe, expect, it } from "vitest";
import { DEFAULT_PREFERENCES, Keeping, settled, type Preferences, type PreferencesStore } from "$domain";

class MemoryStore implements PreferencesStore {
    kept: Preferences | null = null;
    listener: ((preferences: Preferences | null) => void) | null = null;
    load = () => this.kept;
    save = (preferences: Preferences) => void (this.kept = preferences);
    watch = (listener: (preferences: Preferences | null) => void) => {
        this.listener = listener;
        return () => void (this.listener = null);
    };
}

describe("preferences", () => {
    it("are the defaults when nothing was kept", () => {
        expect(new Keeping(new MemoryStore()).load()).toEqual(DEFAULT_PREFERENCES);
    });

    it("keep what is known, and give way to the defaults for what is not", () => {
        expect(settled({ language: "ru", bom: "on", tab: "explain" })).toEqual({
            language: "ru",
            bom: "on",
            tab: "explain",
        });
        expect(settled({ language: "ru", bom: "on", tab: "file" as never }).tab).toBe("fix");
        expect(settled({ language: "any", bom: "off", tab: "explain" })).toEqual({
            language: "any",
            bom: "off",
            tab: "explain",
        });
        expect(settled({ language: "xx" as never, bom: "yes" as never, tab: "settings" as never })).toEqual(
            DEFAULT_PREFERENCES,
        );
    });

    it("are saved made sound, and heard from another tab", () => {
        const store = new MemoryStore();
        const keeping = new Keeping(store);
        keeping.save({ language: "klingon" as never, bom: "on", tab: "explain" });
        expect(store.kept).toEqual({ language: "page", bom: "on", tab: "explain" });
        const heard: Preferences[] = [];
        keeping.watch((preferences) => heard.push(preferences));
        store.listener?.(null);
        expect(heard).toEqual([DEFAULT_PREFERENCES]);
    });
});
