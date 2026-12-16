// A fixer's models over the stand-ins, and what they sent out.

import { DEFAULT_PREFERENCES, Jobs, Keeping, type Preferences, type Tab } from "$domain";
import { ToolModel, type FixerEvent, type Locale } from "$presentation";
import {
    ManualTimers,
    MemoryAddress,
    MemoryClipboard,
    MemoryFiles,
    MemoryStore,
    ToolboxRunner,
    type FakeFile,
} from "./fakes";

export const LIMIT = 10_000_000;

export function tool(
    options: { locale?: Locale; kept?: Partial<Preferences>; address?: Tab | null; clipboard?: boolean } = {},
) {
    const runner = new ToolboxRunner();
    const store = new MemoryStore(options.kept ? { ...DEFAULT_PREFERENCES, ...options.kept } : null);
    const timers = new ManualTimers();
    const clipboard = new MemoryClipboard(options.clipboard ?? true);
    const files = new MemoryFiles();
    const address = new MemoryAddress(options.address ?? null);
    const model = new ToolModel<FakeFile>({
        jobs: new Jobs(runner),
        keeping: new Keeping(store),
        files,
        clipboard,
        timers,
        address,
        fileLimit: LIMIT,
    });
    model.setLocale(options.locale ?? "ko");
    const events: FixerEvent[] = [];
    model.onEvent((event) => events.push(event));
    return { model, runner, store, timers, clipboard, files, address, events };
}
