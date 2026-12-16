import { mount, unmount } from "svelte";
import type { FixerEvent, LanguageSource, ToolModel } from "$presentation";
import App from "./App.svelte";
import type { AppButtonRowItem, AppFooter } from "./props";
import { Words } from "./words.svelte";

/** What the interface is given to draw. */
export interface AppParts {
    readonly tool: ToolModel<File>;
    readonly page: LanguageSource;
    /** Hears each thing that happened — the element sends it to the page. */
    readonly send: (event: FixerEvent) => void;
    readonly buttonRowItem: AppButtonRowItem | null;
    readonly footer: AppFooter | null;
}

/** Draws the fixer in `target`, in the page's language, and gives back what takes it all away. */
export function showApp(target: ShadowRoot, parts: AppParts): () => void {
    const words = new Words();
    const stopFollowing = parts.tool.followPage(parts.page, (locale) => void words.show(locale));
    const stopSending = parts.tool.onEvent(parts.send);
    const app = mount(App, {
        target,
        props: {
            fix: parts.tool.fix,
            file: parts.tool.file,
            explain: parts.tool.explain,
            tabs: parts.tool.tabs,
            words,
            buttonRowItem: parts.buttonRowItem,
            footer: parts.footer,
        },
    });
    return () => {
        stopFollowing();
        stopSending();
        void unmount(app);
        parts.tool.dispose();
    };
}
