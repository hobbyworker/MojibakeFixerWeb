<!--
    The language texts are taken to be in: the page's (named), any, or one of the languages, by name in the language
    shown. It sits above the box, and goes for a file opened there as well.
-->
<script lang="ts">
    import type { LanguageSetting, LanguageView } from "$presentation";
    import { byName, languageName } from "./labels";
    import type { Words } from "./words.svelte";

    let { view, words, choose }: { view: LanguageView; words: Words; choose: (setting: LanguageSetting) => void } =
        $props();

    const sorted = $derived(byName(view.languages, words.locale));
    function chosen(value: string): void {
        const setting = view.settings.find((each) => each === value);
        if (setting) choose(setting);
    }
</script>

<label class="field language" data-hint={words.t("languageHint")}>
    <span>{words.t("language")}</span>
    <select value={view.setting} onchange={(event) => chosen(event.currentTarget.value)}>
        <option value="page">{words.t("languagePage", { name: languageName(view.page, words.locale) })}</option>
        <option value="any">{words.t("languageAny")}</option>
        {#each sorted as language (language)}
            <option value={language}>{languageName(language, words.locale)}</option>
        {/each}
    </select>
</label>
