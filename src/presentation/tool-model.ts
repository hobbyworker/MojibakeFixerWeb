// The fixer's models together: fixing a text, converting a file, the explanations and the tabs over them, sharing one
// set of preferences and the locale the page shows them in — and what happened in any of them, for the page that
// counts it.

import type { Keeping, Jobs } from "$domain";
import type { FixerEvent } from "./events";
import { ExplainModel } from "./explain-model";
import { FileModel } from "./file-model";
import { FixModel } from "./fix-model";
import { pickLocale, type Locale, type PageReading } from "./language";
import type { Address, Clipboard, FileFacts, Files, LanguageSource, Timers } from "./ports";
import { Settings } from "./settings";
import { TabsModel } from "./tabs-model";

/** What the models are made of — the composition root hands each in. */
export interface ToolPorts<F> {
    readonly jobs: Jobs;
    readonly keeping: Keeping;
    readonly files: Files<F>;
    readonly clipboard: Clipboard;
    readonly timers: Timers;
    readonly address: Address;
    /** The largest file taken, in bytes. */
    readonly fileLimit: number;
}

export class ToolModel<F extends FileFacts> {
    readonly fix: FixModel;
    readonly file: FileModel<F>;
    readonly explain: ExplainModel;
    readonly tabs: TabsModel<F>;
    readonly #settings: Settings;
    readonly #jobs: Jobs;

    constructor(ports: ToolPorts<F>) {
        this.#jobs = ports.jobs;
        this.#settings = new Settings(ports.keeping);
        this.fix = new FixModel(ports.jobs, this.#settings, ports.clipboard, ports.timers);
        this.file = new FileModel(ports.jobs, this.#settings, ports.files, ports.timers, ports.fileLimit);
        this.explain = new ExplainModel(ports.jobs, this.#settings);
        this.tabs = new TabsModel(this.fix, this.file, this.explain, this.#settings, ports.address);
    }

    /** The page shows the fixer in `locale` now — the language texts are taken to be in, while that is the page's. */
    setLocale(locale: Locale): void {
        this.#settings.setLocale(locale);
    }

    /**
     * Follows the page's language: the locale it picks for the page now, and each time the page's language changes, is
     * the fixer's — and `show` is told it. Gives back what stops it.
     */
    followPage(page: LanguageSource, show: (locale: Locale) => void): () => void {
        const follow = (reading: PageReading) => {
            const locale = pickLocale(reading);
            this.setLocale(locale);
            show(locale);
        };
        follow(page.read());
        return page.watch(follow);
    }

    /** Hears what happens in any of the models, until the returned function is called. */
    onEvent(run: (event: FixerEvent) => void): () => void {
        const stops = [this.fix, this.file, this.explain, this.tabs].map((model) => model.onEvent(run));
        return () => {
            for (const stop of stops) stop();
        };
    }

    dispose(): void {
        this.tabs.dispose();
        this.explain.dispose();
        this.file.dispose();
        this.fix.dispose();
        this.#settings.dispose();
        this.#jobs.close();
    }
}
