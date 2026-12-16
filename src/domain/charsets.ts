// The charsets: every one a browser reads (the WHATWG Encoding standard's list), and IBM437, which zip file names were
// written in and which no browser reads. Text goes wrong when bytes written in one are read in another; it comes back
// by turning the text into the bytes of the one it was read in and reading those in the one it was written in.

/** How a charset turns characters into bytes — which decides how its table is made. */
export type CharsetKind = "unicode" | "multi" | "single" | "stateful";

export const CHARSETS = [
    { id: "utf-8", label: "UTF-8", kind: "unicode" },
    { id: "utf-16le", label: "UTF-16LE", kind: "unicode" },
    { id: "utf-16be", label: "UTF-16BE", kind: "unicode" },
    { id: "euc-kr", label: "EUC-KR", kind: "multi" },
    { id: "shift_jis", label: "Shift_JIS", kind: "multi" },
    { id: "euc-jp", label: "EUC-JP", kind: "multi" },
    { id: "iso-2022-jp", label: "ISO-2022-JP", kind: "stateful" },
    { id: "gbk", label: "GBK", kind: "multi" },
    { id: "big5", label: "Big5", kind: "multi" },
    { id: "windows-1252", label: "Windows-1252", kind: "single" },
    { id: "windows-1250", label: "Windows-1250", kind: "single" },
    { id: "windows-1251", label: "Windows-1251", kind: "single" },
    { id: "windows-1253", label: "Windows-1253", kind: "single" },
    { id: "windows-1254", label: "Windows-1254", kind: "single" },
    { id: "windows-1255", label: "Windows-1255", kind: "single" },
    { id: "windows-1256", label: "Windows-1256", kind: "single" },
    { id: "windows-1257", label: "Windows-1257", kind: "single" },
    { id: "windows-1258", label: "Windows-1258", kind: "single" },
    { id: "windows-874", label: "Windows-874", kind: "single" },
    { id: "macintosh", label: "Mac OS Roman", kind: "single" },
    { id: "x-mac-cyrillic", label: "Mac OS Cyrillic", kind: "single" },
    { id: "koi8-r", label: "KOI8-R", kind: "single" },
    { id: "koi8-u", label: "KOI8-U", kind: "single" },
    { id: "ibm866", label: "IBM866", kind: "single" },
    { id: "ibm437", label: "IBM437", kind: "single" },
    { id: "iso-8859-2", label: "ISO-8859-2", kind: "single" },
    { id: "iso-8859-3", label: "ISO-8859-3", kind: "single" },
    { id: "iso-8859-4", label: "ISO-8859-4", kind: "single" },
    { id: "iso-8859-5", label: "ISO-8859-5", kind: "single" },
    { id: "iso-8859-6", label: "ISO-8859-6", kind: "single" },
    { id: "iso-8859-7", label: "ISO-8859-7", kind: "single" },
    { id: "iso-8859-8", label: "ISO-8859-8", kind: "single" },
    { id: "iso-8859-10", label: "ISO-8859-10", kind: "single" },
    { id: "iso-8859-13", label: "ISO-8859-13", kind: "single" },
    { id: "iso-8859-14", label: "ISO-8859-14", kind: "single" },
    { id: "iso-8859-15", label: "ISO-8859-15", kind: "single" },
    { id: "iso-8859-16", label: "ISO-8859-16", kind: "single" },
] as const satisfies readonly { id: string; label: string; kind: CharsetKind }[];

export type CharsetId = (typeof CHARSETS)[number]["id"];

/**
 * Left out, each for a reason: ISO-8859-1 is Windows-1252 in a browser, gb18030 reads exactly as GBK, ISO-8859-8-I has
 * ISO-8859-8's bytes (it differs only in direction), and x-user-defined, replacement and the ISO-2022 charsets other
 * than ISO-2022-JP are no one's text.
 */
export const CHARSET_IDS: readonly CharsetId[] = CHARSETS.map((each) => each.id);

const BY_ID: ReadonlyMap<string, (typeof CHARSETS)[number]> = new Map(CHARSETS.map((each) => [each.id, each]));

export function isCharsetId(value: string): value is CharsetId {
    return BY_ID.has(value);
}

export function charsetLabel(id: CharsetId): string {
    return BY_ID.get(id)!.label;
}

export function charsetKind(id: CharsetId): CharsetKind {
    return BY_ID.get(id)!.kind;
}

/**
 * The charsets a text can be turned back into bytes from — every one but ISO-2022-JP, whose bytes depend on the
 * escape sequences before them, so a character alone has none of its own.
 */
export const READ_SIDE: readonly CharsetId[] = CHARSET_IDS.filter((id) => charsetKind(id) !== "stateful");

/** The charsets bytes can be read back in — every one. */
export const WRITE_SIDE: readonly CharsetId[] = CHARSET_IDS;

/** ASCII reads as itself in all of them but UTF-16. */
export function kindOf(id: CharsetId): CharsetKind {
    return BY_ID.get(id)!.kind;
}

export function keepsAscii(id: CharsetId): boolean {
    return id !== "utf-16le" && id !== "utf-16be";
}
