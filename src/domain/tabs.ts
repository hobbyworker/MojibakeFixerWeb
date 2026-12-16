// The fixer's two parts: fixing a garbled text or a file, and why text breaks.

export const TABS = ["fix", "explain"] as const;

export type Tab = (typeof TABS)[number];

export function isTab(value: string): value is Tab {
    return (TABS as readonly string[]).includes(value);
}
