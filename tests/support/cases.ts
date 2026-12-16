// Garbled texts made the way they go wrong: a sentence written in one charset and read in another. The sentences and the
// pairs are the experiment that came before the code (sixteen languages, forty-five garblings).

import { Tables, type CharsetId, type Decoder, type Language } from "$domain";

export const SENTENCES = {
    ko: "안녕하세요. 한글이 깨져 보입니다.",
    ja: "文字化けしたテキストを元に戻します。",
    "zh-hans": "你好，这是一段乱码测试文字。",
    "zh-hant": "你好，這是一段亂碼測試文字。",
    ru: "Привет, это проверка кодировки.",
    fr: "Le café est déjà fermé à midi.",
    de: "Die Größe der Tür ist ungewöhnlich.",
    pl: "Zażółć gęślą jaźń.",
    tr: "Şişli’de çağdaş öğrenci.",
    th: "สวัสดีครับ ภาษาไทย",
    ar: "مرحبا بالعالم",
    vi: "Tiếng Việt có nhiều dấu.",
    hi: "नमस्ते दुनिया",
    el: "Καλημέρα κόσμε",
    he: "שלום עולם",
    en: "It’s a “quoted” word — done.",
} as const;

export type Sentence = keyof typeof SENTENCES;

export const CASES: readonly (readonly [Sentence, CharsetId, CharsetId])[] = [
    ["ko", "utf-8", "windows-1252"],
    ["ko", "euc-kr", "windows-1252"],
    ["ko", "utf-8", "euc-kr"],
    ["ko", "euc-kr", "utf-8"],
    ["ko", "euc-kr", "shift_jis"],
    ["ko", "euc-kr", "gbk"],
    ["ja", "utf-8", "windows-1252"],
    ["ja", "shift_jis", "windows-1252"],
    ["ja", "utf-8", "shift_jis"],
    ["ja", "shift_jis", "utf-8"],
    ["ja", "euc-jp", "shift_jis"],
    ["ja", "shift_jis", "euc-jp"],
    ["ja", "euc-jp", "windows-1252"],
    ["zh-hans", "utf-8", "windows-1252"],
    ["zh-hans", "gbk", "windows-1252"],
    ["zh-hans", "utf-8", "gbk"],
    ["zh-hans", "gbk", "utf-8"],
    ["zh-hant", "big5", "windows-1252"],
    ["zh-hant", "big5", "gbk"],
    ["zh-hant", "utf-8", "big5"],
    ["ru", "utf-8", "windows-1252"],
    ["ru", "utf-8", "windows-1251"],
    ["ru", "windows-1251", "koi8-r"],
    ["ru", "koi8-r", "windows-1251"],
    ["ru", "windows-1251", "windows-1252"],
    ["ru", "ibm866", "windows-1251"],
    ["fr", "utf-8", "windows-1252"],
    ["fr", "utf-8", "macintosh"],
    ["de", "utf-8", "windows-1252"],
    ["pl", "utf-8", "windows-1252"],
    ["pl", "windows-1250", "windows-1252"],
    ["pl", "iso-8859-2", "windows-1250"],
    ["tr", "utf-8", "windows-1252"],
    ["tr", "windows-1254", "windows-1252"],
    ["th", "utf-8", "windows-1252"],
    ["th", "windows-874", "windows-1252"],
    ["ar", "utf-8", "windows-1252"],
    ["ar", "windows-1256", "windows-1252"],
    ["vi", "utf-8", "windows-1252"],
    ["hi", "utf-8", "windows-1252"],
    ["el", "utf-8", "windows-1252"],
    ["el", "windows-1253", "windows-1252"],
    ["he", "utf-8", "windows-1252"],
    ["he", "windows-1255", "windows-1252"],
    ["en", "utf-8", "windows-1252"],
];

/** The language a sentence is in, as the tool knows them — Greek and Hebrew are none of its, so any. */
export function languageOf(sentence: Sentence): Language | "any" {
    return sentence === "el" || sentence === "he" ? "any" : sentence;
}

/** `text` written in `charset` by the tables (the usual sequence of each character); null if it has no bytes for one. */
export function bytesOf(decoder: Decoder, text: string, charset: CharsetId): Uint8Array | null {
    const encoded = new Tables(decoder).encode(text, charset);
    if (encoded.foreign > 0 || encoded.parts.includes(null)) return null;
    return Uint8Array.from(encoded.parts.flatMap((part) => [...part!]));
}

/** `text` written in `written` and read in `read`. */
export function garble(decoder: Decoder, text: string, written: CharsetId, read: CharsetId): string | null {
    const bytes = bytesOf(decoder, text, written);
    return bytes && decoder.read(read, bytes).text;
}
