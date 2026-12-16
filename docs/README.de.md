<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-Symbol"></p>

<h1 align="center">Zeichensalat-Reparatur für das Web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/de/services/mojibake-fixer/">Website</a> · <a href="https://hobbyworker.me/de/projects/mojibake-fixer/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <b>Deutsch</b> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Eine Webkomponente, die Zeichensalat wie `cafÃ©`, `ì•ˆë…•` oder `ÇÑ±Û` – international Mojibake (文字化け) genannt –
wieder in das verwandelt, was geschrieben wurde: „café“, „안녕“ und „한글“. Man fügt den Text ein, und das Tool findet
den Zeichensatz, in dem der Text geschrieben wurde, und den, in dem er fälschlich gelesen wurde, macht auch zwei- oder
dreifachen Zeichensalat rückgängig und sagt es, wenn Zeichen endgültig verloren sind. Eine Datei, die in einem alten
Zeichensatz gespeichert wurde, lässt sich öffnen, im richtigen Zeichensatz lesen und als UTF-8 speichern. Alles
geschieht im Browser: Der eingefügte Text, die geöffneten Dateien und das Ergebnis werden nie irgendwohin gesendet.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Die Zeichensalat-Reparatur im Tab „Text reparieren“ mit eingefügtem „Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.“: Der erste Vorschlag, markiert mit „Am wahrscheinlichsten“ und „2-facher Zeichensalat“, ist „Le café est déjà fermé à midi.“, mit seiner Ursache – in UTF-8 geschrieben, als Windows-1252 gelesen, dann als UTF-8 gespeichert und erneut als Windows-1252 gelesen – und einer Schaltfläche zum Kopieren, über dem zweiten Vorschlag">
  </picture>
</p>

| Wie es aussieht   | Was es war | Was passiert ist                                                |
| ----------------- | ---------- | --------------------------------------------------------------- |
| `cafÃ©`           | café       | UTF-8, als Windows-1252 gelesen                                 |
| `ì•ˆë…•`          | 안녕       | Koreanisch in UTF-8, als Windows-1252 gelesen                   |
| `æ—¥æœ¬èªž`       | 日本語     | Japanisch in UTF-8, als Windows-1252 gelesen                    |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет     | Russisch in UTF-8, als Windows-1252 gelesen                     |
| `ÇÑ±Û`            | 한글       | Koreanisch in EUC-KR, als Windows-1252 gelesen                  |
| `Ïðèâåò`          | Привет     | Russisch in Windows-1251, als Windows-1252 gelesen              |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは | Japanisch in UTF-8, als Shift_JIS gelesen                       |
| `浣犲ソ`          | 你好       | Chinesisch in UTF-8, als GBK gelesen                            |
| `cafÃƒÂ©`         | café       | UTF-8, zweimal als Windows-1252 gelesen                         |
| `�ѱ�`             | 한글       | Koreanisch in EUC-KR, als UTF-8 gelesen – verloren              |
| `占쏙옙`          | —          | zwei �, als UTF-8 gespeichert und als EUC-KR gelesen – verloren |

- **Text reparieren** – Text mit Zeichensalat einfügen; die Suche beginnt, sobald man aufhört zu tippen. Der Text wird
  in die Bytes jedes der 36 Zeichensätze zurückverwandelt, in denen er gelesen worden sein kann, und diese Bytes werden
  in jedem der 37 Zeichensätze gelesen, in denen er geschrieben worden sein kann: in jedem Zeichensatz, den Browser
  lesen, und in IBM437, in dem die Dateinamen in ZIP-Dateien geschrieben wurden. Jede Lesart wird danach bewertet, wie
  sehr sie nach Text in der gewählten Sprache aussieht, und die Vorschläge werden mit dem besten zuerst aufgelistet; der
  erste heißt nur dann **Am wahrscheinlichsten**, wenn er klar vorn liegt. Jeder Vorschlag sagt, wie der Text kaputtging
  („In UTF-8 geschrieben, als Windows-1252 gelesen.“), wie viele andere Zeichensatzpaare denselben Text ergeben, und hat
  eine Schaltfläche zum Kopieren. Die Bewertungen werden nicht angezeigt.
- **Mehrfacher Zeichensalat** – Zeichensalat, der gespeichert wurde und dann erneut zu Zeichensalat wurde, wird Schicht
  für Schicht rückgängig gemacht, bis zu drei Schichten, und jede Schicht bekommt einen eigenen Satz („Dann als UTF-8
  gespeichert und erneut als Windows-1252 gelesen.“).
- **Ergänzen, was fehlt** – die unsichtbaren Zeichen, die beim Kopieren aus Zeichensalat verloren gehen (Bytes, die
  Windows-1252 als nichts anzeigt, ein geschütztes Leerzeichen, das zu einem normalen Leerzeichen wurde), und die
  Escape-Zeichen, die in ISO-2022-JP fehlen. In Zeichensätzen, in denen mehr als eine Bytefolge als dasselbe Zeichen
  gelesen wird (Shift_JIS, Big5, EUC-JP, GBK), wird jede Folge ausprobiert.
- **Was nicht zurückkommt** – � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申` und `???` werden erkannt, und das Tool sagt,
  warum verloren ist, was dort stand. Ging nur ein Teil eines Textes verloren, kommt der Rest drumherum zurück, und die
  verlorenen Zeichen werden gezählt.
- **Text ohne Zeichensalat** – Ist kein Vorschlag besser zu lesen als der Text, wie er ist, sagt das Tool „Dieser Text
  sieht nicht nach Zeichensalat aus.“ und hält die Vorschläge hinter **Vorschläge trotzdem zeigen** bereit.
- **Ursprüngliche Sprache** – die Sprache, in der der Text war, bevor er kaputtging: standardmäßig die der Seite, eine
  von 20 – Koreanisch, Japanisch, Chinesisch (vereinfacht und traditionell), Englisch, Spanisch, Französisch,
  Portugiesisch, Deutsch, Italienisch, Niederländisch, Schwedisch, Indonesisch, Polnisch, Türkisch, Vietnamesisch,
  Russisch, Thai, Arabisch und Hindi – oder eine beliebige Sprache. Sie verrät, welche Buchstaben ein intakter Text
  verwendet und in welchen alten Zeichensätzen er wahrscheinlich gespeichert war.
- **Zeichensätze selbst wählen** – Weiß man, in welchem Zeichensatz der Text geschrieben und in welchem er gelesen
  wurde, wird er genau so zurückgelesen.
- **Zerlegte Buchstaben** – Ein auf einem Mac erstellter Dateiname, der anderswo als `ㅎㅏㄴㄱㅡㄹ` erscheint (zerlegt,
  NFD), wird wieder zusammengesetzt.
- **Dateien** – eine Textdatei im selben Feld öffnen oder auf dem Tool ablegen, bis 10 MB: TXT, CSV, SRT, SMI, HTML und
  mehr. Das Feld wird zur Karte der Datei, und das Tool sagt, in welchem Zeichensatz sie geschrieben wurde – anhand
  ihrer Byte Order Mark oder indem es sie in jedem Zeichensatz liest –, zeigt, wie ihr Anfang in jedem wählbaren
  Zeichensatz zu lesen ist, zeigt eine Vorschau der ganzen Datei im gewählten Zeichensatz und speichert sie als UTF-8
  (`name-utf8.csv`), mit einer Byte Order Mark bei CSV- und TSV-Dateien – Excel öffnet eine UTF-8-CSV direkt richtig,
  wenn sie damit beginnt –, immer oder nie. Zeilenenden bleiben, wie sie sind.
- **Erklärungen** – Der zweite Tab erklärt, warum Text zu Zeichensalat wird, wie man die Ursache am Muster des
  Zeichensalats erkennt (zehn Muster, jedes beim Öffnen des Tools vom Browser selbst zu Zeichensalat gemacht, mit
  **Ausprobieren**, um eines zurückzuverwandeln), welcher Text nicht wiederherstellbar ist, wie man Zeichensalat
  vermeidet und was das Tool macht.

<p align="center"><img src="../.github/file.png" width="720" alt="Der Tab „Text reparieren“ mit fruits.csv, 80 Byte, anstelle des Textes geöffnet: „Geschrieben in Shift_JIS.“, dann „Lesarten“ – Shift_JIS gewählt und als Liste von Obstsorten auf Japanisch zu lesen, dann EUC-JP mit 24 unlesbaren Zeichen, Big5 mit 13, GBK und UTF-8 mit 23 unlesbaren Zeichen – und eine Schaltfläche für 29 weitere Zeichensätze, eine Vorschau der ganzen Datei in Shift_JIS, die BOM-Einstellung „Nur CSV und TSV“ und „Als UTF-8 herunterladen“, gespeichert als fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Der Tab „Erklärungen“, geöffnet bei „Die Ursache am Muster erkennen“: links die Liste der Themen, rechts die Muster – café als cafÃ©, 안녕하세요, 日本語 und Привет in UTF-8, als Windows-1252 gelesen, und 한글 in EUC-KR, als Windows-1252 gelesen – jedes mit seinem Erkennungsmerkmal und einer Schaltfläche „Ausprobieren“"></p>

Jeder Zeichensatz wird mit den eigenen Decodern des Browsers (`TextDecoder`) gelesen, und die Tabelle, die Zeichen
wieder in Bytes verwandelt, wird beim ersten Bedarf aus ihnen erstellt – zurückverwandelt wird also das, was dieser
Browser liest, und dafür muss nichts heruntergeladen werden. IBM437, das kein Browser liest, stammt aus der Tabelle von
Unicode (`CP437.TXT`). Koreanisch, Japanisch und Chinesisch werden danach bewertet, wie oft jede Hangul-Silbe und jedes
chinesische Schriftzeichen geschrieben wird – gezählt in Treebanks von Universal Dependencies. Die Suche und das Lesen
von Dateien laufen in einem Web Worker, sodass die Seite nicht stehen bleibt, während ein langer Text oder eine große
Datei gelesen wird.

Das Tool ist in 22 Sprachen verfügbar – Englisch, Koreanisch, Japanisch, Chinesisch (vereinfacht und traditionell),
Deutsch, Spanisch (Spanien und Lateinamerika), Französisch, Italienisch, Portugiesisch (Portugal und Brasilien),
Niederländisch, Schwedisch, Polnisch, Russisch, Türkisch, Arabisch, Hindi, Thai, Indonesisch und Vietnamesisch – und
richtet sich nach der Sprache der Seite, in der es steht. Bei anderen Sprachen erscheint es auf Englisch. Seine Farben
folgen der Hell- oder Dunkel-Einstellung des Geräts – oder der Einstellung der Seite, wenn die Seite sie weitergibt.

Der Quellcode in diesem Repository steht unter der MIT-Lizenz, mit Ausnahme der Reihenfolgen der Hangul-Silben und der
chinesischen Schriftzeichen in `src/domain/hangul.ts` und `src/domain/han.ts`: Sie wurden in den Treebanks ausgezählt
und stehen wie diese unter CC BY-SA 4.0
([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)). Das Symbol ganz oben dient nur der
Anschauung: Es fällt nicht unter die MIT-Lizenz, sondern unter CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), und Builds aus diesem Repository enthalten es nicht.

## Ausprobieren

Die Zeichensalat-Reparatur läuft auf [hobbyworker.me](https://hobbyworker.me/de/services/mojibake-fixer/), in allen 22
Sprachen.

## Voraussetzungen

- Ein aktueller Browser: Chrome oder Edge ab Version 111, Safari ab 16.4, Firefox ab 114.
- Es gibt keine Verbindungen nach außen: Das Tool stellt keine Anfragen, außer um seine eigenen Dateien zu laden – das
  Modul, seine Chunks und seinen Worker, alle aus dem Ordner, in dem das Modul liegt. Eine Content Security Policy muss
  diese Dateien erlauben (`script-src 'self'` und, falls die Policy es setzt, `worker-src 'self'`), außerdem die Styles,
  die das Element in seinen eigenen Shadow Root legt (`style-src 'unsafe-inline'`).
- Das Kopieren verwendet die Zwischenablage des Browsers, die eine Seite nur über HTTPS (oder auf `localhost`) bekommt.
  Anderswo meldet eine Schaltfläche zum Kopieren, dass das Kopieren nicht möglich war, und der Text lässt sich von Hand
  markieren und kopieren.

## Bauen

```sh
npm install
npm run dev     # die Demoseite auf Port 5196, mit Umschaltern für Sprache, Theme und Breite
npm test        # Unit-Tests (Vitest)
npm run build   # dist/mojibake-fixer.js, seine Chunks, sein Worker und THIRD_PARTY_LICENSES.txt
```

Bauen und Testen wurden mit Node.js 24 geprüft.

`dist/mojibake-fixer.js` ist ein ES-Modul, das Svelte enthält und beim Laden `<mojibake-fixer>` registriert. Daneben
liegen die Dateien, die es bei Bedarf lädt: sein Worker (`mojibake-fixer-worker-….js`), die Erklärungen auf Englisch
(`mojibake-fixer-en-….js`) und für jede andere Sprache ihre Texte und ihre Erklärungen (zwei Dateien mit dem Namen
`mojibake-fixer-ko-….js`). Alle gehören in denselben Ordner, und `THIRD_PARTY_LICENSES.txt` wird mit ihnen ausgeliefert.

Die Tests laufen in Node, dessen `TextDecoder` EUC-KR, Big5, EUC-JP und Shift_JIS anders liest als Browser (ihm fehlen
Tausende von Zeichen, die Chrome kennt). Sie lesen mit einem Decoder, der aus dem gebaut ist, was Chrome für jedes Byte
und jedes Bytepaar gelesen hat – einmal gemessen und in `tests/fixtures/chrome.json.gz` abgelegt.

## Verwendung

1. **Text reparieren**, der erste Tab: den Text mit Zeichensalat in das Feld einfügen – die Zeile darüber sagt, dass es
   auch eine Datei annimmt. Unter dem leeren Feld warten ein paar Beispiele in der ursprünglichen Sprache; ein Klick auf
   eines probiert es aus.
2. Die Vorschläge erscheinen, sobald man aufhört zu tippen, der beste zuerst. Fünf werden angezeigt;
   **N weitere zeigen** zeigt den Rest. Jeder sagt, wie der Text kaputtging – ein Satz für jedes Mal, wenn er zu
   Zeichensalat wurde –, mit Markierungen für das, was unterwegs getan wurde: **2-facher Zeichensalat**,
   **N Zeichen verloren**, **N unsichtbare Zeichen ergänzt**, **Fehlende Escape-Zeichen ergänzt**,
   **Buchstaben zusammengesetzt**. **N weitere Wege zum selben Text** listet die anderen Zeichensatzpaare auf, die
   ihn ergeben.
3. Auf die Schaltfläche zum Kopieren desjenigen drücken, der richtig zu lesen ist. War der Text lang, werden nur seine
   ersten 20.000 Zeichen angezeigt, und kopiert wird alles.
4. **Ursprüngliche Sprache** über dem Feld gibt an, in welcher Sprache der Text war. Anfangs ist die Sprache der Seite
   gewählt; eine andere oder **Beliebige Sprache** wählen, wenn der Text in einer anderen ist – besonders bei einem
   kurzen Text, der als Wort mehrerer Sprachen gelesen werden kann.
5. **Zeichensätze selbst wählen**, unter den Vorschlägen eingeklappt: **Geschrieben in** und **Gelesen als** wählen, und
   der Text wird genau so zurückgelesen. Das Tool sagt es, wenn beide gleich sind oder wenn der Text Zeichen enthält,
   die es in dem Zeichensatz, als der er gelesen wurde, nicht gibt.
6. **Datei öffnen…** neben der ursprünglichen Sprache öffnet eine Datei im Feld; auch eine Datei, die auf dem Tool
   abgelegt oder in das Feld eingefügt wird, öffnet sich dort. Das Feld wird zur Karte der Datei (**Löschen** darauf
   bringt das leere Feld zurück), und die Zeile darunter sagt, was gefunden wurde – in einem Zeichensatz geschrieben,
   durch eine Byte Order Mark gekennzeichnet, nur Buchstaben ohne Umlaute und Akzente, Ziffern und Symbole, leer oder
   keine Textdatei. **Lesarten** zeigt ihren Anfang in fünf Zeichensätzen und **N weitere Zeichensätze** in den übrigen;
   den wählen, mit dem sie richtig zu lesen ist. Die Vorschau zeigt die ganze Datei in diesem Zeichensatz und wie viele
   Zeichen nicht gelesen werden konnten.
7. Die **BOM** wählen – **Nur CSV und TSV**, **Hinzufügen** oder **Weglassen** – und auf **Als UTF-8 herunterladen**
   drücken.
8. **Erklärungen**, der zweite Tab, listet die Themen auf und zeigt das gewählte. **Ausprobieren** bei einem Muster
   setzt es in das Feld im Tab „Text reparieren“ und sucht in der Sprache des Beispiels.

## Einbinden in eine Seite

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

Das Element hat keine eigenen Attribute.

- Die Sprache ist das `lang` des Elements oder des nächsten Vorfahren – meist `<html lang>` – und ändert sich mit ihm.
  Nur wenn kein Element eine Sprache angibt, wird die Sprache des Browsers verwendet. Die Sprachen sind `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (Spanien) `es-419` (Lateinamerika) `fr` `pt` (Portugal) `pt-br` (Brasilien) `vi` `de`
  `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; Tags wie `zh-TW` oder `pt-BR` werden zugeordnet. Im Arabischen ist das
  Tool von rechts nach links angeordnet, wobei die Namen der Zeichensätze, Ziffern und Code von links nach rechts
  bleiben; ein eingefügter Text behält seine eigene Richtung.
- Hell oder dunkel ergibt sich aus der CSS-Eigenschaft `color-scheme`, standardmäßig aus der Einstellung des Geräts.
  Soll das Element dem Dunkelmodus der Seite folgen, braucht es einen eigenen Wert:
  `mojibake-fixer { color-scheme: inherit; }` übernimmt den der Seite, oder `mojibake-fixer { color-scheme: dark; }`,
  solange die Seite dunkel ist. Browser ohne `light-dark()` (Chrome und Edge vor 123, Firefox vor 120, Safari vor 17.5)
  zeigen die hellen Farben.
- Das Element füllt die Breite, die sein Container ihm gibt, und ordnet sich neu an, wenn sie schmal ist.
- `localStorage` enthält einen einzigen Eintrag, `mojibake-fixer:preferences`: die ursprüngliche Sprache, die BOM und
  den zuletzt verwendeten Tab. Der eingefügte Text, die geöffneten Dateien, ihre Namen und das Ergebnis werden nie
  gespeichert. Wird in einem anderen Tab des Browsers eine ursprüngliche Sprache oder eine BOM gewählt, wird sie auch
  hier übernommen.
- Die Adresse der Seite gibt an, welcher Tab offen ist – `?tab=fix` oder `?tab=explain` –, sodass sich jeder verlinken
  lässt. Ohne `tab` öffnet sich der zuletzt verwendete Tab. Das Element schreibt den Parameter mit
  `history.replaceState` und lässt alle anderen Parameter, wie sie sind. Was eingefügt wird, gelangt nie in die Adresse.
- Was Nutzerinnen und Nutzer tun, geht als `mojibake-fixer`-Event nach außen, das bubbelt und composed ist. Sein
  `detail` enthält Arten, Zeichensätze und Zahlen, nie den eingefügten Text, das Ergebnis, den Namen einer Datei oder
  ihren Inhalt:

  | `detail.type` | Gesendet                                                                                                                                                | Weitere Felder                                                                                                                                                                                                                                                                                         |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `fix`         | wenn ein Text durchsucht wurde und 1,5 Sekunden unverändert geblieben ist; derselbe Text in derselben Sprache wird nicht zweimal hintereinander gezählt | `verdict` (`intact` `sure` `unsure` `lost`), `count` – Vorschläge, `written` und `read` – wie der erste Vorschlag zum ersten Mal zu Zeichensalat wurde (Zeichensatz-IDs wie `utf-8` und `windows-1252` oder `none`), `layers` – wie oft er zu Zeichensalat wurde, `language` (eine Sprache oder `any`) |
  | `copy`        | wenn ein Vorschlag oder das Ergebnis selbst gewählter Zeichensätze kopiert wird                                                                         | `source` (`candidate` `manual`), `rank` – `1` für den ersten Vorschlag, `0` für selbst gewählte Zeichensätze                                                                                                                                                                                           |
  | `manual`      | wenn Zeichensätze selbst gewählt werden                                                                                                                 | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                                                                    |
  | `file`        | wenn eine Datei geöffnet wird                                                                                                                           | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` – die erste Lesart oder `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                                                                              |
  | `charset`     | wenn für die Datei ein anderer Zeichensatz gewählt wird als der zuerst gefundene                                                                        | `charset`                                                                                                                                                                                                                                                                                              |
  | `download`    | wenn die Datei als UTF-8 gespeichert wird                                                                                                               | `charset` – der, in dem sie gelesen wurde, `bom` (`true` `false`)                                                                                                                                                                                                                                      |
  | `setting`     | wenn die ursprüngliche Sprache oder die BOM geändert wird                                                                                               | `setting` (`language` `bom`), `value` – eine Sprache, `any` oder `page`; oder `auto` `on` `off`                                                                                                                                                                                                        |
  | `tab`         | wenn ein Tab gewählt wird                                                                                                                               | `tab` (`fix` `explain`)                                                                                                                                                                                                                                                                                |
  | `explain`     | wenn ein Thema der Erklärungen geöffnet wird                                                                                                            | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                                                                        |
  | `example`     | wenn im Tab „Text reparieren“ ein Beispiel ausprobiert wird                                                                                             | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                                                             |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` und die Typen `FixerEvent` und `Locale` werden exportiert.

Ein eigener Build kann dem Tool zwei Teile hinzufügen. `buttonRowItem()` liefert eine Svelte-Komponente, die am Ende der
Reihe der Tabs gezeichnet wird (etwa eine runde Schaltfläche mit der Klasse `icon-button`), und `footer()` eine, die
ganz unten gezeichnet wird; beide bekommen die gerade angezeigte Sprache (`{ language }`, der Typ `PartProps`) und
liegen im Shadow Root des Tools, in dessen Farben (den Custom Properties `--mf-*`):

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

`src/app/index.ts` registriert nichts, sodass die Unterklasse den Namen `mojibake-fixer` übernehmen kann. Der Quelltext
verwendet die Pfad-Aliase, die in `vite.config.ts` gesetzt sind (`$domain`, `$data`, `$presentation`, `$ui`), und lädt
seinen Worker mit `new Worker(new URL(…, import.meta.url))`; ein Build, der ihn kompiliert, braucht dieselben Aliase und
muss den Worker bündeln (Vite tut das).

## Aufbau

```
src/
├── domain/         die Zeichensätze, Text wieder in Bytes verwandeln und neu lesen, die Schichten, was ergänzt wird, die Bewertung, was verloren ging, den Zeichensatz einer Datei ermitteln, die Einstellungen (keine Ein- oder Ausgabe)
├── data/           die Decoder des Browsers, IBM437, der Worker und was in ihm läuft, localStorage, die Zwischenablage, Dateien und Downloads, Adresse und Sprache der Seite
├── presentation/   was die Oberfläche zeichnet: das Reparieren, die Datei, die Tabs, die Erklärungen und ihre Beispiele, die Events, die Sprache
├── ui/             die Oberfläche (Svelte), ihre Texte in 22 Sprachen (words/), die Erklärungen in 22 Sprachen (explain/)
└── app/            das Element <mojibake-fixer> – index.ts ist die öffentliche API und registriert nichts, main.ts ist der Einstiegspunkt des Bundles
tests/              Vitest – die Zeichensalate des Experiments und andere Beispiele, mehrfacher Zeichensalat, was ergänzt wird und was verloren geht, Dateien, die Einstellungen und die Adresse, die Texte und die Erklärungen; fixtures/ enthält, was Chrome liest
scripts/            die Prüfung, dass jeder Import nach innen zeigt: ui → presentation → domain ← data
licenses/           die Lizenz von Unicode für die IBM437-Tabelle, woher die Reihenfolgen der Hangul-Silben und der chinesischen Schriftzeichen stammen, und CC BY-SA 4.0
docs/               diese READMEs
index.html          die Demoseite
```

Nur `ui` und `app` importieren Svelte; `npm run check` stellt das sicher. Die Texte jeder Sprache haben dieselben
Schlüssel und Platzhalter wie die englischen; auch das stellen die Typprüfung und die Tests sicher.

## Einschränkungen

- Was verloren ist, kommt nicht zurück: � und `???` stehen dort, wo die ursprünglichen Zeichen weggeworfen wurden, bevor
  der Text hier ankam. Ist die Originaldatei noch vorhanden, stattdessen diese öffnen.
- Die Vorschläge werden nach einer Bewertung gereiht, nicht nach sicherem Wissen: Ein kurzer Text – ein oder zwei
  Wörter – kann als Wort mehrerer Sprachen gelesen werden, und der richtige Vorschlag steht womöglich nur dann vorn,
  wenn die richtige ursprüngliche Sprache gewählt ist.
- Zeichensalat wird bis zu dreifach rückgängig gemacht.
- Rückgängig gemacht werden nur Zeichensätze. Text, der auf andere Weise maskiert wurde – HTML-Entitäten,
  Prozentkodierung, Base64, `\u`-Escapes –, wird nicht dekodiert.
- UTF-32, UTF-7 und EBCDIC werden nicht gelesen, weil Browser sie nicht lesen; ISO-8859-1 wird als Windows-1252 und
  gb18030 als GBK gelesen, wie es Browser tun.
- Dateien werden nur als UTF-8 gespeichert; Speichern in einem alten Zeichensatz wird nicht angeboten. Dateien über
  10 MB werden nicht geöffnet, und die Vorschau zeigt die ersten 20.000 Zeichen (der Download enthält alles).
- Die Dateinamen in einer ZIP-Datei werden repariert, wenn man sie als Text einfügt; ZIP-Dateien selbst werden nicht
  geöffnet.

## Lizenz

MIT – siehe [LICENSE](../LICENSE). Die Reihenfolgen der Hangul-Silben und der chinesischen Schriftzeichen in
`src/domain/hangul.ts` und `src/domain/han.ts`: CC BY-SA 4.0 – siehe
[licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt). Die Lizenzen von Svelte, der
IBM437-Tabelle von Unicode und dieser Reihenfolgen stehen in `THIRD_PARTY_LICENSES.txt`, das der Build schreibt. Das
Symbol ganz oben: CC BY-SA 4.0 – siehe [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
