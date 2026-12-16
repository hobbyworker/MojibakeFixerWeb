// What the explanations in one language hold: each topic — its title, a line for the list, and its paragraphs, lists
// and the place its examples are drawn — what each example's garbling looks like, and the words around the examples.
// The Korean is the draft; English is made from it. A number the fixer knows (how many charsets it reads) is a
// placeholder the page fills.

import type { ExampleId, TopicId } from "$presentation";

/** A part of a topic: a paragraph, a list, or the place the topic's examples are drawn. */
export type Block = { readonly p: string } | { readonly list: readonly string[] } | { readonly examples: string };

export interface Topic {
    readonly title: string;
    /** Under the title in the list of topics. */
    readonly summary: string;
    readonly blocks: readonly Block[];
}

export interface Explanation {
    /** The list of topics, for a screen reader. */
    readonly list: string;
    readonly topics: Readonly<Record<TopicId, Topic>>;
    /** What each example's garbling looks like. */
    readonly shapes: Readonly<Record<ExampleId, string>>;
    readonly original: string;
    readonly garbled: string;
    readonly cause: string;
    /** The button that tries an example on the fixing tab. */
    readonly tryIt: string;
}
