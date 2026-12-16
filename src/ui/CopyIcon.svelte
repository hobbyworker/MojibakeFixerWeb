<!-- The copy button's picture: two sheets — or, just after copying, a tick. -->
<script lang="ts">
    let { copied }: { copied: boolean } = $props();
</script>

{#if copied}
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
            d="M5 12.5l4.5 4.5L19 7.5"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
    </svg>
{:else}
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.8" />
        <path d="M5 15V6a2 2 0 0 1 2-2h8" fill="none" stroke="currentColor" stroke-width="1.8" />
    </svg>
{/if}

<style>
    svg {
        width: 16px;
        height: 16px;
    }
</style>
