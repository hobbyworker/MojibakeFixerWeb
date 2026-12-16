// What happened, for a page that counts it — the events the fixer sends out. Kinds, charsets and numbers, never a text
// pasted, a result, a file's name or what is in it.

import type {
    BomSetting,
    CharsetId,
    FileVerdict,
    LanguageChoice,
    LanguageSetting,
    ManualFailure,
    Tab,
    Verdict,
} from "$domain";
import type { ExampleId, TopicId } from "./explain-model";

/** A yes or no, as counted. */
export type Flag = "true" | "false";

/** How large a file was, in steps a thousand-fold apart — never its size itself. */
export type SizeGroup = "under_100kb" | "under_1mb" | "under_10mb" | "over_10mb";

/** What became of a file taken: the charset found as the detector judged it, or why it was not read. */
export type FileResult = FileVerdict | "too_large" | "unreadable";

export type FixerEvent =
    /**
     * A text was searched, once it stayed the same a moment. `count` is how many candidates came of it; `written` and
     * `read` the first one's most usual garbling ("none" for none), `layers` how many garblings it undid; `language`
     * the language the text was taken to be in. The same text in the same language is not counted twice in a row.
     */
    | {
          readonly type: "fix";
          readonly verdict: Verdict;
          readonly count: number;
          readonly written: CharsetId | "none";
          readonly read: CharsetId | "none";
          readonly layers: number;
          readonly language: LanguageChoice;
      }
    /** A candidate was copied — `rank` 1 the first — or the result of charsets chosen by hand (`rank` 0). */
    | { readonly type: "copy"; readonly source: "candidate" | "manual"; readonly rank: number }
    /** Charsets were chosen by hand, and what came of them. */
    | {
          readonly type: "manual";
          readonly written: CharsetId;
          readonly read: CharsetId;
          readonly result: "ok" | ManualFailure["kind"];
      }
    /** A file was taken: what its charset was found to be (`charset` the first reading, "none" for none). */
    | {
          readonly type: "file";
          readonly result: FileResult;
          readonly charset: CharsetId | "none";
          readonly size: SizeGroup;
      }
    /** Another charset was chosen for the file than the one found first. */
    | { readonly type: "charset"; readonly charset: CharsetId }
    /** The file was saved as UTF-8 — read in `charset`, with a byte order mark or not. */
    | { readonly type: "download"; readonly charset: CharsetId; readonly bom: Flag }
    /** A setting was changed: the language texts are taken to be in, or the byte order mark of saved files. */
    | { readonly type: "setting"; readonly setting: "language"; readonly value: LanguageSetting }
    | { readonly type: "setting"; readonly setting: "bom"; readonly value: BomSetting }
    /** A tab was chosen. */
    | { readonly type: "tab"; readonly tab: Tab }
    /** A topic of the explanations was opened. */
    | { readonly type: "explain"; readonly topic: TopicId }
    /** An example of the explanations was tried on the fixing tab. */
    | { readonly type: "example"; readonly example: ExampleId };

/** The group of a file of `size` bytes. */
export function sizeGroupOf(size: number): SizeGroup {
    return size < 100_000
        ? "under_100kb"
        : size < 1_000_000
          ? "under_1mb"
          : size <= 10_000_000
            ? "under_10mb"
            : "over_10mb";
}
