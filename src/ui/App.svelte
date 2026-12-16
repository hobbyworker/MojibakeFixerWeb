<!--
    The mojibake fixer: two tabs — fixing a text or a file (Fix.svelte, the file's results File.svelte) and the
    explanations (Explain.svelte). It draws what the models hold and tells them what the user did; its words are the
    language's (words.svelte.ts). A file dropped anywhere on it goes in the fixing tab's box, which says so while the
    file is dragged over. A build of its own adds a
    part at the end of the row of tabs (`buttonRowItem`) and at the bottom (`footer`), drawn in the same colours.
-->
<script lang="ts">
    import type { ExplainModel, FileModel, FixModel, Tab, TabsModel } from "$presentation";
    import { dropFiles } from "./drop";
    import Explain from "./Explain.svelte";
    import { Explanations } from "./explanations.svelte";
    import Fix from "./Fix.svelte";
    import { hints } from "./hints";
    import { TAB_WORD } from "./labels";
    import type { AppButtonRowItem, AppFooter } from "./props";
    import type { WordKey, Words } from "./words.svelte";

    let {
        fix,
        file,
        explain,
        tabs,
        words,
        buttonRowItem: ButtonRowItem = null,
        footer: Footer = null,
    }: {
        fix: FixModel;
        file: FileModel<File>;
        explain: ExplainModel;
        tabs: TabsModel<File>;
        words: Words;
        buttonRowItem?: AppButtonRowItem | null;
        footer?: AppFooter | null;
    } = $props();

    const tab: Tab = $derived($tabs.tab);
    const t = (key: WordKey) => words.t(key);
    let tabList: HTMLElement | undefined = $state();
    let dragging = $state(false);

    const TABS = $derived($tabs.tabs);

    // The explanations are loaded the first time they are shown, in the language shown.
    const explanations = new Explanations();
    $effect(() => {
        if (tab === "explain") void explanations.show(words.language);
    });

    /** Arrow keys (the other way round right to left), Home and End move between the tabs — the WAI-ARIA tabs. */
    function tabKey(event: KeyboardEvent, index: number): void {
        const last = TABS.length - 1;
        const forward = words.rightToLeft ? "ArrowLeft" : "ArrowRight";
        const back = words.rightToLeft ? "ArrowRight" : "ArrowLeft";
        const to =
            event.key === forward
                ? (index + 1) % TABS.length
                : event.key === back
                  ? (index + last) % TABS.length
                  : event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? last
                      : -1;
        if (to < 0) return;
        event.preventDefault();
        const chosen = TABS[to]!;
        tabs.choose(chosen);
        tabList?.querySelector<HTMLButtonElement>(`#mf-tab-${chosen}`)?.focus();
    }

    const takeDrop = dropFiles(
        () => $tabs.takesFiles,
        (dropped) => tabs.takeFile(dropped),
        (on) => (dragging = on),
    );
</script>

{#if words.ready}
    <section
        class="mf"
        lang={words.language}
        dir={words.rightToLeft ? "rtl" : "ltr"}
        {@attach hints}
        {@attach takeDrop}
    >
        <div class="bar">
            <div class="tabs" role="tablist" aria-label={t("tabsLabel")} bind:this={tabList}>
                {#each TABS as each, index (each)}
                    <button
                        type="button"
                        role="tab"
                        id="mf-tab-{each}"
                        aria-selected={tab === each}
                        aria-controls="mf-panel"
                        tabindex={tab === each ? 0 : -1}
                        data-label={t(TAB_WORD[each])}
                        onclick={() => tabs.choose(each)}
                        onkeydown={(event) => tabKey(event, index)}
                    >
                        {t(TAB_WORD[each])}
                    </button>
                {/each}
            </div>
            {#if ButtonRowItem}<span class="bar-item"><ButtonRowItem language={words.language} /></span>{/if}
        </div>
        <div class="panel" id="mf-panel" role="tabpanel" aria-labelledby="mf-tab-{tab}">
            {#if tab === "fix"}
                <Fix {fix} {file} {explain} {tabs} {words} dropping={dragging} />
            {:else}
                <Explain {explain} {tabs} {words} table={explanations.table} />
            {/if}
        </div>
        {#if Footer}<Footer language={words.language} />{/if}
    </section>
{/if}

<style>
    /* Light or dark is the CSS colour scheme the page gives the element — `mojibake-fixer { color-scheme: inherit; }`
       passes the page's on — and else the device's setting. */
    :global(:host) {
        display: block;
        color-scheme: light dark;
    }
    /* The colours, for the fixer and the parts a build adds (they read the same properties). */
    .mf {
        --mf-fg: light-dark(#1d1d1f, #f5f5f7);
        --mf-dim: light-dark(#6e6e73, #a1a1a6);
        --mf-line: light-dark(#d2d2d7, #424245);
        --mf-tint: light-dark(#f5f5f7, #1c1c1e);
        --mf-raised: light-dark(#ffffff, #2c2c2e);
        --mf-field: light-dark(#ffffff, #1c1c1e);
        --mf-accent: light-dark(#0071e3, #2997ff);
        --mf-on-accent: light-dark(#ffffff, #0b0b0c);
        --mf-ok: light-dark(#1a7f37, #3fb950);
        --mf-problem: light-dark(#c42b1c, #ff6b5b);
        --mf-caution: light-dark(#b45309, #ffb340);
        --mf-caution-tint: light-dark(#fff4e0, rgb(255 159 10 / 0.14));
        --mf-shadow-raised: 0 8px 28px light-dark(rgb(0 0 0 / 0.14), rgb(0 0 0 / 0.5));
        --mf-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
        container-type: inline-size;
        position: relative;
        display: grid;
        gap: 14px;
        color: var(--mf-fg);
        font: inherit;
        line-height: 1.6;
        text-align: start;
    }
    /* A browser without light-dark(): the light colours. */
    @supports not (color: light-dark(#000, #fff)) {
        .mf {
            --mf-fg: #1d1d1f;
            --mf-dim: #6e6e73;
            --mf-line: #d2d2d7;
            --mf-tint: #f5f5f7;
            --mf-raised: #ffffff;
            --mf-field: #ffffff;
            --mf-accent: #0071e3;
            --mf-on-accent: #ffffff;
            --mf-ok: #1a7f37;
            --mf-problem: #c42b1c;
            --mf-caution: #b45309;
            --mf-caution-tint: #fff4e0;
            --mf-shadow-raised: 0 8px 28px rgb(0 0 0 / 0.14);
        }
    }
    /* A control's hint (hints.ts): drawn by the script, so styled from here; a moment after the mouse rests, at once for
       the keyboard. */
    .mf :global(.mf-hint) {
        position: absolute;
        z-index: 10;
        box-sizing: border-box;
        width: max-content;
        max-width: min(18rem, 100%);
        padding: 5px 9px;
        border-radius: 7px;
        background: var(--mf-fg);
        color: var(--mf-field);
        font-size: 0.8em;
        font-weight: 400;
        line-height: 1.4;
        white-space: normal;
        overflow-wrap: anywhere;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.12s;
    }
    .mf :global(.mf-hint.shown) {
        opacity: 1;
        transition-delay: 0.35s;
    }
    .mf :global(.mf-hint.now.shown) {
        transition-delay: 0s;
    }
    @media (prefers-reduced-motion: reduce) {
        .mf :global(.mf-hint) {
            transition: none;
        }
    }
    .mf:lang(ko) {
        word-break: keep-all;
    }
    .mf :global(p) {
        margin: 0;
    }
    .mf :global(button),
    .mf :global(input),
    .mf :global(select),
    .mf :global(textarea) {
        font: inherit;
        color: inherit;
    }
    .mf :global(button) {
        padding: 5px 14px;
        border-radius: 8px;
        border: 1px solid var(--mf-line);
        background: var(--mf-field);
        cursor: pointer;
        white-space: normal;
    }
    .mf :global(button:disabled) {
        opacity: 0.5;
        cursor: default;
    }
    .mf :global(button.primary) {
        border-color: var(--mf-accent);
        background: var(--mf-accent);
        color: var(--mf-on-accent);
        font-weight: 600;
    }
    .mf :global(button.link) {
        padding: 0;
        border: 0;
        background: none;
        color: var(--mf-accent);
        text-decoration: underline;
        text-underline-offset: 2px;
    }
    .mf :global(button.copied) {
        border-color: var(--mf-ok);
        color: var(--mf-ok);
    }
    .mf :global(select) {
        box-sizing: border-box;
        min-width: 0;
        max-width: 100%;
        padding: 4px 8px;
        border: 1px solid var(--mf-line);
        border-radius: 8px;
        background: var(--mf-field);
    }
    .mf :global(:focus-visible) {
        outline: 2px solid var(--mf-accent);
        outline-offset: 2px;
    }
    /* A round button — the copy buttons, and the trigger a build's part draws with this class. */
    :global(.icon-button) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 34px;
        height: 34px;
        padding: 0;
        border: 1px solid var(--mf-line);
        border-radius: 50%;
        background: var(--mf-field);
        color: var(--mf-fg);
        cursor: pointer;
    }
    :global(.icon-button svg) {
        width: 16px;
        height: 16px;
    }
    .mf :global(.icon-button) {
        padding: 0;
        border-radius: 50%;
    }
    .mf :global(.icon-button.copied) {
        border-color: var(--mf-ok);
        color: var(--mf-ok);
    }
    .mf :global(.toolbar) {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 16px;
    }
    .mf :global(.field) {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        min-width: 0;
        max-width: 100%;
    }
    .mf :global(.end) {
        margin-inline-start: auto;
    }
    .mf :global(.dim) {
        color: var(--mf-dim);
    }
    .mf :global(.problem) {
        color: var(--mf-problem);
    }
    /* A notice: what the result means — a caution when something is lost or unclear. */
    .mf :global(.notice) {
        padding: 8px 12px;
        border-radius: 8px;
        background: var(--mf-tint);
        font-size: 0.94em;
    }
    .mf :global(.notice.caution) {
        background: var(--mf-caution-tint);
        color: var(--mf-fg);
    }
    /* A text as it was, or as it reads: kept whole, its lines as they are, and never wider than the room. */
    .mf :global(.text) {
        margin: 0;
        font: inherit;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        unicode-bidi: plaintext;
    }
    .mf :global(.empty) {
        padding: 18px 4px;
        color: var(--mf-dim);
        font-size: 0.9em;
        text-align: center;
    }
    /* Read aloud, not shown. */
    .mf :global(.hidden) {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }
    .bar {
        display: flex;
        align-items: center;
        gap: 8px;
        border-block-end: 1px solid var(--mf-line);
    }
    .bar-item {
        display: inline-flex;
        margin-inline-start: auto;
    }
    /* The tabs, as the other tools of the blog draw them: each as wide as its name in bold, so choosing one does
       not move the others. */
    .tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        min-width: 0;
    }
    .tabs [role="tab"] {
        display: inline-grid;
        justify-items: center;
        min-width: 0;
        overflow-wrap: anywhere;
        margin-block-end: -1px;
        padding: 8px 16px;
        border: 0;
        border-block-end: 2px solid transparent;
        border-radius: 0;
        background: none;
        color: var(--mf-dim);
    }
    .tabs [role="tab"]::after {
        content: attr(data-label);
        height: 0;
        overflow: hidden;
        font-weight: 700;
        visibility: hidden;
    }
    .tabs [role="tab"]:hover {
        color: var(--mf-fg);
    }
    .tabs [role="tab"][aria-selected="true"] {
        border-block-end-color: var(--mf-accent);
        color: var(--mf-fg);
        font-weight: 700;
    }
    .panel {
        display: grid;
        min-width: 0;
    }
    @container (width < 480px) {
        .tabs [role="tab"] {
            padding-inline: 10px;
        }
        .mf :global(.end) {
            margin-inline-start: 0;
        }
        /* A select is as wide as its longest option, and a narrow column must not follow it: a field takes the row and
           its select what the row has left. */
        .mf :global(.field) {
            display: flex;
            inline-size: 100%;
        }
        .mf :global(.field select) {
            flex: 1 1 0;
            inline-size: 0;
            min-inline-size: 8em;
        }
    }
</style>
