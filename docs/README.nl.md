<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-symbool"></p>

<h1 align="center">Vreemde tekens herstellen</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/nl/services/mojibake-fixer/">Website</a> · <a href="https://hobbyworker.me/nl/projects/mojibake-fixer/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <b>Nederlands</b> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Een webcomponent die tekst met vreemde tekens, zoals `cafÃ©`, `ì•ˆë…•` of `ÇÑ±Û` – internationaal bekend als mojibake
(文字化け) – terugzet naar wat er werd geschreven: “café”, “안녕” en “한글”. Plak de tekst, en de tool vindt de tekenset
waarin de tekst is geschreven en de tekenset waarin hij ten onrechte is gelezen, draait tekst terug die twee of drie
keer verminkt is, en zegt het als er tekens voorgoed verloren zijn gegaan. Een bestand dat in een oude tekenset is
opgeslagen, kan worden geopend, in de juiste tekenset worden gelezen en als UTF-8 worden opgeslagen. Alles gebeurt in de
browser: de geplakte tekst, de geopende bestanden en wat eruit komt, worden nooit ergens naartoe gestuurd.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="De tool ‘Vreemde tekens herstellen’ op het tabblad ‘Tekst herstellen’ met “Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.” erin geplakt: het eerste resultaat, gemarkeerd met ‘Meest waarschijnlijk’ en ‘2 keer verminkt’, is “Le café est déjà fermé à midi.”, met de oorzaak – geschreven in UTF-8, gelezen als Windows-1252, daarna opgeslagen als UTF-8 en opnieuw gelezen als Windows-1252 – en een kopieerknop, boven het tweede resultaat">
  </picture>
</p>

| Hoe het eruitziet | Wat het was | Wat er gebeurde                                              |
| ----------------- | ----------- | ------------------------------------------------------------ |
| `cafÃ©`           | café        | UTF-8 gelezen als Windows-1252                               |
| `ì•ˆë…•`          | 안녕        | Koreaans in UTF-8 gelezen als Windows-1252                   |
| `æ—¥æœ¬èªž`       | 日本語      | Japans in UTF-8 gelezen als Windows-1252                     |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет      | Russisch in UTF-8 gelezen als Windows-1252                   |
| `ÇÑ±Û`            | 한글        | Koreaans in EUC-KR gelezen als Windows-1252                  |
| `Ïðèâåò`          | Привет      | Russisch in Windows-1251 gelezen als Windows-1252            |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは  | Japans in UTF-8 gelezen als Shift_JIS                        |
| `浣犲ソ`          | 你好        | Chinees in UTF-8 gelezen als GBK                             |
| `cafÃƒÂ©`         | café        | UTF-8 twee keer gelezen als Windows-1252                     |
| `�ѱ�`             | 한글        | Koreaans in EUC-KR gelezen als UTF-8 – verloren              |
| `占쏙옙`          | —           | twee � opgeslagen als UTF-8 en gelezen als EUC-KR – verloren |

- **Tekst herstellen** – plak tekst met vreemde tekens, en het zoeken begint zodra je stopt met typen. De tekst wordt
  teruggezet naar de bytes van elk van de 36 tekensets waarin hij gelezen kan zijn, en die bytes worden gelezen in elk
  van de 37 tekensets waarin hij geschreven kan zijn: elke tekenset die browsers lezen, en IBM437, waarin de
  bestandsnamen in zipbestanden werden geschreven. Elke lezing krijgt een score voor hoeveel ze lijkt op tekst in de
  gekozen taal, en de resultaten worden met het beste eerst getoond; het eerste heet alleen **Meest waarschijnlijk** als
  het duidelijk voorop ligt. Elk resultaat zegt hoe de tekst stukging (“Geschreven in UTF-8, gelezen als
  Windows-1252.”), hoeveel andere paren tekensets dezelfde tekst geven, en heeft een kopieerknop. Scores worden niet
  getoond.
- **Meer dan eens verminkt** – tekst met vreemde tekens die is opgeslagen en opnieuw is verminkt, wordt laag voor laag
  teruggedraaid, tot drie lagen, en elke laag krijgt een eigen zin (“Daarna opgeslagen als UTF-8 en opnieuw gelezen als
  Windows-1252.”).
- **Teruggezet** – de onzichtbare tekens die bij het kopiëren uit tekst met vreemde tekens wegvallen (bytes die
  Windows-1252 als niets toont, een vaste spatie die een gewone spatie werd) en de escapetekens die in ISO-2022-JP
  ontbreken. In tekensets waarin meer dan één bytereeks als hetzelfde teken wordt gelezen (Shift_JIS, Big5, EUC-JP,
  GBK), wordt elke reeks geprobeerd.
- **Wat niet terugkomt** – � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申` en `???` worden herkend, en de tool zegt waarom
  weg is wat er stond. Als maar een deel van een tekst verloren is gegaan, komt de rest eromheen terug en worden de
  verloren tekens geteld.
- **Tekst zonder vreemde tekens** – als geen enkel resultaat beter leest dan de tekst zoals hij is, zegt de tool “Deze
  tekst lijkt geen vreemde tekens te bevatten.” en houdt hij de resultaten achter **Toon toch de resultaten**.
- **Oorspronkelijke taal** – de taal waarin de tekst stond voordat hij stukging: standaard die van de pagina, een van
  20 – Koreaans, Japans, Chinees (vereenvoudigd en traditioneel), Engels, Spaans, Frans, Portugees, Duits, Italiaans,
  Nederlands, Zweeds, Indonesisch, Pools, Turks, Vietnamees, Russisch, Thai, Arabisch en Hindi – of elke taal. Die
  vertelt welke letters een gave tekst gebruikt en in welke oude tekensets hij waarschijnlijk werd bewaard.
- **Kies de tekensets zelf** – als je weet in welke tekenset de tekst is geschreven en in welke hij is gelezen, lees hem
  dan op die manier terug.
- **Uit elkaar gehaalde letters** – een bestandsnaam die op een Mac is gemaakt en elders verschijnt als `ㅎㅏㄴㄱㅡㄹ`
  (ontleed, NFD), wordt weer samengevoegd.
- **Bestanden** – open een tekstbestand in hetzelfde vak, of sleep het op de tool, tot 10 MB: TXT, CSV, SRT, SMI, HTML
  en meer. Het vak wordt de kaart van het bestand, en de tool zegt in welke tekenset het is geschreven – aan de hand van
  de byte order mark, of door het in elke tekenset te lezen –, toont hoe het begin leest in elke tekenset waaruit je
  kunt kiezen, toont een voorbeeld van het hele bestand in de gekozen tekenset en slaat het op als UTF-8
  (`name-utf8.csv`), met een byte order mark bij CSV- en TSV-bestanden – Excel opent een UTF-8-CSV meteen goed als die
  ermee begint –, of altijd, of nooit. Regeleinden blijven zoals ze zijn.
- **Uitleg** – het tweede tabblad legt uit waarom er vreemde tekens in tekst komen, hoe je de oorzaak herkent aan het
  patroon van de vreemde tekens (tien patronen, elk door de browser zelf verminkt wanneer de tool opent, met
  **Probeer het** om er een terug te zetten), welke tekst niet te herstellen is, hoe je vreemde tekens voorkomt en wat
  de tool doet.

<p align="center"><img src="../.github/file.png" width="720" alt="Het tabblad ‘Tekst herstellen’ met fruits.csv, 80 bytes, geopend in plaats van de tekst: “Geschreven in Shift_JIS.”, dan ‘Lezingen’ – Shift_JIS gekozen en leesbaar als een lijst met fruit in het Japans, dan EUC-JP met 24 onleesbare tekens, Big5 met 13, GBK en UTF-8 met 23 onleesbare tekens – en een knop voor nog 29 tekensets, een voorbeeld van het hele bestand in Shift_JIS, de BOM-instelling ‘Alleen CSV en TSV’ en ‘Download als UTF-8’, opgeslagen als fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Het tabblad ‘Uitleg’, geopend op ‘De oorzaak herkennen aan het patroon’: links de lijst met onderwerpen, en rechts de patronen – café als cafÃ©, 안녕하세요, 日本語 en Привет in UTF-8 gelezen als Windows-1252, en 한글 in EUC-KR gelezen als Windows-1252 – elk met waaraan je het herkent en een knop ‘Probeer het’"></p>

Elke tekenset wordt gelezen met de eigen decoders van de browser (`TextDecoder`), en de tabel die tekens terugzet naar
bytes wordt daaruit gemaakt zodra die voor het eerst nodig is – wat wordt teruggezet, is dus wat die browser leest, en
daarvoor hoeft niets te worden gedownload. IBM437, dat geen browser leest, komt uit de tabel van Unicode (`CP437.TXT`).
Koreaans, Japans en Chinees krijgen een score op basis van hoe vaak elke Hangul-lettergreep en elk Chinees karakter
wordt geschreven, geteld in treebanks van Universal Dependencies. Het zoeken en het lezen van bestanden gebeuren in een
Web Worker, zodat de pagina niet blijft hangen terwijl een lange tekst of een groot bestand wordt gelezen.

De tool is beschikbaar in 22 talen – Engels, Koreaans, Japans, Chinees (vereenvoudigd en traditioneel), Duits, Spaans
(Spanje en Latijns-Amerika), Frans, Italiaans, Portugees (Portugal en Brazilië), Nederlands, Zweeds, Pools, Russisch,
Turks, Arabisch, Hindi, Thai, Indonesisch en Vietnamees – en volgt de taal van de pagina waarin hij staat. Voor andere
talen wordt Engels gebruikt. De kleuren volgen de instelling van het apparaat voor licht of donker, of die van de pagina
zelf wanneer de pagina die doorgeeft.

De broncode in deze repository valt onder de MIT-licentie, behalve de volgordes van de Hangul-lettergrepen en de Chinese
karakters in `src/domain/hangul.ts` en `src/domain/han.ts`: die zijn in de treebanks geteld en vallen, net als de
treebanks zelf, onder CC BY-SA 4.0 ([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)).
Het pictogram bovenaan staat er ter illustratie: het valt niet onder de MIT-licentie maar onder CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), en het zit niet in builds uit deze repository.

## Uitproberen

De tool ‘Vreemde tekens herstellen’ draait op [hobbyworker.me](https://hobbyworker.me/nl/services/mojibake-fixer/), in
alle 22 talen.

## Vereisten

- Een recente browser: Chrome of Edge 111 of nieuwer, Safari 16.4 of nieuwer, Firefox 114 of nieuwer.
- Er wordt nergens verbinding mee gemaakt: de tool doet geen verzoeken, behalve om de eigen bestanden te laden – de
  module, de bijbehorende chunks en de worker, allemaal uit de map waarin de module staat. Een Content Security Policy
  moet die bestanden toestaan (`script-src 'self'`, en `worker-src 'self'` als de policy die instelt), en ook de stijlen
  die het element in zijn eigen shadow root zet (`style-src 'unsafe-inline'`).
- Kopiëren gebruikt het klembord van de browser, dat een pagina alleen via HTTPS (of op `localhost`) heeft. Elders meldt
  een kopieerknop dat het kopiëren niet is gelukt, en dan kan de tekst met de hand worden geselecteerd en gekopieerd.

## Bouwen

```sh
npm install
npm run dev     # de demopagina op poort 5196, met schakelaars voor taal, thema en breedte
npm test        # unittests (Vitest)
npm run build   # dist/mojibake-fixer.js, de bijbehorende chunks, de worker en THIRD_PARTY_LICENSES.txt
```

Bouwen en testen zijn gecontroleerd met Node.js 24.

`dist/mojibake-fixer.js` is een ES-module die Svelte bevat en bij het laden `<mojibake-fixer>` registreert. Ernaast
staan de bestanden die worden geladen wanneer ze nodig zijn: de worker (`mojibake-fixer-worker-….js`), de uitleg in het
Engels (`mojibake-fixer-en-….js`), en voor elke andere taal de teksten en de uitleg (twee bestanden met de naam
`mojibake-fixer-ko-….js`). Houd ze bij elkaar in één map en lever `THIRD_PARTY_LICENSES.txt` mee.

De tests draaien in Node, waarvan de `TextDecoder` EUC-KR, Big5, EUC-JP en Shift_JIS anders leest dan browsers (er
ontbreken duizenden tekens die Chrome wel heeft). Ze lezen met een decoder die is gemaakt van wat Chrome voor elke byte
en elk bytepaar las, eenmalig gemeten en vastgelegd in `tests/fixtures/chrome.json.gz`.

## Gebruik

1. **Tekst herstellen**, het eerste tabblad: plak de tekst met vreemde tekens in het vak – de regel erboven zegt dat het
   vak ook een bestand aanneemt. Onder het lege vak staan een paar voorbeelden in de oorspronkelijke taal klaar; klik op
   een ervan om het te proberen.
2. De resultaten verschijnen zodra je stopt met typen, het beste eerst. Er worden er vijf getoond; **Toon nog N** toont
   de rest. Elk resultaat zegt hoe de tekst stukging – één zin voor elke keer dat hij verminkt werd – met labels voor
   wat er onderweg is gedaan: **2 keer verminkt**, **N tekens verloren**, **N onzichtbare tekens teruggezet**,
   **Ontbrekende escapetekens teruggezet**, **Letters samengevoegd**. **Nog N manieren om dezelfde tekst te krijgen**
   toont de andere paren tekensets die hem opleveren.
3. Klik op de kopieerknop van het resultaat dat goed leest. Was de tekst lang, dan worden alleen de eerste 20.000 tekens
   getoond, en bij kopiëren gaat alles mee.
4. **Oorspronkelijke taal** boven het vak zegt in welke taal de tekst stond. Eerst is de taal van de pagina gekozen;
   kies een andere, of **Elke taal**, als de tekst in een andere taal is – vooral bij een korte tekst, die kan lezen als
   een woord uit meerdere talen.
5. **Kies de tekensets zelf**, ingeklapt onder de resultaten: kies **Geschreven in** en **Gelezen als**, en de tekst
   wordt op die manier teruggelezen. De tool meldt het als de twee hetzelfde zijn, of als de tekst tekens bevat die niet
   bestaan in de tekenset waarin hij gelezen zou zijn.
6. **Bestand openen…** naast de oorspronkelijke taal opent een bestand in het vak; een bestand dat je op de tool sleept
   of in het vak plakt, opent daar ook. Het vak wordt de kaart van het bestand (met **Wis** daarop krijg je het lege vak
   terug), en de regel eronder zegt wat er is gevonden – geschreven in een tekenset, gemarkeerd door een byte order
   mark, alleen letters zonder accenten, cijfers en symbolen, leeg, of geen tekstbestand. **Lezingen** toont het begin
   in vijf tekensets, en **Nog N tekensets** in de rest; kies de tekenset die goed leest. Het voorbeeld toont het hele
   bestand in die tekenset, met hoeveel tekens niet konden worden gelezen.
7. Kies de **BOM** – **Alleen CSV en TSV**, **Toevoegen** of **Weglaten** – en klik op **Download als UTF-8**.
8. **Uitleg**, het tweede tabblad, toont de lijst met onderwerpen en het gekozen onderwerp. **Probeer het** bij een
   patroon zet het in het vak van het tabblad ‘Tekst herstellen’ en zoekt het in de taal van het voorbeeld.

## Gebruik in een pagina

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

Het element heeft geen eigen attributen.

- De taal is de `lang` van het element of van de dichtstbijzijnde voorouder – meestal `<html lang>` – en verandert mee.
  Alleen als geen enkel element een taal opgeeft, wordt de taal van de browser gebruikt. De talen zijn `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (Spanje) `es-419` (Latijns-Amerika) `fr` `pt` (Portugal) `pt-br` (Brazilië) `vi` `de`
  `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags zoals `zh-TW` of `pt-BR` worden omgezet. In het Arabisch is de tool
  van rechts naar links opgemaakt, terwijl namen van tekensets, cijfers en code van links naar rechts blijven staan; een
  geplakte tekst houdt zijn eigen richting.
- Licht of donker komt van de CSS-eigenschap `color-scheme`, standaard de instelling van het apparaat. Om de donkere
  modus van de pagina te volgen, geef je het element een eigen waarde: `mojibake-fixer { color-scheme: inherit; }` neemt
  die van de pagina over, of `mojibake-fixer { color-scheme: dark; }` zolang de pagina donker is. Browsers zonder
  `light-dark()` (Chrome en Edge vóór 123, Firefox vóór 120, Safari vóór 17.5) tonen de lichte kleuren.
- Het element vult de breedte die zijn container biedt en herschikt zichzelf wanneer die smal is.
- `localStorage` bewaart één item, `mojibake-fixer:preferences`: de oorspronkelijke taal, de BOM en het tabblad dat het
  laatst is gebruikt. De geplakte tekst, de geopende bestanden, hun namen en wat eruit komt, worden nooit bewaard. Een
  oorspronkelijke taal of een BOM die in een ander tabblad van de browser wordt gekozen, wordt hier gevolgd.
- Het adres van de pagina zegt welk tabblad open is – `?tab=fix` of `?tab=explain` – zodat naar elk tabblad kan worden
  gelinkt. Zonder `tab` opent het tabblad dat het laatst is gebruikt. Het element schrijft de parameter met
  `history.replaceState` en laat alle andere parameters zoals ze zijn. Wat wordt geplakt, komt nooit in het adres.
- Wat de gebruiker doet, gaat naar buiten als een `mojibake-fixer`-event dat bubbelt en composed is. De `detail` daarvan
  bevat soorten, tekensets en getallen, nooit de geplakte tekst, wat eruit komt, de naam van een bestand of wat erin
  staat:

  | `detail.type` | Verzonden                                                                                                                                      | Andere velden                                                                                                                                                                                                                                                                    |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `fix`         | wanneer een tekst is doorzocht en 1,5 seconde hetzelfde is gebleven; dezelfde tekst in dezelfde taal wordt niet twee keer achter elkaar geteld | `verdict` (`intact` `sure` `unsure` `lost`), `count` – resultaten, `written` en `read` – hoe het eerste resultaat de eerste keer verminkt werd (tekenset-id's zoals `utf-8` en `windows-1252`, of `none`), `layers` – hoe vaak het verminkt werd, `language` (een taal of `any`) |
  | `copy`        | wanneer een resultaat, of wat uit zelf gekozen tekensets kwam, wordt gekopieerd                                                                | `source` (`candidate` `manual`), `rank` – `1` voor het eerste resultaat, `0` voor zelf gekozen tekensets                                                                                                                                                                         |
  | `manual`      | wanneer tekensets zelf worden gekozen                                                                                                          | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                                              |
  | `file`        | wanneer een bestand wordt geopend                                                                                                              | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` – de eerste lezing, of `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                                                         |
  | `charset`     | wanneer voor het bestand een andere tekenset wordt gekozen dan de eerst gevonden                                                               | `charset`                                                                                                                                                                                                                                                                        |
  | `download`    | wanneer het bestand als UTF-8 wordt opgeslagen                                                                                                 | `charset` – de tekenset waarin het is gelezen, `bom` (`true` `false`)                                                                                                                                                                                                            |
  | `setting`     | wanneer de oorspronkelijke taal of de BOM wordt gewijzigd                                                                                      | `setting` (`language` `bom`), `value` – een taal, `any` of `page`; of `auto` `on` `off`                                                                                                                                                                                          |
  | `tab`         | wanneer een tabblad wordt gekozen                                                                                                              | `tab` (`fix` `explain`)                                                                                                                                                                                                                                                          |
  | `explain`     | wanneer een onderwerp van de uitleg wordt geopend                                                                                              | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                                                  |
  | `example`     | wanneer een voorbeeld wordt geprobeerd op het tabblad ‘Tekst herstellen’                                                                       | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                                       |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` en de typen `FixerEvent` en `Locale` worden geëxporteerd.

Een eigen build kan twee onderdelen aan de tool toevoegen. `buttonRowItem()` geeft een Svelte-component die aan het eind
van de rij tabbladen wordt getekend (bijvoorbeeld een ronde knop met de klasse `icon-button`), en `footer()` een
component die helemaal onderaan wordt getekend; elk krijgt de getoonde taal mee (`{ language }`, het type `PartProps`)
en staat binnen de shadow root van de tool, in de kleuren ervan (de custom properties `--mf-*`):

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

`src/app/index.ts` registreert niets, zodat de subklasse de naam `mojibake-fixer` kan aannemen. De broncode gebruikt de
padaliassen die in `vite.config.ts` zijn ingesteld (`$domain`, `$data`, `$presentation`, `$ui`) en laadt de worker met
`new Worker(new URL(…, import.meta.url))`; een build die de broncode compileert, heeft dezelfde aliassen nodig en moet
de worker bundelen (Vite doet dat).

## Structuur

```
src/
├── domain/         de tekensets, tekst terugzetten naar bytes en die opnieuw lezen, de lagen, wat wordt teruggezet, de score, wat verloren ging, de tekenset van een bestand vinden, de voorkeuren (geen invoer of uitvoer)
├── data/           de decoders van de browser, IBM437, de worker en wat erin draait, localStorage, het klembord, bestanden en downloads, het adres en de taal van de pagina
├── presentation/   wat de interface tekent: het herstellen, het bestand, de tabbladen, de uitleg en de voorbeelden ervan, de events, de taal
├── ui/             de interface (Svelte), de teksten ervan in 22 talen (words/), de uitleg in 22 talen (explain/)
└── app/            het element <mojibake-fixer> – index.ts is de publieke API en registreert niets, main.ts is het startpunt van de bundel
tests/              Vitest – de verminkingen uit het experiment en andere voorbeelden, meer dan eens verminkte tekst, wat wordt teruggezet en wat verloren gaat, bestanden, de voorkeuren en het adres, de teksten en de uitleg; fixtures/ bevat wat Chrome leest
scripts/            de controle dat elke import naar binnen wijst: ui → presentation → domain ← data
licenses/           de licentie van Unicode voor de IBM437-tabel, waar de volgordes van de Hangul-lettergrepen en de Chinese karakters vandaan komen, en CC BY-SA 4.0
docs/               deze README's
index.html          de demopagina
```

Alleen `ui` en `app` importeren Svelte; `npm run check` controleert dat. De teksten van elke taal hebben dezelfde
sleutels en placeholders als het Engels; ook dat controleren de typechecker en de tests.

## Beperkingen

- Wat verloren is, komt niet terug: � en `???` staan waar de oorspronkelijke tekens zijn weggegooid, voordat de tekst
  hier kwam. Heb je het oorspronkelijke bestand nog, open dan dat bestand.
- De resultaten worden gerangschikt op een score, niet op zekerheid: een korte tekst – een woord of twee – kan lezen als
  een woord uit meerdere talen, en het juiste resultaat staat misschien alleen bovenaan als de juiste oorspronkelijke
  taal is gekozen.
- Verminking wordt tot drie keer teruggedraaid.
- Alleen tekensets worden teruggedraaid. Tekst die op een andere manier is geëscapet – HTML-entiteiten,
  percent-encoding, Base64, `\u`-escapes – wordt niet gedecodeerd.
- UTF-32, UTF-7 en EBCDIC worden niet gelezen, omdat browsers ze niet lezen; ISO-8859-1 wordt gelezen als Windows-1252
  en gb18030 als GBK, zoals browsers doen.
- Bestanden worden alleen als UTF-8 opgeslagen; opslaan in een oude tekenset wordt niet aangeboden. Bestanden groter dan
  10 MB worden niet geopend, en het voorbeeld toont de eerste 20.000 tekens (de download bevat alles).
- De bestandsnamen in een zipbestand worden hersteld als ze als tekst worden geplakt; zipbestanden zelf worden niet
  geopend.

## Licentie

MIT – zie [LICENSE](../LICENSE). De volgordes van de Hangul-lettergrepen en de Chinese karakters in
`src/domain/hangul.ts` en `src/domain/han.ts`: CC BY-SA 4.0 – zie
[licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt). De licenties van Svelte, van de
IBM437-tabel van Unicode en van deze volgordes staan in `THIRD_PARTY_LICENSES.txt`, dat door de build wordt geschreven.
Het pictogram bovenaan: CC BY-SA 4.0 – zie [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
