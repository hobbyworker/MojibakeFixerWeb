<!--
    The explanations: the list of topics — beside the page when there is room, a drop-down above it when not — and the
    topic chosen: its paragraphs, lists and examples. An example shows the text, how this browser reads it garbled, the
    garbling and what its shape looks like, and a button that tries it on the fixing tab. Which topic is the
    explanations model's; the words are the language's, loaded with the tab.
-->
<script lang="ts">
    import { charsetLabel, READ_SIDE, TOPICS, WRITE_SIDE, type ExplainModel, type TabsModel } from "$presentation";
    import type { Explanation } from "./explain/table";
    import { fill } from "./format";
    import { languageTag } from "./labels";
    import type { Words } from "./words.svelte";

    let {
        explain,
        tabs,
        words,
        table,
    }: { explain: ExplainModel; tabs: TabsModel<File>; words: Words; table: Explanation | null } = $props();

    const view = $derived($explain);
    const counts = $derived({ read: words.number(READ_SIDE.length), written: words.number(WRITE_SIDE.length) });

    function chosen(value: string): void {
        const topic = TOPICS.find((each) => each === value);
        if (topic) explain.show(topic);
    }

    let page: HTMLElement | undefined = $state();
    // Each asking shows the page from its top — scrolled to, when its top is above the window.
    $effect(() => {
        void view.asked;
        if (!page || page.getBoundingClientRect().top >= 0) return;
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        page.scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" });
    });
</script>

{#if table}
    {@const topic = table.topics[view.topic]}
    <div class="explain">
        <nav class="list" aria-label={table.list}>
            <ul>
                {#each TOPICS as each (each)}
                    <li>
                        <button
                            type="button"
                            class="entry"
                            aria-current={view.topic === each ? "page" : undefined}
                            onclick={() => explain.show(each)}
                        >
                            <span class="name">{table.topics[each].title}</span>
                            <span class="what">{table.topics[each].summary}</span>
                        </button>
                    </li>
                {/each}
            </ul>
        </nav>
        <select
            class="narrow"
            aria-label={table.list}
            value={view.topic}
            onchange={(event) => chosen(event.currentTarget.value)}
        >
            {#each TOPICS as each (each)}
                <option value={each}>{table.topics[each].title}</option>
            {/each}
        </select>
        <article class="page" bind:this={page}>
            <h2>{topic.title}</h2>
            {#each topic.blocks as block, index (index)}
                {#if "p" in block}
                    <p>{fill(block.p, counts)}</p>
                {:else if "list" in block}
                    <ul class="points">
                        {#each block.list as item, at (at)}<li>{fill(item, counts)}</li>{/each}
                    </ul>
                {:else if view.examples.length > 0}
                    <section class="examples" aria-label={block.examples}>
                        <ul>
                            {#each view.examples as example (example.id)}
                                <li class="example">
                                    <p class="pair">
                                        <span class="hidden">{table.original}:</span>
                                        <span class="original" lang={languageTag(example.language)}>
                                            {example.text}
                                        </span>
                                        <span class="arrow" aria-hidden="true">→</span>
                                        <span class="hidden">{table.garbled}:</span>
                                        <span class="garbled" dir="auto">{example.garbled ?? "…"}</span>
                                    </p>
                                    <p class="cause">
                                        <span class="hidden">{table.cause}:</span>
                                        <span class="charsets">
                                            <span class="charset">{charsetLabel(example.written)}</span>
                                            <span aria-hidden="true">→</span>
                                            <span class="charset">{charsetLabel(example.read)}</span>
                                        </span>
                                        <span class="shape">{table.shapes[example.id]}</span>
                                    </p>
                                    <button
                                        type="button"
                                        class="try"
                                        disabled={example.garbled === null}
                                        onclick={() => tabs.tryExample(example.id)}
                                    >
                                        {table.tryIt}
                                    </button>
                                </li>
                            {/each}
                        </ul>
                    </section>
                {/if}
            {/each}
        </article>
    </div>
{/if}

<style>
    .explain {
        display: grid;
        grid-template-columns: minmax(10em, 15em) minmax(0, 1fr);
        align-items: start;
        gap: 24px;
    }
    .list {
        position: sticky;
        inset-block-start: 8px;
    }
    .list ul {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2px;
        margin: 0;
        padding: 0;
        list-style: none;
    }
    /* Each rule on a button or the drop-down starts at .explain, to be stronger than the tool's rule for every button
       and field. */
    .explain .entry {
        display: grid;
        box-sizing: border-box;
        width: 100%;
        padding-block: 5px;
        padding-inline: 10px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: inherit;
        text-align: start;
        font-size: 0.94em;
        cursor: pointer;
    }
    .explain .entry:hover {
        background: var(--mf-tint);
    }
    .explain .entry[aria-current="page"] {
        background: color-mix(in srgb, var(--mf-accent) 14%, transparent);
        color: var(--mf-accent);
        font-weight: 600;
    }
    .entry .what {
        min-width: 0;
        overflow: hidden;
        color: var(--mf-dim);
        font-size: 0.86em;
        font-weight: normal;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .explain .narrow {
        display: none;
        box-sizing: border-box;
        width: 100%;
        padding-block: 7px;
        padding-inline: 10px;
    }
    /* A word with no place to break breaks anywhere rather than widen the page. */
    .page {
        display: grid;
        gap: 12px;
        min-width: 0;
        overflow-wrap: anywhere;
    }
    h2 {
        margin: 0;
        font-size: 1.35em;
        line-height: 1.3;
    }
    .points {
        display: grid;
        gap: 6px;
        margin: 0;
        padding-inline-start: 1.3em;
    }
    /* An example: the text and how it reads garbled, then the garbling and what its shape looks like; the button that
       tries it at the end. */
    .examples ul {
        display: grid;
        margin: 0;
        padding: 0;
        border: 1px solid var(--mf-line);
        border-radius: 10px;
        list-style: none;
    }
    .example {
        display: grid;
        grid-template-columns: minmax(0, 1fr) max-content;
        grid-template-areas:
            "pair try"
            "cause try";
        gap: 2px 12px;
        padding: 10px 12px;
    }
    .example + .example {
        border-block-start: 1px solid var(--mf-line);
    }
    .pair {
        grid-area: pair;
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0 8px;
    }
    .original {
        font-weight: 600;
    }
    .arrow {
        color: var(--mf-dim);
    }
    .garbled {
        font-family: var(--mf-mono);
        unicode-bidi: plaintext;
    }
    .cause {
        grid-area: cause;
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0 10px;
        color: var(--mf-dim);
        font-size: 0.86em;
    }
    .charsets {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 0 4px;
        color: var(--mf-fg);
        font-weight: 600;
    }
    /* A charset's name is not broken. */
    .charset {
        white-space: nowrap;
    }
    .explain .try {
        grid-area: try;
        align-self: center;
        padding: 2px 10px;
        font-size: 0.88em;
    }
    /* Narrow: the drop-down above the page in place of the list beside it; each example a card of its own. */
    @container (width < 640px) {
        .explain {
            grid-template-columns: minmax(0, 1fr);
            gap: 14px;
        }
        .list {
            display: none;
        }
        .explain .narrow {
            display: block;
        }
    }
</style>
