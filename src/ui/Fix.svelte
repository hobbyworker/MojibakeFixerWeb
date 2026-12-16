<!--
    The fixing tab: what it does, in a line; the language the text was in, and a file to open; the box a garbled text
    is pasted in or a file dropped on — a card in its place when the text is too long for it, or when it holds a file —
    a few examples to try while it is empty; and what was found: for a text, what that means, signs of what was lost,
    the candidates (the rest folded away) and the garbling chosen by hand; for a file, what File.svelte draws.
-->
<script lang="ts">
    import { tick, untrack } from "svelte";
    import {
        charsetLabel,
        fitsTheBox,
        type CharsetId,
        type ExampleId,
        type ExplainModel,
        type FileModel,
        type FixModel,
        type LostSign,
        type ManualFailure,
        type TabsModel,
    } from "$presentation";
    import Candidate from "./Candidate.svelte";
    import FileResults from "./File.svelte";
    import { fileSize } from "./format";
    import { languageTag } from "./labels";
    import LanguageSelect from "./LanguageSelect.svelte";
    import type { WordKey, Words } from "./words.svelte";

    let {
        fix,
        file,
        explain,
        tabs,
        words,
        dropping = false,
    }: {
        fix: FixModel;
        file: FileModel<File>;
        explain: ExplainModel;
        tabs: TabsModel<File>;
        words: Words;
        /** A file is dragged over the fixer: the box says it takes it. */
        dropping?: boolean;
    } = $props();

    const view = $derived($fix);
    const fileView = $derived($file);
    const box = $derived($tabs.box);
    const tries = $derived($explain.tries);
    const t = (key: WordKey, values?: Readonly<Record<string, string | number>>) => words.t(key, values);
    const count = (value: number) => words.number(value);
    const limit = $derived(fileSize(fileView.limit, words.locale));
    let picker: HTMLInputElement | undefined = $state();
    let field: HTMLTextAreaElement | undefined = $state();

    // The box's text: what was typed, and what the model sets (an example tried, the box cleared).
    let text = $state("");
    $effect.pre(() => {
        const next = view.text;
        untrack(() => {
            if (next !== text && fitsTheBox(next)) text = next;
        });
    });

    function picked(input: HTMLInputElement): void {
        const chosen = input.files?.[0];
        // Cleared, so choosing the same file again is heard.
        input.value = "";
        if (chosen) tabs.takeFile(chosen);
    }

    /**
     * A file pasted into the box is taken: the box gives way to its card. A text that would make the box's text too
     * long to lay out goes to the model before the browser lays it out: the box gives way to a card too.
     */
    function pasted(event: ClipboardEvent): void {
        const pastedFile = event.clipboardData?.files[0];
        if (pastedFile) {
            event.preventDefault();
            tabs.takeFile(pastedFile);
            return;
        }
        const field = event.currentTarget as HTMLTextAreaElement;
        const pastedText = event.clipboardData?.getData("text/plain") ?? "";
        const next = field.value.slice(0, field.selectionStart) + pastedText + field.value.slice(field.selectionEnd);
        if (fitsTheBox(next)) return;
        event.preventDefault();
        fix.setText(next, true);
    }

    /** Back to an empty box, the keyboard in it. */
    async function emptyBox(): Promise<void> {
        text = "";
        fix.clear();
        file.clear();
        await tick();
        field?.focus();
    }

    function sign(each: LostSign): string {
        switch (each.kind) {
            case "replacement-pair":
                return t("signPair", { text: each.text, charset: charsetLabel(each.charset) });
            case "replacement":
                return t("signReplacement", { count: count(each.count) });
            case "question-marks":
                return t("signQuestion", { count: count(each.count) });
        }
    }

    function failure(each: ManualFailure, read: CharsetId): string {
        return each.kind === "same"
            ? t("manualSame")
            : t("manualForeign", { count: count(each.count), charset: charsetLabel(read) });
    }

    function chooseWritten(value: string): void {
        const written = view.manual.writtenChoices.find((each) => each === value);
        if (written) fix.chooseManual(written, view.manual.read);
    }

    function chooseRead(value: string): void {
        const read = view.manual.readChoices.find((each) => each === value);
        if (read) fix.chooseManual(view.manual.written, read);
    }

    const tryExample = (id: ExampleId) => tabs.tryExample(id);
</script>

{#snippet card(name: string, facts: string, lines: boolean)}
    <div class="card">
        <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 2h8l6 6v14H6z" fill="none" stroke="currentColor" stroke-width="1.6" />
            <path
                d={lines ? "M14 2v6h6M9 12h8M9 15h8M9 18h5" : "M14 2v6h6"}
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
            />
        </svg>
        <span class="card-facts">
            <span class="card-name" dir="auto">{name}</span>
            <span class="dim">{facts}</span>
        </span>
        <button
            type="button"
            class="icon-button"
            aria-label={t("clearText")}
            data-hint={t("clearText")}
            onclick={emptyBox}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" />
            </svg>
        </button>
    </div>
{/snippet}

<div class="fix">
    <p class="intro">{t("fixIntro")}</p>

    <div class="toolbar">
        <LanguageSelect view={view.language} {words} choose={(setting) => fix.setLanguage(setting)} />
        <button type="button" class="end" data-hint={t("fileHint", { limit })} onclick={() => picker?.click()}>
            {t("fileChoose")}
        </button>
    </div>

    <input
        type="file"
        class="hidden"
        tabindex="-1"
        aria-hidden="true"
        bind:this={picker}
        onchange={(event) => picked(event.currentTarget)}
    />

    <div class="input" class:dropping>
        {#if box === "file" && fileView.file !== null}
            {@render card(fileView.file.name, fileSize(fileView.file.size, words.locale), false)}
        {:else if view.long !== null}
            {@render card(t("longText"), t("textLength", { count: count(view.long) }), true)}
        {:else}
            <textarea
                bind:this={field}
                bind:value={text}
                oninput={() => fix.setText(text)}
                onpaste={pasted}
                placeholder={t("inputPlaceholder")}
                aria-label={t("input")}
                rows="5"
                spellcheck="false"
                autocomplete="off"
                dir={view.direction}></textarea>
            {#if text !== ""}
                <button
                    type="button"
                    class="icon-button clear"
                    aria-label={t("clearText")}
                    data-hint={t("clearText")}
                    onclick={emptyBox}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" />
                    </svg>
                </button>
            {/if}
        {/if}
        {#if dropping}
            <div class="drop-hint" aria-hidden="true"><span>{t("dropHere")}</span></div>
        {/if}
    </div>

    {#if fileView.failure === "too-large"}
        <p class="problem" role="alert">{t("fileTooLarge", { limit })}</p>
    {:else if fileView.failure === "unreadable"}
        <p class="problem" role="alert">{t("fileUnreadable")}</p>
    {/if}

    {#if box === "text" && view.phase === "empty" && tries.length > 0}
        <div class="tries">
            <span class="dim">{t("tryLabel")}</span>
            {#each tries as example (example.id)}
                <button type="button" class="try" onclick={() => tryExample(example.id)}>
                    <span class="hidden" lang={languageTag(example.language)}>{example.text} — </span>
                    <span dir="auto">{example.garbled}</span>
                </button>
            {/each}
        </div>
    {/if}

    <p class="privacy dim">
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.6" />
            <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="1.6" />
        </svg>
        {t("privacy")}
    </p>

    {#if box === "file"}
        <FileResults {file} {words} />
    {:else}
        <div class="results" aria-live="polite" aria-busy={view.phase === "working"}>
            {#if view.results === "working"}
                <p class="empty">{t("working")}</p>
            {:else if view.results === "failed"}
                <p class="problem">{t("failed")}</p>
                <div><button type="button" onclick={() => fix.retry()}>{t("retry")}</button></div>
            {:else if view.results === "result"}
                {#if view.verdict === "intact"}
                    <p class="notice">{t("intact")}</p>
                {:else if view.verdict === "lost"}
                    <p class="notice caution">{t("lost")}</p>
                {:else if view.verdict === "unsure"}
                    <p class="notice">{t("unsure")}</p>
                {/if}
                {#each view.signs as each, index (index)}
                    <p class="notice caution">{sign(each)}</p>
                {/each}
                {#if view.withheld > 0}
                    <div>
                        <button type="button" onclick={() => fix.reveal()}>
                            {t("showAnyway", { count: count(view.withheld) })}
                        </button>
                    </div>
                {/if}
                {#if view.nothingFound}
                    <p class="empty">{t("noCandidates")}</p>
                {/if}
                {#if view.candidates.length > 0}
                    <h3 class="hidden">{t("candidates")}</h3>
                    <ol class="candidates" class:stale={view.stale}>
                        {#each view.candidates as candidate (candidate.rank)}
                            <li>
                                <Candidate
                                    {candidate}
                                    {words}
                                    likeliest={view.likeliest && candidate.rank === 1}
                                    copy={() => fix.copy(candidate.rank)}
                                />
                            </li>
                        {/each}
                    </ol>
                    {#if view.more > 0}
                        <div>
                            <button type="button" onclick={() => fix.expand(true)}>
                                {t("more", { count: count(view.more) })}
                            </button>
                        </div>
                    {:else if view.expanded}
                        <div><button type="button" onclick={() => fix.expand(false)}>{t("fewer")}</button></div>
                    {/if}
                {/if}
            {/if}
            {#if view.copyFailed}<p class="problem" role="alert">{t("copyFailed")}</p>{/if}
        </div>

        {#if view.phase !== "empty"}
            <section class="manual">
                <button
                    type="button"
                    class="disclosure"
                    aria-expanded={view.manual.open}
                    onclick={() => fix.openManual(!view.manual.open)}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" />
                    </svg>
                    {t("manual")}
                </button>
                {#if view.manual.open}
                    <p class="dim hint">{t("manualHint")}</p>
                    <div class="toolbar">
                        <label class="field">
                            <span>{t("manualWritten")}</span>
                            <select
                                value={view.manual.written}
                                onchange={(event) => chooseWritten(event.currentTarget.value)}
                            >
                                {#each view.manual.writtenChoices as charset (charset)}
                                    <option value={charset}>{charsetLabel(charset)}</option>
                                {/each}
                            </select>
                        </label>
                        <label class="field">
                            <span>{t("manualRead")}</span>
                            <select
                                value={view.manual.read}
                                onchange={(event) => chooseRead(event.currentTarget.value)}
                            >
                                {#each view.manual.readChoices as charset (charset)}
                                    <option value={charset}>{charsetLabel(charset)}</option>
                                {/each}
                            </select>
                        </label>
                    </div>
                    <div aria-live="polite">
                        {#if view.manual.phase === "working"}
                            <p class="empty">{t("manualWorking")}</p>
                        {:else if view.manual.phase === "failed"}
                            <p class="problem">{t("failed")}</p>
                        {:else if view.manual.failure}
                            <p class="notice">{failure(view.manual.failure, view.manual.read)}</p>
                        {:else if view.manual.result}
                            <Candidate candidate={view.manual.result} {words} copy={() => fix.copyManual()} />
                        {/if}
                    </div>
                {/if}
            </section>
        {/if}
    {/if}
</div>

<style>
    .fix {
        display: grid;
        gap: 12px;
        min-width: 0;
    }
    .input {
        position: relative;
        display: grid;
    }
    /* A file dragged over the fixer: the box it goes in, and nothing else, says so. */
    .drop-hint {
        position: absolute;
        inset: 0;
        z-index: 1;
        display: grid;
        place-items: center;
        padding: 12px;
        border: 2px dashed var(--mf-accent);
        border-radius: 10px;
        background: color-mix(in srgb, var(--mf-accent) 8%, var(--mf-field));
        color: var(--mf-accent);
        font-weight: 600;
        text-align: center;
        pointer-events: none;
    }
    /* The box's focus ring would draw a second frame round the hint. */
    .dropping textarea:focus-visible {
        outline: none;
    }
    textarea {
        box-sizing: border-box;
        width: 100%;
        min-height: 7.5em;
        padding: 10px 12px;
        padding-inline-end: 48px;
        border: 1px solid var(--mf-line);
        border-radius: 10px;
        background: var(--mf-field);
        resize: vertical;
        line-height: 1.5;
    }
    /* The clear button sits at the end of the tool's lines; the box runs the way its text does. Where the two differ —
       a Latin text on a right-to-left page — the room kept for the button is on the box's start. */
    .input:dir(rtl) textarea:dir(ltr),
    .input:dir(ltr) textarea:dir(rtl) {
        padding-inline: 48px 12px;
    }
    textarea::placeholder {
        color: var(--mf-dim);
    }
    .clear {
        position: absolute;
        inset-block-start: 8px;
        inset-inline-end: 8px;
    }
    .intro {
        font-size: 0.96em;
    }
    /* A long text, or a file, in place of the box. */
    .card {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        padding: 12px 14px;
        border: 1px solid var(--mf-line);
        border-radius: 10px;
        background: var(--mf-tint);
    }
    .card-icon {
        flex: none;
        width: 28px;
        height: 28px;
        color: var(--mf-dim);
    }
    .card-facts {
        display: grid;
        flex: 1;
        min-width: 0;
    }
    .card-name {
        overflow: hidden;
        font-weight: 600;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .tries {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px 8px;
        font-size: 0.92em;
    }
    .fix .try {
        max-width: 100%;
        padding: 2px 10px;
        border-radius: 999px;
        background: var(--mf-tint);
        overflow-wrap: anywhere;
    }
    .privacy {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.86em;
    }
    .privacy svg {
        flex: none;
        width: 16px;
        height: 16px;
    }
    .results {
        display: grid;
        gap: 10px;
        min-width: 0;
    }
    .candidates {
        display: grid;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
    }
    .candidates.stale {
        opacity: 0.55;
    }
    .manual {
        display: grid;
        gap: 8px;
        padding-block-start: 10px;
        border-block-start: 1px solid var(--mf-line);
    }
    .fix .disclosure {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        width: fit-content;
        padding: 2px 0;
        border: 0;
        background: none;
        font-weight: 600;
    }
    .disclosure svg {
        width: 16px;
        height: 16px;
        transition: transform 0.15s;
    }
    .disclosure[aria-expanded="true"] svg {
        transform: rotate(90deg);
    }
    :global([dir="rtl"]) .disclosure svg {
        transform: scaleX(-1);
    }
    :global([dir="rtl"]) .disclosure[aria-expanded="true"] svg {
        transform: rotate(90deg);
    }
    .hint {
        font-size: 0.88em;
    }
    @media (prefers-reduced-motion: reduce) {
        .disclosure svg {
            transition: none;
        }
    }
</style>
