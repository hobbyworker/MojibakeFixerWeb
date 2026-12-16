// The tests read bytes through ChromeDecoder (tests/support/chrome.ts), so it must read exactly as Chrome did: every
// random byte string Chrome read when the fixture was made reads the same here — the text, and whether it was whole.

import { describe, expect, it } from "vitest";
import { CHARSET_IDS } from "$domain";
import { LABELS } from "$data";
import { ChromeDecoder, FIXTURE } from "../support/chrome";

const decoder = new ChromeDecoder();
const bytesOf = (hex: string) => Uint8Array.from(hex.match(/../g) ?? [], (byte) => parseInt(byte, 16));

describe("the tests' decoder", () => {
    it("was measured in Chrome", () => {
        expect(FIXTURE.chrome).toMatch(/^159\./);
    });

    for (const charset of CHARSET_IDS.filter((id) => id !== "ibm437")) {
        it(`reads ${charset} as Chrome did`, () => {
            const samples = FIXTURE.samples[charset];
            expect(samples?.length).toBeGreaterThan(0);
            const wrong = samples!.filter(([hex, text, whole]) => {
                const reading = decoder.read(charset, bytesOf(hex));
                return reading.text !== text || reading.whole !== whole;
            });
            expect(wrong.slice(0, 5)).toEqual([]);
        });
    }
});

describe("the labels", () => {
    it("are ones the Encoding standard knows, each the name it gives back", () => {
        for (const [charset, label] of Object.entries(LABELS))
            expect(new TextDecoder(label).encoding, charset).toBe(label);
    });
});
