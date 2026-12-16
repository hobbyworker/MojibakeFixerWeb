// Which way a box of typed text is drawn. A browser finds it by itself when told `dir="auto"` — the first letter with a
// direction decides for the box, and each line then for itself — but that search is slow: a text of a megabyte pasted
// into such a box holds Chrome for many seconds, and an empty one is drawn left to right even on a right-to-left page.
// Where no letter runs right to left the answer needs no search: left to right, the box and every line of it. An empty
// box follows the page. Only a text that may hold a right-to-left letter is left to the browser — and the box never
// holds a long one (text-box.ts), so the search stays quick.

/** What a text box is told of its direction: left to right, to find it from the text, or — null — nothing. */
export type TextDirection = "ltr" | "auto" | null;

// Whatever may be drawn right to left or turn the text around it: the blocks of the right-to-left scripts, whole
// (their digits and marks too — more than is needed, never less), and the characters that set a direction.
const MAY_RUN_RIGHT_TO_LEFT =
    /[\u0590-\u08FF\u200F\u202A-\u202E\u2066-\u2069\uFB1D-\uFDFF\uFE70-\uFEFF\u{10800}-\u{10FFF}\u{1E800}-\u{1EFFF}]/u;

/**
 * What the box holding `text` is told: nothing while it is empty, so that it follows the page around it — and is
 * already told so when a text is pasted; "ltr" for a text drawn the same either way; "auto" otherwise.
 */
export function textDirection(text: string): TextDirection {
    if (text === "") return null;
    return MAY_RUN_RIGHT_TO_LEFT.test(text) ? "auto" : "ltr";
}
