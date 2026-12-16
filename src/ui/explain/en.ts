import type { Explanation } from "./table";

export const en: Explanation = {
    list: "Guide topics",
    topics: {
        why: {
            title: "Why text breaks",
            summary: "The same bytes read by another rule",
            blocks: [
                {
                    p: "Computers store text as bytes — numbers from 0 to 255. The rule that says which bytes stand for which character is a charset (an encoding): UTF-8, EUC-KR, Shift_JIS, Windows-1252 and others.",
                },
                {
                    p: "When the program that opens a text uses a different charset from the one that saved it, the same bytes are read as different characters. Text broken this way is called mojibake, from the Japanese 文字化け.",
                },
                { examples: "Example" },
                {
                    p: "Saved in UTF-8, the é of “café” becomes two bytes. Opened in Windows-1252, which reads one character per byte, those two bytes become two characters: “Ã©”.",
                },
                {
                    p: "Garbled text can usually be turned back: make the bytes again with the charset it was wrongly read as, then read them in the charset it was written in. Bytes thrown away while reading don't come back, though — see “Text that can't come back”.",
                },
            ],
        },
        shapes: {
            title: "Finding the cause from the shape",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "The shape of garbled text hints at how it broke. The garbled shapes below are what this browser reads right now. Press “Try It” to turn one back on the Fix Text tab.",
                },
                { examples: "Shapes and causes" },
                {
                    p: "Shapes that look alike can have different causes. The Fix Text tab tries every pair of charsets, groups the pairs that give the same text, and shows the most common one as the cause.",
                },
            ],
        },
        lost: {
            title: "Text that can't come back",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD) is the character put in place of bytes that couldn't be read. The original bytes are thrown away then, so what stood there can't come back by any means.",
                },
                { examples: "Examples" },
                {
                    list: [
                        "Text written in EUC-KR, Shift_JIS or GBK and read as UTF-8 turns almost entirely into �.",
                        "占쏙옙, 锟斤拷 and 鐃緒申 are text holding � that was saved as UTF-8 and read as EUC-KR, GBK or EUC-JP. The original characters were gone before that.",
                        "??? — characters the charset didn't have became question marks when the text was saved. Only the question marks remain, so the originals can't be known.",
                        "When only part of a text became �, as with UTF-8 read as EUC-KR, only the rest comes back.",
                    ],
                },
                {
                    p: "If you still have the original file, open it on the Fix Text tab. Its bytes are untouched, so read in the right charset it comes back whole.",
                },
            ],
        },
        prevent: {
            title: "Keeping text from breaking",
            summary: "Saving as UTF-8 · CSV in Excel",
            blocks: [
                {
                    list: [
                        "Save text and files as UTF-8. Nearly every program and web page in use today reads UTF-8 by default.",
                        "If a UTF-8 CSV looks garbled in Excel, save it with a BOM at its start — Excel opens a UTF-8 CSV with a BOM as it is. Open the CSV file on the Fix Text tab and download it, and the BOM goes in.",
                        'Declare the charset of a web page with <meta charset="utf-8">.',
                        "Open files saved in old charsets (EUC-KR, Shift_JIS…) on the Fix Text tab and convert them to UTF-8, and they won't break again.",
                        "A file name made on a Mac that shows up elsewhere as ㅎㅏㄴㄱㅡㄹ isn't garbled — its letters were stored taken apart. Paste it on the Fix Text tab to put them together.",
                    ],
                },
            ],
        },
        how: {
            title: "What this tool does",
            summary: "Read every pair, rank by score",
            blocks: [
                {
                    p: "It turns the pasted text back into the bytes of each of the {read} charsets it may have been read as, and reads those bytes again in each of the {written} charsets they may have been written in: every charset browsers read, and IBM437, which zip file names were written in.",
                },
                {
                    p: "Each reading gets a score for how much it looks like real writing — whether the kind of letter changes inside a word, whether the letters are the chosen language's, whether it has runs of characters seen only in garbled text, how many characters were lost — and they are ranked. Scores aren't shown; the first candidate is called “Most likely” only when it is clearly ahead of the others.",
                },
                {
                    list: [
                        "Text garbled twice or three times is undone a layer at a time.",
                        "Invisible characters dropped when garbled text is copied, characters turned into spaces, and the escape characters missing from ISO-2022-JP are put back.",
                        "In charsets where more than one byte sequence reads as the same character (Shift_JIS, Big5…), every sequence is tried.",
                        "Letters stored taken apart (NFD) are put together.",
                        "Text that isn't garbled is left as it is, with “This text doesn't look garbled.”",
                    ],
                },
                {
                    p: "Your text and files are handled on this device only. Nothing is sent anywhere or kept on this device. All that is kept is your settings: the original language, the BOM and the last tab.",
                },
            ],
        },
    },
    shapes: {
        accent: "Ã or Â before a Latin letter — European languages with accents",
        korean: "Latin letters with ì, ë, í and symbols — Korean",
        japanese: "Latin letters with æ, ã, è and symbols — Japanese or Chinese",
        russian: "Ð and Ñ taking turns — Cyrillic, as in Russian",
        "korean-legacy": "Short Latin letters and symbols (Ç, Ñ, ±, Û) — Korean in an old charset",
        "japanese-legacy": "Latin letters with quotes and symbols — Japanese in an old charset",
        "russian-legacy": "Only small Latin letters with accents — Russian in an old charset",
        "japanese-sjis": "Rare kanji such as 縺 and 繧 with half-width kana — Japanese in UTF-8",
        "chinese-gbk": "Chinese characters and kana that make no sense — Chinese in UTF-8",
        "korean-euckr": "Strange hanja and Hangul mixed with � — Korean in UTF-8, partly recoverable",
        "lost-utf8": "Almost all � — old-charset text read as UTF-8",
        "lost-pair": "占쏙옙 — characters already lost, saved again",
    },
    original: "Original",
    garbled: "Garbled",
    cause: "Cause",
    tryIt: "Try It",
};
