<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Appsymbol"></p>

<h1 align="center">Fixa konstiga tecken</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/sv/services/mojibake-fixer/">Webbplats</a> · <a href="https://hobbyworker.me/sv/projects/mojibake-fixer/">Blogg</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <b>Svenska</b> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

En webbkomponent som gör om text med konstiga tecken – som `cafÃ©`, `ì•ˆë…•` eller `ÇÑ±Û`, internationellt kallat
mojibake (文字化け) – till det som skrevs: ”café”, ”안녕” och ”한글”. Klistra in texten, så hittar verktyget
teckenuppsättningen som texten skrevs i och den som den felaktigt lästes som, reder ut text som förvanskats två eller
tre gånger och säger till när tecken har gått förlorade för gott. En fil som sparats i en gammal teckenuppsättning kan
öppnas, läsas i rätt teckenuppsättning och sparas som UTF-8. Allt sker i webbläsaren: texten som klistras in, filerna
som öppnas och det som kommer tillbaka skickas aldrig någonstans.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Verktyget ”Fixa konstiga tecken” på fliken ”Fixa text” med ”Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.” inklistrat: det första förslaget, märkt ”Mest sannolik” och ”Förvanskad 2 gånger”, är ”Le café est déjà fermé à midi.”, med sin orsak – skriven i UTF-8, läst som Windows-1252, sedan sparad som UTF-8 och läst som Windows-1252 igen – och en kopieringsknapp, ovanför det andra förslaget">
  </picture>
</p>

| Hur det ser ut    | Vad det var | Vad som hände                                           |
| ----------------- | ----------- | ------------------------------------------------------- |
| `cafÃ©`           | café        | UTF-8 läst som Windows-1252                             |
| `ì•ˆë…•`          | 안녕        | Koreanska i UTF-8 läst som Windows-1252                 |
| `æ—¥æœ¬èªž`       | 日本語      | Japanska i UTF-8 läst som Windows-1252                  |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет      | Ryska i UTF-8 läst som Windows-1252                     |
| `ÇÑ±Û`            | 한글        | Koreanska i EUC-KR läst som Windows-1252                |
| `Ïðèâåò`          | Привет      | Ryska i Windows-1251 läst som Windows-1252              |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは  | Japanska i UTF-8 läst som Shift_JIS                     |
| `浣犲ソ`          | 你好        | Kinesiska i UTF-8 läst som GBK                          |
| `cafÃƒÂ©`         | café        | UTF-8 läst som Windows-1252, två gånger                 |
| `�ѱ�`             | 한글        | Koreanska i EUC-KR läst som UTF-8 – förlorat            |
| `占쏙옙`          | —           | två � sparade som UTF-8 och lästa som EUC-KR – förlorat |

- **Fixa text** – klistra in text med konstiga tecken, så börjar sökningen så fort du slutar skriva. Texten görs om till
  byte i var och en av de 36 teckenuppsättningar som den kan ha lästs som, och dessa byte läses i var och en av de 37
  som den kan ha skrivits i: alla teckenuppsättningar som webbläsare läser, och IBM437, som filnamn i zip-filer skrevs
  i. Varje tolkning får poäng efter hur mycket den liknar text på det valda språket, och förslagen listas med det bästa
  först; det första kallas **Mest sannolik** bara när det ligger klart före. Varje förslag säger hur texten gick sönder
  (”Skriven i UTF-8, läst som Windows-1252.”), hur många andra par av teckenuppsättningar som ger samma text, och har en
  kopieringsknapp. Poängen visas inte.
- **Förvanskad flera gånger** – text med konstiga tecken som har sparats och förvanskats igen reds ut ett lager i taget,
  upp till tre, och varje lager får en egen mening (”Sedan sparad som UTF-8 och läst som Windows-1252 igen.”).
- **Återställt** – de osynliga tecken som försvinner när text med konstiga tecken kopieras (byte som Windows-1252 visar
  som ingenting, ett hårt mellanslag som har blivit ett vanligt mellanslag) och de escape-tecken som saknas i
  ISO-2022-JP. I teckenuppsättningar där mer än en bytesekvens läses som samma tecken (Shift_JIS, Big5, EUC-JP, GBK)
  prövas varje sekvens.
- **Det som inte kommer tillbaka** – � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申` och `???` känns igen, och verktyget
  säger varför det som stod där är borta. När bara en del av en text har gått förlorad kommer resten tillbaka runt
  omkring, och de förlorade tecknen räknas.
- **Text utan konstiga tecken** – när inget förslag går att läsa bättre än texten som den är säger verktyget ”Den här
  texten verkar inte ha konstiga tecken.” och håller förslagen bakom **Visa förslag ändå**.
- **Ursprungligt språk** – språket texten var skriven på innan den gick sönder: sidans som standard, ett av 20 –
  koreanska, japanska, kinesiska (förenklad och traditionell), engelska, spanska, franska, portugisiska, tyska,
  italienska, nederländska, svenska, indonesiska, polska, turkiska, vietnamesiska, ryska, thai, arabiska och hindi –
  eller valfritt språk. Det säger vilka bokstäver en oskadad text använder och vilka gamla teckenuppsättningar den
  troligen har lagrats i.
- **Välj teckenuppsättningar själv** – när du vet vilken teckenuppsättning texten skrevs i och vilken den lästes som,
  läs tillbaka den på det sättet.
- **Isärtagna bokstäver** – ett filnamn som skapats på en Mac och som dyker upp någon annanstans som `ㅎㅏㄴㄱㅡㄹ`
  (uppdelat, NFD) sätts ihop igen.
- **Filer** – öppna en textfil i samma ruta, eller släpp den på verktyget, upp till 10 MB: TXT, CSV, SRT, SMI, HTML med
  flera. Rutan blir filens kort, och verktyget säger vilken teckenuppsättning den skrevs i – utifrån dess byte order
  mark, eller genom att läsa den i alla teckenuppsättningar –, visar hur dess början läses i varje teckenuppsättning att
  välja mellan, förhandsvisar hela filen i den valda och sparar den som UTF-8 (`name-utf8.csv`), med en byte order mark
  för CSV- och TSV-filer – Excel öppnar en UTF-8-CSV som den är när den börjar med en sådan – eller alltid, eller
  aldrig. Radslut lämnas som de är.
- **Guide** – den andra fliken förklarar varför det blir konstiga tecken, hur man hittar orsaken utifrån hur texten ser
  ut (tio mönster, vart och ett förvanskat av webbläsaren själv när verktyget öppnas, med **Prova** för att återställa
  ett), vilken text som inte går att få tillbaka, hur man slipper konstiga tecken och vad verktyget gör.

<p align="center"><img src="../.github/file.png" width="720" alt="Fliken ”Fixa text” med fruits.csv, 80 byte, öppnad i stället för texten: ”Skriven i Shift_JIS.”, sedan ”Tolkningar” – Shift_JIS vald och läst som en lista med frukter på japanska, sedan EUC-JP med 24 oläsliga tecken, Big5 med 13, GBK och UTF-8 med 23 oläsliga tecken – och en knapp för 29 teckenuppsättningar till, en förhandsvisning av hela filen i Shift_JIS, BOM-inställningen ”Bara CSV och TSV” och ”Ladda ned som UTF-8”, sparad som fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Fliken ”Guide” öppen på ”Hitta orsaken utifrån utseendet”: listan över ämnen till vänster, och till höger mönstren – café som cafÃ©, 안녕하세요, 日本語 och Привет i UTF-8 lästa som Windows-1252, och 한글 i EUC-KR läst som Windows-1252 – vart och ett med vad som kännetecknar det och en knapp ”Prova”"></p>

Varje teckenuppsättning läses med webbläsarens egna avkodare (`TextDecoder`), och tabellen som gör om tecken till byte
igen byggs av dem första gången den behövs – så det som återställs är det som just den webbläsaren läser, och inget
behöver laddas ned för det. IBM437, som ingen webbläsare läser, kommer från Unicodes tabell (`CP437.TXT`). Koreanska,
japanska och kinesiska får poäng efter hur ofta varje hangulstavelse och varje kinesiskt tecken skrivs, räknat i
trädbanker från Universal Dependencies. Sökningen och läsningen av filer körs i en Web Worker, så sidan stannar inte upp
medan en lång text eller en stor fil läses.

Verktyget finns på 22 språk – engelska, koreanska, japanska, kinesiska (förenklad och traditionell), tyska, spanska
(Spanien och Latinamerika), franska, italienska, portugisiska (Portugal och Brasilien), nederländska, svenska, polska,
ryska, turkiska, arabiska, hindi, thai, indonesiska och vietnamesiska – och följer språket på den sida där det ligger.
För andra språk visas engelska. Färgerna följer enhetens ljusa eller mörka inställning, eller sidans egen när sidan
skickar den vidare.

Källkoden i det här arkivet är MIT-licensierad, utom ordningarna på hangulstavelserna och de kinesiska tecknen i
`src/domain/hangul.ts` och `src/domain/han.ts`: de har räknats fram ur trädbankerna och har samma licens som dessa,
CC BY-SA 4.0 ([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)). Ikonen högst upp visas
som referens: den omfattas inte av MIT-licensen utan av CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), och byggen från det här arkivet innehåller den inte.

## Prova

Verktyget ”Fixa konstiga tecken” finns på [hobbyworker.me](https://hobbyworker.me/sv/services/mojibake-fixer/), på alla
22 språk.

## Krav

- En aktuell webbläsare: Chrome eller Edge 111 eller senare, Safari 16.4 eller senare, Firefox 114 eller senare.
- Verktyget kontaktar ingenting: det gör inga anrop utöver att läsa in sina egna filer – modulen, dess chunkar och dess
  worker, alla från mappen där modulen ligger. En Content Security Policy måste tillåta de filerna (`script-src 'self'`,
  och `worker-src 'self'` om policyn anger det) och de stilar som elementet lägger i sin egen shadow root
  (`style-src 'unsafe-inline'`).
- Kopiering använder webbläsarens urklipp, som en sida bara har tillgång till över HTTPS (eller på `localhost`). På
  andra ställen säger en kopieringsknapp att den inte kunde kopiera, och texten kan markeras och kopieras för hand.

## Bygga

```sh
npm install
npm run dev     # demosidan på port 5196, med växlare för språk, tema och bredd
npm test        # enhetstester (Vitest)
npm run build   # dist/mojibake-fixer.js, dess chunkar, dess worker och THIRD_PARTY_LICENSES.txt
```

Bygge och tester har kontrollerats med Node.js 24.

`dist/mojibake-fixer.js` är en ES-modul som innehåller Svelte och registrerar `<mojibake-fixer>` när den läses in.
Bredvid den ligger filerna som den läser in vid behov: dess worker (`mojibake-fixer-worker-….js`), guiden på engelska
(`mojibake-fixer-en-….js`) och för varje annat språk dess texter och dess guide (två filer med namnet
`mojibake-fixer-ko-….js`). Håll dem i en och samma mapp, och skicka med `THIRD_PARTY_LICENSES.txt`.

Testerna körs i Node, vars `TextDecoder` läser EUC-KR, Big5, EUC-JP och Shift_JIS annorlunda än webbläsare (den saknar
tusentals tecken som Chrome har). De läser med en avkodare som byggts av det som Chrome läste för varje byte och
bytepar, uppmätt en gång och sparat i `tests/fixtures/chrome.json.gz`.

## Användning

1. **Fixa text**, den första fliken: klistra in texten med konstiga tecken i rutan – raden ovanför säger att rutan också
   tar emot en fil. Några exempel på originalspråket väntar under den tomma rutan; tryck på ett för att prova det.
2. Förslagen visas så fort du slutar skriva, det bästa först. Fem visas; **Visa N till** visar resten. Varje förslag
   säger hur texten gick sönder – en mening för varje gång den förvanskades – med etiketter för det som gjorts på vägen:
   **Förvanskad 2 gånger**, **N tecken förlorade**, **N osynliga tecken återställda**,
   **Saknade escape-tecken återställda**, **Bokstäver ihopsatta**. **N andra vägar till samma text** listar de andra
   paren av teckenuppsättningar som ger den.
3. Tryck på kopieringsknappen för det förslag som läses rätt. Om texten var lång visas bara de första 20 000 tecknen,
   och kopieringen tar med allt.
4. **Ursprungligt språk** ovanför rutan säger vilket språk texten var skriven på. Sidans språk är valt från början; välj
   ett annat, eller **Alla språk**, när texten är på ett annat – särskilt en kort text, som kan läsas som ett ord på
   flera språk.
5. **Välj teckenuppsättningar själv**, ihopfällt under förslagen: välj **Skriven i** och **Läst som**, så läses texten
   tillbaka på det sättet. Verktyget säger till när de två är samma, eller när texten har tecken som inte finns i den
   teckenuppsättning den lästes som.
6. **Öppna fil…** bredvid det ursprungliga språket öppnar en fil i rutan; en fil som släpps på verktyget eller klistras
   in i rutan öppnas också. Rutan blir filens kort (**Rensa** på kortet tar tillbaka den tomma rutan), och raden under
   säger vad som hittades – skriven i en teckenuppsättning, märkt med en byte order mark, bara engelska bokstäver,
   siffror och symboler, tom eller inte en textfil. **Tolkningar** visar dess början i fem teckenuppsättningar, och
   **N teckenuppsättningar till** i resten; välj den som läses rätt. Förhandsvisningen visar hela filen i den
   teckenuppsättningen, med hur många tecken som inte kunde läsas.
7. Välj **BOM** – **Bara CSV och TSV**, **Lägg till** eller **Utelämna** – och tryck på **Ladda ned som UTF-8**.
8. **Guide**, den andra fliken, listar ämnena och visar det som valts. **Prova** vid ett mönster lägger det i rutan på
   fliken ”Fixa text” och söker igenom det på exemplets språk.

## Användning på en sida

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

Elementet har inga egna attribut.

- Språket är elementets `lang` eller den närmaste förfaderns – oftast `<html lang>` – och följer med när det ändras.
  Bara när inget element anger något språk används webbläsarens språk. Språken är `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (Spanien) `es-419` (Latinamerika) `fr` `pt` (Portugal) `pt-br` (Brasilien) `vi` `de` `it` `pl` `ru` `th`
  `ar` `nl` `sv` `tr` `hi`; taggar som `zh-TW` eller `pt-BR` mappas till rätt språk. På arabiska är verktyget upplagt
  från höger till vänster, medan namn på teckenuppsättningar, siffror och kod står kvar från vänster till höger; en
  inklistrad text behåller sin egen riktning.
- Ljust eller mörkt kommer från CSS-egenskapen `color-scheme`, som standard enhetens inställning. Om elementet ska följa
  sidans mörka läge ger du det ett eget värde: `mojibake-fixer { color-scheme: inherit; }` tar över sidans, eller
  `mojibake-fixer { color-scheme: dark; }` medan sidan är mörk. Webbläsare utan `light-dark()` (Chrome och Edge före
  123, Firefox före 120, Safari före 17.5) visar de ljusa färgerna.
- Elementet fyller den bredd som dess behållare ger det och ordnar om sig när den är smal.
- `localStorage` innehåller en enda post, `mojibake-fixer:preferences`: det ursprungliga språket, BOM och den flik som
  användes senast. Texten som klistras in, filerna som öppnas, deras namn och det som kommer tillbaka sparas aldrig. Ett
  ursprungligt språk eller en BOM som väljs i en annan flik i webbläsaren följs även här.
- Sidans adress anger vilken flik som är öppen – `?tab=fix` eller `?tab=explain` – så det går att länka till var och en.
  Utan `tab` öppnas den flik som användes senast. Elementet skriver parametern med `history.replaceState` och låter alla
  andra parametrar vara. Det som klistras in läggs aldrig i adressen.
- Det användaren gör skickas ut som händelsen `mojibake-fixer`, som bubblar och är composed. Dess `detail` innehåller
  typer, teckenuppsättningar och tal, aldrig texten som klistrats in, det som kommer tillbaka, en fils namn eller vad
  den innehåller:

  | `detail.type` | Skickas                                                                                                                      | Övriga fält                                                                                                                                                                                                                                                                                                      |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `fix`         | när en text har sökts igenom och har varit oförändrad i 1,5 sekunder; samma text på samma språk räknas inte två gånger i rad | `verdict` (`intact` `sure` `unsure` `lost`), `count` – antalet förslag, `written` och `read` – hur det första förslaget förvanskades första gången (id:n för teckenuppsättningar som `utf-8` och `windows-1252`, eller `none`), `layers` – hur många gånger det förvanskades, `language` (ett språk eller `any`) |
  | `copy`        | när ett förslag, eller det som kom ut av teckenuppsättningar valda för hand, kopieras                                        | `source` (`candidate` `manual`), `rank` – `1` för det första förslaget, `0` för teckenuppsättningar valda för hand                                                                                                                                                                                               |
  | `manual`      | när teckenuppsättningar väljs för hand                                                                                       | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                                                                              |
  | `file`        | när en fil öppnas                                                                                                            | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` – den första tolkningen, eller `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                                                                                 |
  | `charset`     | när en annan teckenuppsättning väljs för filen än den som hittades först                                                     | `charset`                                                                                                                                                                                                                                                                                                        |
  | `download`    | när filen sparas som UTF-8                                                                                                   | `charset` – den som filen lästes i, `bom` (`true` `false`)                                                                                                                                                                                                                                                       |
  | `setting`     | när det ursprungliga språket eller BOM ändras                                                                                | `setting` (`language` `bom`), `value` – ett språk, `any` eller `page`; eller `auto` `on` `off`                                                                                                                                                                                                                   |
  | `tab`         | när en flik väljs                                                                                                            | `tab` (`fix` `explain`)                                                                                                                                                                                                                                                                                          |
  | `explain`     | när ett ämne i guiden öppnas                                                                                                 | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                                                                                  |
  | `example`     | när ett exempel provas på fliken ”Fixa text”                                                                                 | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                                                                       |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` och typerna `FixerEvent` och `Locale` exporteras.

Ett eget bygge kan lägga till två delar i verktyget. `buttonRowItem()` ger en Svelte-komponent som ritas i slutet av
raden med flikar (till exempel en rund knapp med klassen `icon-button`), och `footer()` en som ritas längst ned; var och
en får det språk som visas (`{ language }`, typen `PartProps`) och ligger inuti verktygets shadow root, i dess färger
(de anpassade egenskaperna `--mf-*`):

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

`src/app/index.ts` registrerar ingenting, så underklassen kan ta namnet `mojibake-fixer`. Källkoden är skriven med de
sökvägsalias som ställs in i `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) och läser in sin worker med
`new Worker(new URL(…, import.meta.url))`; ett bygge som kompilerar den behöver samma alias och måste bunta ihop workern
(det gör Vite).

## Struktur

```
src/
├── domain/         teckenuppsättningarna, att göra om text till byte och läsa dem igen, lagren, det som återställs, poängen, det som gått förlorat, att hitta en fils teckenuppsättning, inställningarna (ingen in- eller utmatning)
├── data/           webbläsarens avkodare, IBM437, workern och det som körs i den, localStorage, urklipp, filer och nedladdningar, sidans adress och språk
├── presentation/   det som gränssnittet ritar: fixandet, filen, flikarna, guiden och dess exempel, händelserna, språket
├── ui/             gränssnittet (Svelte), dess texter på 22 språk (words/), guiden på 22 språk (explain/)
└── app/            elementet <mojibake-fixer> – index.ts är det publika API:et och registrerar ingenting, main.ts är bundelns ingångspunkt
tests/              Vitest – experimentets förvanskningar och andra exempel, text som förvanskats mer än en gång, det som återställs och det som går förlorat, filer, inställningarna och adressen, texterna och guiden; fixtures/ innehåller det som Chrome läser
scripts/            kontrollen av att varje import pekar inåt: ui → presentation → domain ← data
licenses/           Unicodes licens för IBM437-tabellen, var ordningarna på hangulstavelserna och de kinesiska tecknen kommer ifrån, och CC BY-SA 4.0
docs/               dessa README-filer
index.html          demosidan
```

Bara `ui` och `app` importerar Svelte; det kontrolleras av `npm run check`. Varje språks texter har samma nycklar och
platshållare som de engelska; det kontrolleras också, av typkontrollen och testerna.

## Begränsningar

- Det som har gått förlorat kommer inte tillbaka: � och `???` står där de ursprungliga tecknen kastades bort, innan
  texten kom hit. Om originalfilen fortfarande finns kvar, öppna den i stället.
- Förslagen rangordnas efter poäng, inte efter säker kunskap: en kort text – ett ord eller två – kan läsas som ett ord
  på flera språk, och det rätta förslaget hamnar kanske först bara när rätt ursprungligt språk är valt.
- Förvanskning reds ut upp till tre gånger.
- Bara teckenuppsättningar reds ut. Text som har kodats på andra sätt – HTML-entiteter, procentkodning, Base64,
  `\u`-escapes – avkodas inte.
- UTF-32, UTF-7 och EBCDIC läses inte, eftersom webbläsare inte läser dem; ISO-8859-1 läses som Windows-1252 och gb18030
  som GBK, som webbläsare gör.
- Filer sparas bara som UTF-8; att spara i en gammal teckenuppsättning erbjuds inte. Filer större än 10 MB öppnas inte,
  och förhandsvisningen visar de första 20 000 tecknen (nedladdningen innehåller allt).
- Namnen i en zip-fil fixas när de klistras in som text; själva zip-filerna öppnas inte.

## Licens

MIT – se [LICENSE](../LICENSE). Ordningarna på hangulstavelserna och de kinesiska tecknen i `src/domain/hangul.ts` och
`src/domain/han.ts`: CC BY-SA 4.0 – se [licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt).
Licenserna för Svelte, för Unicodes IBM437-tabell och för dessa ordningar finns i `THIRD_PARTY_LICENSES.txt`, som bygget
skriver. Ikonen högst upp: CC BY-SA 4.0 – se [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
