// The data layer: the domain's ports in the browser — the decoders, the jobs in a worker, files, storage, the clipboard,
// the page's language and its address.

export { BrowserDecoder, browserDecoders, LABELS, type DecoderFactory } from "./decoder";
export { readIbm437 } from "./ibm437";
export {
    serveInWorker,
    serveJobs,
    type FromWorker,
    type JobResult,
    type ToWorker,
    type WorkerScope,
} from "./jobs-protocol";
export { spawnJobWorker, WorkerRunner, type InlineTools, type JobWorker } from "./worker-runner";
export {
    BrowserFiles,
    FILE_LIMIT,
    KEEP_DOWNLOAD_FOR,
    type DownloadPage,
    type LaterTimers,
    type ObjectUrls,
} from "./files";
export { BUILD_VERSION } from "./build";
export {
    LocalPreferences,
    PREFERENCES_KEY,
    readPreferences,
    writePreferences,
    type KeyValues,
    type StorageEvents,
} from "./preferences-store";
export { BrowserClipboard, type TextClipboard } from "./clipboard";
export { observeLanguage, PageLanguage, type LanguagePage, type LanguageReading } from "./page-language";
export { BrowserTimers } from "./timers";
export { BrowserAddress, type PageHistory, type PageLocation } from "./address";
export { BOM_CODES, decoded, LANGUAGE_CODES, TAB_CODES, type Codes } from "./codes";
