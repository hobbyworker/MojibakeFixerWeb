// The two tabs: the one shown — the one the address names, else the one used last — turning to another, the address
// kept in step, and what the fixing tab's box holds: a text, or a file. A file chosen, dropped or pasted is taken
// there — not while the explanations are read — and empties the text; one taken is let go again when an example is
// tried, and a file refused is forgotten once the text changes. The examples are made as the fixer opens — again on
// turning, while they could not be made.

import { TABS, type Tab } from "$domain";
import { Emitter } from "./emitter";
import type { FixerEvent } from "./events";
import { EXAMPLES, type ExampleId, type ExplainModel } from "./explain-model";
import type { FileModel } from "./file-model";
import type { FixModel } from "./fix-model";
import type { Address, FileFacts } from "./ports";
import type { Settings } from "./settings";

/** What the fixing tab's box holds: the text typed or pasted, or a file taken — its card, and what was found of it. */
export type BoxHolds = "text" | "file";

export interface TabsView {
    /** The tabs, in order. */
    readonly tabs: readonly Tab[];
    readonly tab: Tab;
    /** A file dropped on the fixer is taken. */
    readonly takesFiles: boolean;
    readonly box: BoxHolds;
}

export class TabsModel<F extends FileFacts> {
    readonly #fix: FixModel;
    readonly #file: FileModel<F>;
    readonly #explain: ExplainModel;
    readonly #settings: Settings;
    readonly #address: Address;
    readonly #out = new Emitter<TabsView>();
    readonly #stops: readonly (() => void)[];
    #view: TabsView;

    constructor(fix: FixModel, file: FileModel<F>, explain: ExplainModel, settings: Settings, address: Address) {
        this.#fix = fix;
        this.#file = file;
        this.#explain = explain;
        this.#settings = settings;
        this.#address = address;
        const tab = address.read() ?? settings.current.tab;
        // The address is left as it was found; the tab it named is the one used last from now on.
        if (tab !== settings.current.tab) settings.update({ tab });
        this.#view = viewOf(tab, boxOf(file));
        let text = fix.view.text;
        this.#stops = [
            file.subscribe(() => this.#show(this.#view.tab)),
            fix.subscribe((view) => {
                if (view.text === text) return;
                text = view.text;
                const refused = file.view.file === null && file.view.failure !== null;
                if (refused) file.clear();
            }),
        ];
        explain.open();
    }

    get view(): TabsView {
        return this.#view;
    }

    subscribe(run: (view: TabsView) => void): () => void {
        return this.#out.subscribe(this.#view, run);
    }

    onEvent(run: (event: FixerEvent) => void): () => void {
        return this.#out.onEvent(run);
    }

    /** Turns to `tab`: kept for the next time, and in the address. */
    choose(tab: Tab): void {
        if (tab === this.#view.tab) return;
        // Examples that could not be made as the fixer opened are made again.
        this.#explain.open();
        this.#settings.update({ tab });
        this.#address.write(tab);
        this.#show(tab);
        this.#out.send({ type: "tab", tab });
    }

    /** A file chosen, dropped or pasted: taken in the fixing tab's box, in place of the text — not on the explanations. */
    takeFile(file: F): void {
        if (!this.#view.takesFiles) return;
        this.#fix.clear();
        this.#file.choose(file);
    }

    /** Tries an example on the fixing tab, in the example's language — in place of a file taken. */
    tryExample(id: ExampleId): void {
        const garbled = this.#explain.garbled(id);
        const example = EXAMPLES.find((each) => each.id === id);
        if (garbled === null || !example) return;
        if (this.#view.box === "file") this.#file.clear();
        this.#fix.tryText(garbled, example.language);
        this.choose("fix");
        this.#out.send({ type: "example", example: id });
    }

    dispose(): void {
        for (const stop of this.#stops) stop();
        this.#out.clear();
    }

    #show(tab: Tab): void {
        const next = viewOf(tab, boxOf(this.#file));
        if (next.tab === this.#view.tab && next.box === this.#view.box) return;
        this.#view = next;
        this.#out.tell(this.#view);
    }
}

const boxOf = <F extends FileFacts>(file: FileModel<F>): BoxHolds => (file.view.file === null ? "text" : "file");

const viewOf = (tab: Tab, box: BoxHolds): TabsView => ({ tabs: TABS, tab, takesFiles: tab !== "explain", box });
