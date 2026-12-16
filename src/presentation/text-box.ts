// How long a text the box shows. Laying a text out takes a browser time that grows with it, and more for right-to-left
// writing or one long paragraph: two million Arabic letters pasted into a box hold Chrome for seconds. A longer text —
// a whole log, say — is held aside: the box gives way to a card with its length, and it is fixed all the same. A
// result is cut where it is shown, and copied whole.

/** The longest text the box shows. */
export const BOX_HOLDS_UP_TO = 50_000;

/** The text box shows `text`: it is not too long to lay out. */
export function fitsTheBox(text: string): boolean {
    return text.length <= BOX_HOLDS_UP_TO;
}

/** How much of a result is shown; the whole is copied and saved. */
export const SHOWN_CHARACTERS = 20_000;

/** `text` as shown: cut at SHOWN_CHARACTERS, never in the middle of a character. */
export function shownPart(text: string): { readonly text: string; readonly cut: boolean } {
    if (text.length <= SHOWN_CHARACTERS) return { text, cut: false };
    const end = isHighSurrogate(text.charCodeAt(SHOWN_CHARACTERS - 1)) ? SHOWN_CHARACTERS - 1 : SHOWN_CHARACTERS;
    return { text: text.slice(0, end), cut: true };
}

const isHighSurrogate = (unit: number) => unit >= 0xd800 && unit <= 0xdbff;
