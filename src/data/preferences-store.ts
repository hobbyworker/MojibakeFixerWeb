// Preferences in the browser's localStorage, which every service of the site shares — so under a key of this one's
// (mojibake-fixer:preferences), in an envelope that says whose and which form it is. Reading never throws: a private
// window, a full or refused storage, a sandboxed frame just keep nothing.

import { DEFAULT_PREFERENCES, settled, type Preferences, type PreferencesStore } from "$domain";
import { BOM_CODES, decoded, LANGUAGE_CODES, TAB_CODES } from "./codes";

export const PREFERENCES_KEY = "mojibake-fixer:preferences";
const APP = "mojibake-fixer";
/** The form of what is kept; raised only when it changes. */
const SCHEMA = 1;

/** The storage, as far as preferences use it. */
export interface KeyValues {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
}

/** Where another tab's writes are heard (the window's storage event). */
export interface StorageEvents {
    addEventListener(type: "storage", listener: (event: StorageEvent) => void): void;
    removeEventListener(type: "storage", listener: (event: StorageEvent) => void): void;
}

/** What preferences are kept as. */
export function writePreferences(preferences: Preferences, version: string): string {
    return JSON.stringify({
        app: APP,
        schema: SCHEMA,
        version,
        language: LANGUAGE_CODES[preferences.language],
        bom: BOM_CODES[preferences.bom],
        tab: TAB_CODES[preferences.tab],
    });
}

/**
 * The preferences kept as `text`, or null for nothing, another app's, another form's or what is not JSON. What is
 * there is read value by value — one not understood gives way to the default — and made sound by the domain.
 */
export function readPreferences(text: string | null): Preferences | null {
    if (!text) return null;
    const kept = parsed(text);
    if (!isRecord(kept) || kept["app"] !== APP || kept["schema"] !== SCHEMA) return null;
    return settled({
        language: decoded(LANGUAGE_CODES, kept["language"]) ?? DEFAULT_PREFERENCES.language,
        bom: decoded(BOM_CODES, kept["bom"]) ?? DEFAULT_PREFERENCES.bom,
        tab: decoded(TAB_CODES, kept["tab"]) ?? DEFAULT_PREFERENCES.tab,
    });
}

export class LocalPreferences implements PreferencesStore {
    readonly #storage: () => KeyValues;
    readonly #events: StorageEvents | null;
    readonly #version: string;

    /** `storage` is a getter: reading `localStorage` itself throws in a sandboxed frame. */
    constructor(storage: () => KeyValues, events: StorageEvents | null, version: string) {
        this.#storage = storage;
        this.#events = events;
        this.#version = version;
    }

    load(): Preferences | null {
        try {
            return readPreferences(this.#storage().getItem(PREFERENCES_KEY));
        } catch {
            return null;
        }
    }

    save(preferences: Preferences): void {
        try {
            this.#storage().setItem(PREFERENCES_KEY, writePreferences(preferences, this.#version));
        } catch {
            // Nothing kept this time — a private window or a full storage. The page goes on as it is.
        }
    }

    watch(listener: (preferences: Preferences | null) => void): () => void {
        const events = this.#events;
        if (!events) return () => {};
        const heard = (event: StorageEvent) => {
            if (event.key === PREFERENCES_KEY) listener(readPreferences(event.newValue));
        };
        events.addEventListener("storage", heard);
        return () => events.removeEventListener("storage", heard);
    }
}

function parsed(text: string): unknown {
    try {
        return JSON.parse(text);
    } catch {
        return null;
    }
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
