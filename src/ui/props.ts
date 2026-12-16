// What the fixer element gives the interface besides the models and the words: the parts a build of its own adds.

import type { Component } from "svelte";
import type { Locale } from "$presentation";

/** What a build's part is given: the language the fixer is showing. */
export interface PartProps {
    language: Locale;
}

/** A component drawn at the end of the row of tabs: a round button, say (the `icon-button` class), and what it opens. */
export type AppButtonRowItem = Component<PartProps>;

/** A component drawn at the bottom of the fixer, in its colours (the `--mf-*` properties). */
export type AppFooter = Component<PartProps>;
