<!--
    What was found of the file in the fixing tab's box: which charset it was written in — found, or chosen from how
    each one reads its start — a look at the whole file read so, and the file saved as UTF-8, with a byte order mark in
    front or not.
-->
<script lang="ts">
    import { charsetLabel, SHOWN_CHARACTERS, type FileModel, type FileView } from "$presentation";
    import { BOM_WORD } from "./labels";
    import type { WordKey, Words } from "./words.svelte";

    let { file, words }: { file: FileModel<File>; words: Words } = $props();

    const view = $derived($file);
    const t = (key: WordKey, values?: Readonly<Record<string, string | number>>) => words.t(key, values);
    const count = (value: number) => words.number(value);

    function chooseBom(value: string): void {
        const setting = view.bomChoices.find((each) => each === value);
        if (setting) file.setBom(setting);
    }

    function verdict(each: FileView): { text: string; caution: boolean } | null {
        const charset = each.chosen ? charsetLabel(each.chosen) : "";
        switch (each.verdict) {
            case "empty":
                return { text: t("fileEmpty"), caution: false };
            case "binary":
                return { text: t("fileBinary"), caution: true };
            case "ascii":
                return { text: t("fileAscii"), caution: false };
            case "bom":
                return { text: t("fileBom", { charset }), caution: false };
            case "sure":
                return { text: t("fileSure", { charset }), caution: false };
            case "unsure":
                return { text: t("fileUnsure"), caution: true };
            case null:
                return null;
        }
    }

    const said = $derived(verdict(view));
</script>

<div class="results" aria-live="polite" aria-busy={view.phase === "reading" || view.phase === "detecting"}>
    {#if view.phase === "reading"}
        <p class="empty">{t("fileReading")}</p>
    {:else if view.phase === "detecting"}
        <p class="empty">{t("fileDetecting")}</p>
    {:else if view.phase === "failed"}
        <p class="problem">{t("fileFailed")}</p>
        <div><button type="button" onclick={() => file.retry()}>{t("retry")}</button></div>
    {:else if view.phase === "done"}
        {#if said}<p class="notice" class:caution={said.caution}>{said.text}</p>{/if}
        {#if view.unicode}<p class="notice">{t("fileUnicode")}</p>{/if}

        {#if view.readings.length > 0}
            <fieldset class="readings">
                <legend>{t("readings")}</legend>
                {#each view.readings as reading (reading.charset)}
                    <label class="reading" class:chosen={reading.chosen}>
                        <input
                            type="radio"
                            name="mf-reading"
                            value={reading.charset}
                            checked={reading.chosen}
                            onchange={() => file.chooseCharset(reading.charset)}
                        />
                        <span class="reading-body">
                            <span class="reading-head">
                                <strong>{charsetLabel(reading.charset)}</strong>
                                {#if reading.alike.length > 0}
                                    <span class="dim">
                                        {t("readingAlike", {
                                            names: reading.alike.map(charsetLabel).join(", "),
                                        })}
                                    </span>
                                {/if}
                                {#if reading.lost > 0}
                                    <span class="lost">{t("readingLost", { count: count(reading.lost) })}</span>
                                {/if}
                            </span>
                            <span class="sample" dir={reading.direction}>{reading.sample}</span>
                        </span>
                    </label>
                {/each}
            </fieldset>
            {#if view.more > 0}
                <div>
                    <button type="button" onclick={() => file.expand(true)}>
                        {t("moreReadings", { count: count(view.more) })}
                    </button>
                </div>
            {:else if view.expanded}
                <div>
                    <button type="button" onclick={() => file.expand(false)}>{t("fewerReadings")}</button>
                </div>
            {/if}
        {/if}

        {#if view.chosen}
            <section class="preview">
                <h3>{t("preview", { charset: charsetLabel(view.chosen) })}</h3>
                {#if view.whole === "reading"}
                    <p class="empty">{t("fileReading")}</p>
                {:else if view.whole === "failed"}
                    <p class="problem">{t("fileFailed")}</p>
                {:else if view.preview}
                    {#if view.lost > 0}
                        <p class="notice caution">{t("previewLost", { count: count(view.lost) })}</p>
                    {/if}
                    <pre class="text shown" dir={view.preview.direction}>{view.preview.text}</pre>
                    {#if view.preview.cut}
                        <p class="dim note">{t("previewCut", { count: count(SHOWN_CHARACTERS) })}</p>
                    {/if}
                {/if}
            </section>

            <div class="save toolbar">
                <label class="field" data-hint={t("bomHint")}>
                    <span>{t("bom")}</span>
                    <select value={view.bom} onchange={(event) => chooseBom(event.currentTarget.value)}>
                        {#each view.bomChoices as setting (setting)}
                            <option value={setting}>{t(BOM_WORD[setting])}</option>
                        {/each}
                    </select>
                </label>
                <button
                    type="button"
                    class="primary"
                    class:copied={view.saved}
                    disabled={!view.canSave}
                    onclick={() => file.save()}
                >
                    {view.saved ? t("saved") : t("save")}
                </button>
            </div>
            {#if view.savedName}
                <p class="dim note">{t("savedName", { name: view.savedName })}</p>
            {/if}
            {#if view.saveFailed}<p class="problem" role="alert">{t("saveFailed")}</p>{/if}
        {/if}
    {/if}
</div>

<style>
    .results {
        display: grid;
        gap: 10px;
        min-width: 0;
    }
    .readings {
        display: grid;
        gap: 6px;
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
    }
    legend {
        margin-block-end: 4px;
        padding: 0;
        font-weight: 600;
    }
    .reading {
        display: flex;
        align-items: start;
        gap: 10px;
        min-width: 0;
        padding: 8px 12px;
        border: 1px solid var(--mf-line);
        border-radius: 10px;
        background: var(--mf-field);
        cursor: pointer;
    }
    .reading.chosen {
        border-color: var(--mf-accent);
        box-shadow: 0 0 0 1px var(--mf-accent);
    }
    .reading input {
        flex: none;
        margin: 0.3em 0 0;
        accent-color: var(--mf-accent);
    }
    .reading-body {
        display: grid;
        gap: 2px;
        min-width: 0;
    }
    .reading-head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 2px 10px;
        font-size: 0.92em;
    }
    .lost {
        color: var(--mf-caution);
    }
    /* The start of the file as the charset reads it: two lines, the rest cut. */
    .sample {
        display: -webkit-box;
        overflow: hidden;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        overflow-wrap: anywhere;
        unicode-bidi: plaintext;
    }
    .preview {
        display: grid;
        gap: 8px;
        min-width: 0;
    }
    h3 {
        margin: 0;
        font-size: 1em;
    }
    .shown {
        max-height: 22em;
        overflow: auto;
        padding: 10px 12px;
        border: 1px solid var(--mf-line);
        border-radius: 10px;
        background: var(--mf-field);
        font-family: var(--mf-mono);
        font-size: 0.9em;
        line-height: 1.5;
    }
    .note {
        font-size: 0.86em;
    }
</style>
