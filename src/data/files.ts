// Files in the browser: one chosen or dropped is read whole; a converted one is saved as a download. How large a file
// may be taken is the presentation's rule, with this limit.

/**
 * The largest file taken: 10 MB — it is held in memory whole, and read again in each charset chosen. Counted in
 * thousands as the interface writes a size, so it says "10 MB".
 */
export const FILE_LIMIT = 10_000_000;

/** How long a downloaded file's address is kept after the download has started, before it is let go. */
export const KEEP_DOWNLOAD_FOR = 30_000;

/**
 * What a download is saved as. The bytes are whatever the file was converted to, and its name keeps its extension; a
 * type of its own would let a browser add one (Safari puts .txt after a name it does not know as text).
 */
const DOWNLOAD_TYPE = "application/octet-stream";

/** The parts of the page a download uses. */
export interface DownloadPage {
    createElement(tag: "a"): HTMLAnchorElement;
    readonly body: HTMLElement | null;
}

/** The parts of URL a download uses. */
export interface ObjectUrls {
    createObjectURL(blob: Blob): string;
    revokeObjectURL(url: string): void;
}

/** What runs something later — BrowserTimers in a browser. */
export interface LaterTimers {
    after(ms: number, run: () => void): () => void;
}

/** Reads and saves files with the browser — the shape of the presentation's Files port. */
export class BrowserFiles {
    readonly #page: DownloadPage;
    readonly #urls: ObjectUrls;
    readonly #timers: LaterTimers;

    /** `timers` let a file's address go once the download has started (KEEP_DOWNLOAD_FOR later). */
    constructor(page: DownloadPage, urls: ObjectUrls, timers: LaterTimers) {
        this.#page = page;
        this.#urls = urls;
        this.#timers = timers;
    }

    /** The bytes of `file`, or null if it could not be read (moved, removed or refused since it was chosen). Never rejects. */
    async read(file: Blob): Promise<Uint8Array | null> {
        try {
            return new Uint8Array(await file.arrayBuffer());
        } catch {
            return null;
        }
    }

    /** Saves `content` as a file named `name`; false if the browser would not. Call it inside the press. */
    save(content: Uint8Array, name: string): boolean {
        try {
            const url = this.#urls.createObjectURL(new Blob([content as BlobPart], { type: DOWNLOAD_TYPE }));
            const link = this.#page.createElement("a");
            link.href = url;
            link.download = name;
            link.rel = "noopener";
            link.style.display = "none";
            this.#page.body?.append(link);
            link.click();
            link.remove();
            this.#timers.after(KEEP_DOWNLOAD_FOR, () => this.#urls.revokeObjectURL(url));
            return true;
        } catch {
            return false;
        }
    }
}
