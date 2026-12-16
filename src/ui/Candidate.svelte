<!--
    One candidate: what the text was, how it was garbled — a sentence a garbling, with the other ways to the same text
    folded under it — what was lost or put back, and the button that copies it whole.
-->
<script lang="ts">
    import { SHOWN_CHARACTERS, type CandidateView } from "$presentation";
    import CopyIcon from "./CopyIcon.svelte";
    import { causeSentences, causeTags } from "./labels";
    import type { Words } from "./words.svelte";

    let {
        candidate,
        words,
        likeliest = false,
        copy,
    }: { candidate: CandidateView; words: Words; likeliest?: boolean; copy: () => void } = $props();

    const t = $derived(words.t.bind(words));
    const count = (value: number) => words.number(value);
    const sentences = $derived(causeSentences(candidate.cause, t));
    const tags = $derived(causeTags(candidate.cause, candidate.lost, t, count));
    const copyLabel = $derived(candidate.rank > 0 ? t("copyRank", { rank: candidate.rank }) : t("copy"));
</script>

<article class="candidate" class:likeliest aria-label={likeliest ? t("likeliest") : undefined}>
    <div class="head">
        {#if candidate.rank > 0}<span class="rank" aria-hidden="true">{count(candidate.rank)}</span>{/if}
        {#if likeliest}<span class="badge">{t("likeliest")}</span>{/if}
        {#each tags as tag (tag.text)}
            <span class="tag" class:caution={tag.caution}>{tag.text}</span>
        {/each}
        <button
            type="button"
            class="icon-button copy"
            class:copied={candidate.copied}
            aria-label={candidate.copied ? t("copied") : copyLabel}
            data-hint={candidate.copied ? t("copied") : copyLabel}
            disabled={!candidate.current}
            onclick={copy}
        >
            <CopyIcon copied={candidate.copied} />
        </button>
    </div>
    <p class="text" dir={candidate.direction}>{candidate.text}</p>
    {#if candidate.cut}<p class="note dim">{t("cut", { count: count(SHOWN_CHARACTERS) })}</p>{/if}
    <div class="cause dim">
        {#each sentences as sentence, index (index)}<p>{sentence}</p>{/each}
        {#if candidate.alike.length > 0}
            <details>
                <summary>{t("alike", { count: count(candidate.alike.length) })}</summary>
                <ul>
                    {#each candidate.alike as cause, index (index)}
                        <li>{causeSentences(cause, t).join(" ")}</li>
                    {/each}
                </ul>
            </details>
        {/if}
    </div>
</article>

<style>
    .candidate {
        display: grid;
        gap: 6px;
        min-width: 0;
        padding: 10px 12px;
        border: 1px solid var(--mf-line);
        border-radius: 10px;
        background: var(--mf-field);
    }
    .candidate.likeliest {
        border-color: var(--mf-accent);
        box-shadow: 0 0 0 1px var(--mf-accent);
    }
    .head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        min-width: 0;
    }
    .copy {
        margin-inline-start: auto;
    }
    .rank {
        display: inline-grid;
        place-items: center;
        min-width: 1.6em;
        height: 1.6em;
        border-radius: 50%;
        background: var(--mf-tint);
        color: var(--mf-dim);
        font-size: 0.85em;
        font-variant-numeric: tabular-nums;
    }
    .badge {
        padding: 1px 8px;
        border-radius: 999px;
        background: var(--mf-accent);
        color: var(--mf-on-accent);
        font-size: 0.8em;
        font-weight: 600;
    }
    .tag {
        padding: 1px 8px;
        border-radius: 999px;
        background: var(--mf-tint);
        color: var(--mf-dim);
        font-size: 0.8em;
    }
    .tag.caution {
        background: var(--mf-caution-tint);
        color: var(--mf-caution);
    }
    .candidate .text {
        font-size: 1.05em;
    }
    .note,
    .cause {
        font-size: 0.86em;
    }
    .cause {
        display: grid;
        gap: 2px;
    }
    details summary {
        cursor: pointer;
        width: fit-content;
    }
    details ul {
        margin: 4px 0 0;
        padding-inline-start: 1.2em;
    }
</style>
