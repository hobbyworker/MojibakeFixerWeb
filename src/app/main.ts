// The module a page loads: it defines <mojibake-fixer>, once — a page may load it twice.

import { defineMojibakeFixer, MojibakeFixerElement } from "./element";

defineMojibakeFixer();

export { MojibakeFixerElement };
