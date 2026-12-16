import { describe, expect, it } from "vitest";
import { DEFAULT_PREFERENCES, LANGUAGES, TABS, type BomSetting } from "$domain";
import {
    BOM_CODES,
    BrowserAddress,
    BrowserFiles,
    decoded,
    KEEP_DOWNLOAD_FOR,
    LANGUAGE_CODES,
    LocalPreferences,
    PREFERENCES_KEY,
    readPreferences,
    TAB_CODES,
    writePreferences,
    type Codes,
    type KeyValues,
} from "$data";

describe("preferences in localStorage", () => {
    it("are written in an envelope of the app's, and read back", () => {
        const text = writePreferences({ language: "ru", bom: "on", tab: "explain" }, "1.0.0");
        expect(JSON.parse(text)).toEqual({
            app: "mojibake-fixer",
            schema: 1,
            version: "1.0.0",
            language: "ru",
            bom: "on",
            tab: "explain",
        });
        expect(readPreferences(text)).toEqual({ language: "ru", bom: "on", tab: "explain" });
    });

    it("are nothing when another app's, another form's, or not JSON", () => {
        expect(readPreferences(null)).toBeNull();
        expect(readPreferences("{")).toBeNull();
        expect(readPreferences(JSON.stringify({ app: "other", schema: 1 }))).toBeNull();
        expect(readPreferences(JSON.stringify({ app: "mojibake-fixer", schema: 2 }))).toBeNull();
    });

    it("give way to the defaults value by value", () => {
        expect(readPreferences(JSON.stringify({ app: "mojibake-fixer", schema: 1, language: 3, bom: "off" }))).toEqual({
            ...DEFAULT_PREFERENCES,
            bom: "off",
        });
    });

    it("never throw when the storage does", () => {
        const refusing: KeyValues = {
            getItem: () => {
                throw new Error("denied");
            },
            setItem: () => {
                throw new Error("full");
            },
        };
        const store = new LocalPreferences(() => refusing, null, "1.0.0");
        expect(store.load()).toBeNull();
        expect(() => store.save({ language: "ko", bom: "auto", tab: "fix" })).not.toThrow();
        const gone = new LocalPreferences(
            () => {
                throw new Error("sandboxed");
            },
            null,
            "1.0.0",
        );
        expect(gone.load()).toBeNull();
    });

    it("hear another tab's", () => {
        const listeners: ((event: StorageEvent) => void)[] = [];
        const store = new LocalPreferences(
            () => ({ getItem: () => null, setItem: () => {} }),
            {
                addEventListener: (_type, listener) => void listeners.push(listener),
                removeEventListener: (_type, listener) => void listeners.splice(listeners.indexOf(listener), 1),
            },
            "1.0.0",
        );
        const heard: unknown[] = [];
        const stop = store.watch((preferences) => heard.push(preferences));
        listeners[0]!({ key: "other", newValue: null } as StorageEvent);
        listeners[0]!({
            key: PREFERENCES_KEY,
            newValue: writePreferences({ language: "ja", bom: "auto", tab: "explain" }, "1"),
        } as StorageEvent);
        expect(heard).toEqual([{ language: "ja", bom: "auto", tab: "explain" }]);
        stop();
        expect(listeners).toHaveLength(0);
    });
});

describe("the codes values are kept as", () => {
    it("cover every value, each written once, and read back", () => {
        const covers = <Value extends string>(codes: Codes<Value>, values: readonly Value[]) => {
            expect(Object.keys(codes).sort()).toEqual([...values].sort());
            expect(new Set(Object.values(codes)).size).toBe(values.length);
            for (const value of values) expect(decoded(codes, codes[value])).toBe(value);
        };
        covers(LANGUAGE_CODES, ["page", "any", ...LANGUAGES]);
        covers(BOM_CODES, ["auto", "on", "off"] satisfies BomSetting[]);
        covers(TAB_CODES, TABS);
        expect(decoded(TAB_CODES, "settings")).toBeNull();
        expect(decoded(TAB_CODES, 3)).toBeNull();
    });

    it("read what 1.0.0 kept", () => {
        const kept =
            '{"app":"mojibake-fixer","schema":1,"version":"1.0.0","language":"zh-hant","bom":"off","tab":"explain"}';
        expect(readPreferences(kept)).toEqual({ language: "zh-hant", bom: "off", tab: "explain" });
    });
});

describe("the address", () => {
    const address = (search: string) => {
        const written: string[] = [];
        const page = new BrowserAddress(
            { pathname: "/tools/mojibake-fixer/", search, hash: "#top" },
            { state: { kept: true }, replaceState: (_state, _unused, url) => void written.push(url) },
        );
        return { page, written };
    };

    it("names the tab", () => {
        expect(address("?tab=explain").page.read()).toBe("explain");
        expect(address("?tab=nothing").page.read()).toBeNull();
        expect(address("?tab=file").page.read()).toBeNull();
        expect(address("").page.read()).toBeNull();
    });

    it("writes the tab, keeping the other parameters, the path and the fragment", () => {
        const { page, written } = address("?utm_source=x&tab=fix");
        page.write("explain");
        expect(written).toEqual(["/tools/mojibake-fixer/?utm_source=x&tab=explain#top"]);
    });

    it("leaves the address as it is when it says so already, or the page will not let it", () => {
        const { page, written } = address("?tab=fix");
        page.write("fix");
        expect(written).toEqual([]);
        const refusing = new BrowserAddress(
            { pathname: "/", search: "", hash: "" },
            {
                state: null,
                replaceState: () => {
                    throw new Error("sandboxed");
                },
            },
        );
        expect(() => refusing.write("explain")).not.toThrow();
    });
});

describe("files", () => {
    const setup = () => {
        const clicked: { href: string; download: string }[] = [];
        const revoked: string[] = [];
        const later: (() => void)[] = [];
        const delays: number[] = [];
        const files = new BrowserFiles(
            {
                createElement: () =>
                    ({
                        href: "",
                        download: "",
                        rel: "",
                        style: {},
                        click(this: { href: string; download: string }) {
                            clicked.push({ href: this.href, download: this.download });
                        },
                        remove() {},
                    }) as unknown as HTMLAnchorElement,
                body: { append() {} } as unknown as HTMLElement,
            },
            { createObjectURL: () => "blob:1", revokeObjectURL: (url) => void revoked.push(url) },
            {
                after: (ms, run) => {
                    delays.push(ms);
                    later.push(run);
                    return () => {};
                },
            },
        );
        return { files, clicked, revoked, later, delays };
    };

    it("are read whole, or not at all", async () => {
        const { files } = setup();
        expect(await files.read(new Blob([Uint8Array.of(1, 2, 3)]))).toEqual(Uint8Array.of(1, 2, 3));
        const broken = { arrayBuffer: () => Promise.reject(new Error("gone")) } as unknown as Blob;
        expect(await files.read(broken)).toBeNull();
    });

    it("are saved under the name given, and the address let go later", () => {
        const { files, clicked, revoked, later, delays } = setup();
        expect(files.save(Uint8Array.of(0x41), "list-utf8.csv")).toBe(true);
        expect(clicked).toEqual([{ href: "blob:1", download: "list-utf8.csv" }]);
        expect(revoked).toEqual([]);
        expect(delays).toEqual([KEEP_DOWNLOAD_FOR]);
        later[0]!();
        expect(revoked).toEqual(["blob:1"]);
    });

    it("say so when the browser will not save", () => {
        const files = new BrowserFiles(
            {
                createElement: () => {
                    throw new Error("no");
                },
                body: null,
            },
            { createObjectURL: () => "blob:1", revokeObjectURL: () => {} },
            { after: () => () => {} },
        );
        expect(files.save(Uint8Array.of(1), "a.txt")).toBe(false);
    });
});
