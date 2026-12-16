// The composition root — the one file that knows every layer. It only wires: the browser's side (data) behind the
// domain's ports and the presentation's — the decoders and the worker the jobs run in, kept preferences, files, the
// clipboard, timers, the address — handed to the presentation's models, which the interface draws.

import { Jobs, Keeping, Toolbox } from "$domain";
import {
    BrowserAddress,
    BrowserClipboard,
    BrowserDecoder,
    browserDecoders,
    BrowserFiles,
    BrowserTimers,
    BUILD_VERSION,
    FILE_LIMIT,
    LocalPreferences,
    observeLanguage,
    PageLanguage,
    spawnJobWorker,
    WorkerRunner,
} from "$data";
import { ToolModel } from "$presentation";
import { showApp, type AppButtonRowItem, type AppFooter } from "$ui";
import { EVENT } from "./names";

/** The parts a build of its own adds. */
export interface Slots {
    readonly buttonRowItem: AppButtonRowItem | null;
    readonly footer: AppFooter | null;
}

/** Puts the mojibake fixer together in `root` for the element `host`, and gives back what takes it apart. */
export const compose = (root: ShadowRoot, host: HTMLElement, slots: Slots): (() => void) =>
    showApp(root, {
        tool: new ToolModel<File>({
            jobs: new Jobs(new WorkerRunner(spawnJobWorker, () => new Toolbox(new BrowserDecoder(browserDecoders)))),
            keeping: new Keeping(new LocalPreferences(() => localStorage, window, BUILD_VERSION)),
            files: new BrowserFiles(document, URL, new BrowserTimers()),
            clipboard: new BrowserClipboard(navigator.clipboard),
            timers: new BrowserTimers(),
            address: new BrowserAddress(location, history),
            fileLimit: FILE_LIMIT,
        }),
        page: new PageLanguage({
            host,
            root: document.documentElement,
            languages: navigator.languages,
            observe: observeLanguage,
        }),
        send: (detail) => host.dispatchEvent(new CustomEvent(EVENT, { detail, bubbles: true, composed: true })),
        ...slots,
    });
