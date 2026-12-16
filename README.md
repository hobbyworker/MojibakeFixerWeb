<p align="center"><img src=".github/icon.png" width="128" height="128" alt="App icon"></p>

<h1 align="center">Mojibake Fixer for the web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/en/services/mojibake-fixer/">Website</a> · <a href="https://hobbyworker.me/en/projects/mojibake-fixer/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><b>English</b> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.ar.md">العربية</a> · <a href="docs/README.de.md">Deutsch</a> · <a href="docs/README.es.md">Español (España)</a> · <a href="docs/README.es-419.md">Español (Latinoamérica)</a> · <a href="docs/README.fr.md">Français</a> · <a href="docs/README.hi.md">हिन्दी</a> · <a href="docs/README.id.md">Bahasa Indonesia</a> · <a href="docs/README.it.md">Italiano</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.nl.md">Nederlands</a> · <a href="docs/README.pl.md">Polski</a> · <a href="docs/README.pt-BR.md">Português (Brasil)</a> · <a href="docs/README.pt-PT.md">Português (Portugal)</a> · <a href="docs/README.ru.md">Русский</a> · <a href="docs/README.sv.md">Svenska</a> · <a href="docs/README.th.md">ไทย</a> · <a href="docs/README.tr.md">Türkçe</a> · <a href="docs/README.vi.md">Tiếng Việt</a> · <a href="docs/README.zh-Hans.md">简体中文</a> · <a href="docs/README.zh-Hant.md">繁體中文</a></p>

A web component that turns garbled text — mojibake, such as `cafÃ©`, `ì•ˆë…•` or `ÇÑ±Û` — back into what was
written: "café", "안녕" and "한글". Paste the text, and it finds the charset the text was written in and the one it was
wrongly read in, undoes text garbled two or three times, and says so when characters were lost for good. A file saved
in an old charset can be opened, read in the right one and saved as UTF-8. Everything happens in the browser: the text
pasted, the files opened and what comes back are never sent anywhere.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/screenshot-dark.png">
    <img src=".github/screenshot.png" width="720" alt="Mojibake Fixer on the Fix Text tab with “Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.” pasted in: the first candidate, marked Most likely and Garbled 2 times, is “Le café est déjà fermé à midi.”, with its cause — written in UTF-8, read as Windows-1252, then saved as UTF-8 and read as Windows-1252 again — and a copy button, above the second candidate">
  </picture>
</p>

| What it looks like | What it was | What happened                                  |
| ------------------ | ----------- | ---------------------------------------------- |
| `cafÃ©`            | café        | UTF-8 read as Windows-1252                     |
| `ì•ˆë…•`           | 안녕        | Korean in UTF-8 read as Windows-1252           |
| `æ—¥æœ¬èªž`        | 日本語      | Japanese in UTF-8 read as Windows-1252         |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`     | Привет      | Russian in UTF-8 read as Windows-1252          |
| `ÇÑ±Û`             | 한글        | Korean in EUC-KR read as Windows-1252          |
| `Ïðèâåò`           | Привет      | Russian in Windows-1251 read as Windows-1252   |
| `縺薙ｓ縺ｫ縺｡縺ｯ`  | こんにちは  | Japanese in UTF-8 read as Shift_JIS            |
| `浣犲ソ`           | 你好        | Chinese in UTF-8 read as GBK                   |
| `cafÃƒÂ©`          | café        | UTF-8 read as Windows-1252, twice              |
| `�ѱ�`              | 한글        | Korean in EUC-KR read as UTF-8 — lost          |
| `占쏙옙`           | —           | two � saved as UTF-8 and read as EUC-KR — lost |

- **Fix Text** — paste garbled text, and the search starts as soon as you stop typing. The text is turned back into
  the bytes of each of the 36 charsets it may have been read in, and those bytes are read in each of the 37 it may
  have been written in: every charset browsers read, and IBM437, which zip file names were written in. Every reading
  is scored for how much it looks like writing in the chosen language, and the candidates are listed best first;
  the first is called **Most likely** only when it is clearly ahead. Each candidate says how the text broke
  ("Written in UTF-8, read as Windows-1252."), how many other charset pairs give the same text, and has a copy
  button. Scores are not shown.
- **Garbled more than once** — garbled text that was saved and garbled again is undone a layer at a time, up to
  three, and each layer gets a sentence of its own ("Then saved as UTF-8 and read as Windows-1252 again.").
- **Put back** — the invisible characters copying drops from garbled text (bytes Windows-1252 shows as nothing, a
  no-break space that became a space) and the escape characters missing from ISO-2022-JP. In charsets where more
  than one byte sequence reads as the same character (Shift_JIS, Big5, EUC-JP, GBK), every sequence is tried.
- **What can't come back** — � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申` and `???` are recognised, and the tool says
  why what stood there is gone. When only part of a text was lost, the rest comes back around it, and the
  characters lost are counted.
- **Text that isn't garbled** — when no candidate reads better than the text as it is, the tool says "This text
  doesn't look garbled." and keeps the candidates behind **Show Candidates Anyway**.
- **Original language** — the language the text was in before it broke: the page's by default, one of 20 —
  Korean, Japanese, Chinese (Simplified and Traditional), English, Spanish, French, Portuguese, German, Italian,
  Dutch, Swedish, Indonesian, Polish, Turkish, Vietnamese, Russian, Thai, Arabic and Hindi — or any language. It
  tells which letters a sound text uses and which old charsets it was likely kept in.
- **Choose the Charsets Yourself** — when you know which charset the text was written in and which one it was read
  in, read it back that way.
- **Letters taken apart** — a file name made on a Mac that shows up elsewhere as `ㅎㅏㄴㄱㅡㄹ` (decomposed, NFD) is
  put together again.
- **Files** — open a text file in the same box, or drop it on the tool, up to 10 MB: TXT, CSV, SRT, SMI, HTML and
  more. The box becomes the file's card, and the tool says which charset it was written in — from its byte order
  mark, or by reading it in every charset — shows how its start reads in each charset to choose from, previews the
  whole file in the one chosen, and saves it as UTF-8 (`name-utf8.csv`), with a byte order mark for CSV and TSV
  files — Excel opens a UTF-8 CSV as it is when it starts with one — or always, or never. Line ends are left as they
  are.
- **Guide** — the second tab explains why text breaks, how to find the cause from the shape of garbled text (ten
  shapes, each garbled by the browser itself when the tool opens, with **Try It** to turn one back), which text can't
  come back, how to keep text from breaking, and what the tool does.

<p align="center"><img src=".github/file.png" width="720" alt="The Fix Text tab with fruits.csv, 80 bytes, opened in place of the text: “Written in Shift_JIS.”, then How it reads — Shift_JIS chosen and reading as a list of fruit in Japanese, then EUC-JP with 24 characters unreadable, Big5 with 13, GBK, and UTF-8 with 23 — and a button for 29 more charsets, a preview of the whole file in Shift_JIS, the BOM setting “CSV and TSV only” and Download as UTF-8, saved as fruits-utf8.csv"></p>

<p align="center"><img src=".github/guide.png" width="720" alt="The Guide tab open on Finding the cause from the shape: the list of topics on the left, and on the right the shapes — café as cafÃ©, 안녕하세요, 日本語 and Привет in UTF-8 read as Windows-1252, and 한글 in EUC-KR read as Windows-1252 — each with what marks it and a Try It button"></p>

Every charset is read with the browser's own decoders (`TextDecoder`), and the table that turns characters back into
bytes is made from them the first time it is needed — so what is turned back is what that browser reads, and nothing
has to be downloaded for it. IBM437, which no browser reads, comes from Unicode's table (`CP437.TXT`). Korean, Japanese
and Chinese are scored by how often each Hangul syllable and Han character is written, counted in treebanks of Universal
Dependencies. The search and
the reading of files run in a Web Worker, so the page doesn't stop while a long text or a large file is read.

The tool is available in 22 languages — English, Korean, Japanese, Chinese (Simplified and Traditional), German,
Spanish (Spain and Latin America), French, Italian, Portuguese (Portugal and Brazil), Dutch, Swedish, Polish,
Russian, Turkish, Arabic, Hindi, Thai, Indonesian and Vietnamese — and follows the language of the page it sits in.
Other languages get English. Its colours follow the device's light or dark setting, or the page's own when the page
passes it on.

The source in this repository is MIT licensed, except the orders of Hangul syllables and Han characters in
`src/domain/hangul.ts` and `src/domain/han.ts`: they are counted from the treebanks and licensed as they are, under
CC BY-SA 4.0 ([`licenses/universal-dependencies.txt`](licenses/universal-dependencies.txt)).
The icon at the top is shown for reference: it is not covered by the MIT license but by CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](licenses/CC-BY-SA-4.0.txt)), and builds from this repository don't include it.

## Try it

Mojibake Fixer runs on [hobbyworker.me](https://hobbyworker.me/en/services/mojibake-fixer/), in all 22 languages.

## Requirements

- A current browser: Chrome or Edge 111 or later, Safari 16.4 or later, Firefox 114 or later.
- Nothing is contacted: the tool makes no requests besides loading its own files — the module, its chunks and its
  worker, all from the folder the module is in. A Content Security Policy has to allow those files (`script-src
'self'`, and `worker-src 'self'` if the policy sets it) and the styles the element puts in its own shadow root
  (`style-src 'unsafe-inline'`).
- Copying uses the browser's clipboard, which a page has only over HTTPS (or on `localhost`). Elsewhere a copy
  button says that it couldn't copy, and the text can be selected and copied by hand.

## Building

```sh
npm install
npm run dev     # the demo page on port 5196, with language, theme and width switches
npm test        # unit tests (Vitest)
npm run build   # dist/mojibake-fixer.js, its chunks, its worker and THIRD_PARTY_LICENSES.txt
```

Building and testing have been checked with Node.js 24.

`dist/mojibake-fixer.js` is an ES module that includes Svelte and registers `<mojibake-fixer>` when it loads. Beside
it are the files it loads when needed: its worker (`mojibake-fixer-worker-….js`), the guide in English
(`mojibake-fixer-en-….js`), and for each other language its words and its guide (two files named
`mojibake-fixer-ko-….js`). Keep them in one folder, and ship `THIRD_PARTY_LICENSES.txt` with them.

The tests run in Node, whose `TextDecoder` reads EUC-KR, Big5, EUC-JP and Shift_JIS differently from browsers (it
lacks thousands of characters Chrome has). They read with a decoder made from what Chrome read for every byte and
byte pair, measured once into `tests/fixtures/chrome.json.gz`.

## Using it

1. **Fix Text**, the first tab: paste the garbled text into the box — the line above it says the box takes a file
   too. A few examples in the original language wait under the empty box; press one to try it.
2. The candidates appear as soon as you stop typing, best first. Five are shown; **Show N More** shows the rest. Each
   says how the text broke — one sentence for each time it was garbled — with tags for what was done on the way:
   **Garbled 2 times**, **N characters lost**, **N invisible characters put back**, **Missing escape characters put
   back**, **Letters put together**. **N more ways to the same text** lists the other charset pairs that give it.
3. Press the copy button of the one that reads right. If the text was long, only its first 20,000 characters are
   shown, and copying takes all of it.
4. **Original language** above the box says what language the text was in. The page's language is chosen at first;
   choose another, or **Any language**, when the text is in another one — a short text especially, which can read as
   a word of several languages.
5. **Choose the Charsets Yourself**, folded under the candidates: choose **Written in** and **Read as**, and the text
   is read back that way. It says so when the two are the same, or when the text has characters the charset it was
   read as doesn't have.
6. **Open File…** beside the original language opens a file in the box; a file dropped on the tool or pasted into
   the box is opened too. The box becomes the file's card — **Clear** on it brings the empty box back — and the line
   under it says what was found — written in a charset, marked by a byte order mark, only
   English letters, digits and symbols, empty, or not a text file. **How it reads** shows its start in five
   charsets, and **N More Charsets** in the rest; choose the one that reads right. The preview shows the whole file
   in that charset, with how many characters couldn't be read.
7. Choose the **BOM** — **CSV and TSV only**, **Add** or **Leave out** — and press **Download as UTF-8**.
8. **Guide**, the second tab, lists the topics and shows the one chosen. **Try It** on a shape puts it in the box of
   the Fix Text tab and searches it in the language of the example.

## Using it in a page

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

The element takes no attributes of its own.

- The language is the element's `lang` or the nearest ancestor's — usually `<html lang>` — and changes with it. Only
  when no element declares one is the browser's language used. The languages are `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (Spain) `es-419` (Latin America) `fr` `pt` (Portugal) `pt-br` (Brazil) `vi` `de` `it` `pl` `ru` `th`
  `ar` `nl` `sv` `tr` `hi`; tags such as `zh-TW` or `pt-BR` are mapped. In Arabic the tool is laid out right to
  left, with charset names, digits and code kept left to right; a text pasted keeps its own direction.
- Light or dark comes from CSS `color-scheme`, the device's setting by default. To follow the page's dark mode, give
  the element one: `mojibake-fixer { color-scheme: inherit; }` takes the page's, or
  `mojibake-fixer { color-scheme: dark; }` while the page is dark. Browsers without `light-dark()` (Chrome and Edge
  before 123, Firefox before 120, Safari before 17.5) show the light colours.
- The element fills the width its container gives it and rearranges itself when that is narrow.
- `localStorage` keeps one item, `mojibake-fixer:preferences`: the original language, the BOM and the tab used last.
  The text pasted, the files opened, their names and what comes back are never kept. When the original language or the
  BOM is changed in another tab of the browser, the tool follows it.
- The page's address says which tab is open — `?tab=fix` or `?tab=explain` — so each can be linked to.
  With no `tab` the tab used last opens. The element writes the parameter with `history.replaceState` and leaves
  every other parameter as it is. What is pasted is never put in the address.
- What the reader does goes out as a bubbling, composed `mojibake-fixer` event. Its `detail` holds kinds, charsets
  and numbers, never the text pasted, what comes back, a file's name or what is in it:

  | `detail.type` | Sent                                                                                                                                    | Other fields                                                                                                                                                                                                                                                                |
  | ------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `fix`         | when a text has been searched and has stayed the same for 1.5 seconds; the same text in the same language is not counted twice in a row | `verdict` (`intact` `sure` `unsure` `lost`), `count` — candidates, `written` and `read` — how the first candidate was first garbled (charset ids such as `utf-8` and `windows-1252`, or `none`), `layers` — how many times it was garbled, `language` (a language or `any`) |
  | `copy`        | when a candidate, or what came of charsets chosen by hand, is copied                                                                    | `source` (`candidate` `manual`), `rank` — `1` for the first candidate, `0` for charsets chosen by hand                                                                                                                                                                      |
  | `manual`      | when charsets are chosen by hand                                                                                                        | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                                         |
  | `file`        | when a file is opened                                                                                                                   | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` — the first reading, or `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                                                   |
  | `charset`     | when another charset is chosen for the file than the one found first                                                                    | `charset`                                                                                                                                                                                                                                                                   |
  | `download`    | when the file is saved as UTF-8                                                                                                         | `charset` — the one it was read in, `bom` (`true` `false`)                                                                                                                                                                                                                  |
  | `setting`     | when the original language or the BOM is changed                                                                                        | `setting` (`language` `bom`), `value` — a language, `any` or `page`; or `auto` `on` `off`                                                                                                                                                                                   |
  | `tab`         | when a tab is chosen                                                                                                                    | `tab` (`fix` `explain`)                                                                                                                                                                                                                                                     |
  | `explain`     | when a topic of the guide is opened                                                                                                     | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                                             |
  | `example`     | when an example is tried on the Fix Text tab                                                                                            | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                                  |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` and the `FixerEvent` and `Locale` types are exported.

A build of its own can add two parts to the tool. `buttonRowItem()` gives a Svelte component drawn at the end of the
row of tabs (a round button, say, with the `icon-button` class), and `footer()` one drawn at the bottom; each is given
the language being shown (`{ language }`, the `PartProps` type) and sits inside the tool's shadow root, in its
colours (the `--mf-*` custom properties):

```ts
import { defineMojibakeFixer, MojibakeFixerElement } from "./src/app/index.ts";
import Footer from "./Footer.svelte";

class MyMojibakeFixer extends MojibakeFixerElement {
  protected footer() {
    return Footer;
  }
}
defineMojibakeFixer("mojibake-fixer", MyMojibakeFixer);
```

`src/app/index.ts` registers nothing, so the subclass can take the `mojibake-fixer` name. The source is written with
the path aliases set in `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`), and loads its worker with
`new Worker(new URL(…, import.meta.url))`; a build that compiles it needs the same aliases and has to bundle the
worker (Vite does).

## Structure

```
src/
├── domain/         the charsets, turning text back into bytes and reading them again, the layers, what is put back, the score, what was lost, finding a file's charset, the preferences (no input or output)
├── data/           the browser's decoders, IBM437, the worker and what runs in it, localStorage, the clipboard, files and downloads, the page's address and language
├── presentation/   what the interface draws: the fixing, the file, the tabs, the guide and its examples, the events, the language
├── ui/             the interface (Svelte), its words in 22 languages (words/), the guide in 22 languages (explain/)
└── app/            the <mojibake-fixer> element — index.ts is the public API and registers nothing, main.ts is the bundle's entry point
tests/              Vitest — the experiment's garblings and other samples, text garbled more than once, what is put back and what is lost, files, the preferences and the address, the words and the guide; fixtures/ holds what Chrome reads
scripts/            the check that every import points inward: ui → presentation → domain ← data
licenses/           Unicode's license for the IBM437 table, where the orders of Hangul syllables and Han characters come from, and CC BY-SA 4.0
docs/               these READMEs
index.html          the demo page
```

Only `ui` and `app` import Svelte; `npm run check` makes sure of it. Every language's words have the same keys and
placeholders as English; the type checker and the tests make sure of that too.

## Limitations

- What was lost doesn't come back: � and `???` stand where the original characters were thrown away, before the
  text got here. If the original file is still there, open that file instead.
- The candidates are ranked by a score, not known: a short text — a word or two — can read as a word of several
  languages, and the right one may come first only with the right original language chosen.
- Garbling is undone up to three times.
- Only charsets are undone. Text escaped in other ways — HTML entities, percent-encoding, Base64, `\u` escapes — is
  not decoded.
- UTF-32, UTF-7 and EBCDIC are not read, as browsers don't read them; ISO-8859-1 is read as Windows-1252 and gb18030
  as GBK, as browsers do.
- Files are only saved as UTF-8; saving in an old charset is not offered. Files larger than 10 MB are not opened, and
  the preview shows the first 20,000 characters (the download has all of it).
- A zip file's names are fixed when pasted as text; zip files themselves are not opened.

## License

MIT — see [LICENSE](LICENSE). The orders of Hangul syllables and Han characters in `src/domain/hangul.ts` and
`src/domain/han.ts`: CC BY-SA 4.0 — see [licenses/universal-dependencies.txt](licenses/universal-dependencies.txt). The
licenses of Svelte, of Unicode's IBM437 table and of these orders are in `THIRD_PARTY_LICENSES.txt`, written by the
build. The icon at the top: CC BY-SA 4.0 — see [licenses/CC-BY-SA-4.0.txt](licenses/CC-BY-SA-4.0.txt).
