// What the interface and the composition root use of the presentation: the models, the ports the data layer fills, the
// events, the locales — and the domain's types and values the interface names.

export { textDirection, type TextDirection } from "./direction";
export { sizeGroupOf, type FileResult, type FixerEvent, type Flag, type SizeGroup } from "./events";
export {
    EXAMPLES,
    ExplainModel,
    TOPIC_EXAMPLES,
    TOPICS,
    triesFor,
    type Example,
    type ExampleId,
    type ExampleView,
    type ExplainView,
    type TopicId,
} from "./explain-model";
export {
    FileModel,
    SAMPLE_LENGTH,
    SHOWN_READINGS,
    type FileFailure,
    type FilePhase,
    type FileView,
    type ReadingView,
    type WholePhase,
} from "./file-model";
export {
    FixModel,
    NOTICE_FOR,
    PAUSE_FOR,
    SETTLE_FOR,
    SHOWN_CANDIDATES,
    type CandidateView,
    type FixPhase,
    type FixView,
    type LanguageView,
    type ManualPhase,
    type ManualView,
} from "./fix-model";
export {
    intlLocale,
    isRightToLeft,
    localeOf,
    LOCALES,
    pickLocale,
    textLanguageOf,
    type Locale,
    type PageReading,
} from "./language";
export type { Address, Clipboard, FileFacts, Files, LanguageSource, Timers } from "./ports";
export { Settings } from "./settings";
export { TabsModel, type TabsView } from "./tabs-model";
export { BOX_HOLDS_UP_TO, fitsTheBox, SHOWN_CHARACTERS, shownPart } from "./text-box";
export { ToolModel, type ToolPorts } from "./tool-model";
export {
    charsetLabel,
    CHARSETS,
    LANGUAGES,
    READ_SIDE,
    TABS,
    WRITE_SIDE,
    type BomSetting,
    type Cause,
    type CharsetId,
    type FileVerdict,
    type Language,
    type LanguageChoice,
    type LanguageSetting,
    type LostSign,
    type ManualFailure,
    type Step,
    type Tab,
    type Verdict,
} from "$domain";
