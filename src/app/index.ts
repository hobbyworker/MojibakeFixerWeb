// For a build that extends the mojibake fixer, and for a page that counts what happens. Importing this module defines
// nothing; main.ts is the module that does.

export { defineMojibakeFixer, MojibakeFixerElement } from "./element";
export { EVENT, TAG } from "./names";
export type { AppButtonRowItem, AppFooter, PartProps } from "$ui";
export { isRightToLeft, LOCALES } from "$presentation";
export type { FixerEvent, Locale } from "$presentation";
