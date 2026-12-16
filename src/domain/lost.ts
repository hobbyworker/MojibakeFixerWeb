// Signs that a text lost its characters before it got here — then no charset brings them back, and saying why is all
// that is left. A character no charset could show became U+FFFD; saved in UTF-8 and read in an old charset, a pair of
// them is a word of its own there (占쏙옙 in EUC-KR, 锟斤拷 in GBK, 鐃緒申 in EUC-JP). Saved in a charset that has no
// letter for a character, it became a question mark.

import type { CharsetId } from "./charsets";
import type { Decoder } from "./ports";

export type LostSign =
    /** Two U+FFFD saved in UTF-8 and read in `charset`: `text` is how they look there. */
    | { readonly kind: "replacement-pair"; readonly charset: CharsetId; readonly text: string }
    /** U+FFFD itself, `count` times. */
    | { readonly kind: "replacement"; readonly count: number }
    /** Question marks where letters were, `count` of them. */
    | { readonly kind: "question-marks"; readonly count: number };

/** The charsets a pair of U+FFFD saved in UTF-8 reads as words in. */
const PAIR_CHARSETS: readonly CharsetId[] = ["euc-kr", "gbk", "shift_jis", "big5", "euc-jp"];

/** EF BF BD twice: U+FFFD U+FFFD in UTF-8. */
const PAIR = Uint8Array.of(0xef, 0xbf, 0xbd, 0xef, 0xbf, 0xbd);

export function lostSigns(text: string, decoder: Decoder): LostSign[] {
    const signs: LostSign[] = [];
    for (const charset of PAIR_CHARSETS) {
        const reading = decoder.read(charset, PAIR);
        if (reading.whole && !reading.text.includes("�") && text.includes(reading.text))
            signs.push({ kind: "replacement-pair", charset, text: reading.text });
    }
    const replacements = text.split("�").length - 1;
    if (replacements > 0) signs.push({ kind: "replacement", count: replacements });
    // Question marks that end a sentence (after a letter, before a space or the end) ask; the others stand for letters.
    const standing = text.replace(/(?<=[\p{L}\p{N}])\?+(?=\s|$)/gu, "");
    const questions = standing.split("?").length - 1;
    const letters = [...standing].filter((char) => !/[\s?]/u.test(char)).length;
    // Runs of them, or as many as the letters around.
    if (questions >= 3 && (/\?{2,}/u.test(standing) || questions >= letters * 0.5))
        signs.push({ kind: "question-marks", count: questions });
    return signs;
}
