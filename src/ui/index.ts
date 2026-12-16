// The interface: Svelte components that draw the presentation's state, and the words they draw it in.

export { counted, fileSize, fill, isolated, leftToRightRuns, runsIsolatedIn, withoutIsolates } from "./format";
export { byName, causeSentences, causeTags, charsetName, languageName, languageTag, type Tag } from "./labels";
export type { AppButtonRowItem, AppFooter, PartProps } from "./props";
export { showApp, type AppParts } from "./show";
export { Words, type WordKey } from "./words.svelte";
