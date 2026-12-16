<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ikona aplikacji"></p>

<h1 align="center">Naprawa krzaczków</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pl/services/mojibake-fixer/">Strona internetowa</a> · <a href="https://hobbyworker.me/pl/projects/mojibake-fixer/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <b>Polski</b> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Komponent webowy, który zamienia krzaczki — czyli mojibake, np. `cafÃ©`, `ì•ˆë…•` czy `ÇÑ±Û` — z powrotem w to, co
zostało napisane: „café”, „안녕” i „한글”. Wklej tekst, a narzędzie znajdzie zestaw znaków, w którym go zapisano, i ten,
w którym został błędnie odczytany, odwróci tekst zniekształcony dwa lub trzy razy i powie, gdy jakieś znaki zginęły
bezpowrotnie. Plik zapisany w starym zestawie znaków można otworzyć, odczytać we właściwym i zapisać jako UTF-8.
Wszystko odbywa się w przeglądarce: wklejony tekst, otwarte pliki i wynik nigdy nie są nigdzie wysyłane.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Naprawa krzaczków na karcie Napraw tekst z wklejonym tekstem „Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.”: pierwszy wynik, oznaczony jako Najbardziej prawdopodobny i Zniekształcony 2 razy, to „Le café est déjà fermé à midi.”, z przyczyną — zapisany w UTF-8, odczytany jako Windows-1252, potem zapisany jako UTF-8 i ponownie odczytany jako Windows-1252 — i przyciskiem kopiowania, nad drugim wynikiem">
  </picture>
</p>

| Jak wygląda       | Co to było | Co się stało                                                 |
| ----------------- | ---------- | ------------------------------------------------------------ |
| `cafÃ©`           | café       | UTF-8 odczytany jako Windows-1252                            |
| `ì•ˆë…•`          | 안녕       | koreański w UTF-8 odczytany jako Windows-1252                |
| `æ—¥æœ¬èªž`       | 日本語     | japoński w UTF-8 odczytany jako Windows-1252                 |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет     | rosyjski w UTF-8 odczytany jako Windows-1252                 |
| `ÇÑ±Û`            | 한글       | koreański w EUC-KR odczytany jako Windows-1252               |
| `Ïðèâåò`          | Привет     | rosyjski w Windows-1251 odczytany jako Windows-1252          |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは | japoński w UTF-8 odczytany jako Shift_JIS                    |
| `浣犲ソ`          | 你好       | chiński w UTF-8 odczytany jako GBK                           |
| `cafÃƒÂ©`         | café       | UTF-8 odczytany jako Windows-1252, dwa razy                  |
| `�ѱ�`             | 한글       | koreański w EUC-KR odczytany jako UTF-8 — utracony           |
| `占쏙옙`          | —          | dwa � zapisane jako UTF-8 i odczytane jako EUC-KR — utracone |

- **Napraw tekst** — wklej tekst z krzaczkami, a wyszukiwanie zacznie się, gdy tylko przestaniesz pisać. Tekst jest
  zamieniany z powrotem na bajty w każdym z 36 zestawów znaków, w których mógł zostać odczytany, a te bajty są
  odczytywane w każdym z 37, w których mógł zostać zapisany: we wszystkich zestawach znaków obsługiwanych przez
  przeglądarki oraz w IBM437, w którym zapisywano nazwy plików w archiwach zip. Każdy odczyt dostaje punkty za to, na
  ile przypomina tekst w wybranym języku, a wyniki są układane od najlepszego; pierwszy jest oznaczany jako
  **Najbardziej prawdopodobny** tylko wtedy, gdy wyraźnie wyprzedza pozostałe. Każdy wynik mówi, jak powstały krzaczki
  („Zapisany w UTF-8, odczytany jako Windows-1252.”) i ile innych par zestawów znaków daje ten sam tekst, a także ma
  przycisk kopiowania. Punkty nie są pokazywane.
- **Wielokrotne zniekształcenie** — tekst z krzaczkami, który zapisano i który znów się zniekształcił, jest odwracany
  warstwa po warstwie, maksymalnie do trzech, a każda warstwa dostaje własne zdanie („Potem zapisany jako UTF-8 i
  ponownie odczytany jako Windows-1252.”).
- **Co jest uzupełniane** — niewidoczne znaki, które gubią się przy kopiowaniu krzaczków (bajty, których Windows-1252
  nie wyświetla, twarda spacja zamieniona w zwykłą), oraz brakujące znaki ucieczki ISO-2022-JP. W zestawach znaków, w
  których więcej niż jeden ciąg bajtów odczytuje się jako ten sam znak (Shift_JIS, Big5, EUC-JP, GBK), sprawdzany jest
  każdy ciąg.
- **Czego nie da się odzyskać** — � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申` i `???` są rozpoznawane, a narzędzie
  wyjaśnia, dlaczego to, co tam było, przepadło. Gdy utracona została tylko część tekstu, reszta zostaje odzyskana wokół
  niej, a utracone znaki są liczone.
- **Tekst bez krzaczków** — gdy żaden wynik nie czyta się lepiej niż tekst w obecnej postaci, narzędzie wyświetla
  komunikat „W tym tekście nie widać krzaczków.” i chowa wyniki pod przyciskiem **Pokaż wyniki mimo to**.
- **Język oryginału** — język, w którym był tekst, zanim pojawiły się krzaczki: domyślnie język strony, jeden z 20 —
  koreański, japoński, chiński (uproszczony i tradycyjny), angielski, hiszpański, francuski, portugalski, niemiecki,
  włoski, niderlandzki, szwedzki, indonezyjski, polski, turecki, wietnamski, rosyjski, tajski, arabski i hindi — albo
  dowolny język. Mówi, jakich liter używa poprawny tekst i w jakich starych zestawach znaków prawdopodobnie go
  przechowywano.
- **Wybierz zestawy znaków samodzielnie** — gdy wiesz, w jakim zestawie znaków tekst został zapisany i w jakim został
  odczytany, odczytaj go z powrotem w ten sposób.
- **Rozłożone litery** — nazwa pliku utworzona na Macu, która gdzie indziej wygląda jak `ㅎㅏㄴㄱㅡㄹ` (rozłożona, NFD),
  jest z powrotem składana.
- **Pliki** — otwórz plik tekstowy w tym samym polu albo upuść go na narzędzie, do 10 MB: TXT, CSV, SRT, SMI, HTML i
  inne. Pole zmienia się w kafelek pliku, a narzędzie mówi, w jakim zestawie znaków plik został zapisany — na podstawie
  znacznika kolejności bajtów (BOM) albo przez odczytanie go w każdym zestawie znaków — pokazuje, jak odczytuje się jego
  początek w każdym z zestawów znaków do wyboru, pokazuje podgląd całego pliku w wybranym zestawie i zapisuje go jako
  UTF-8 (`name-utf8.csv`) — ze znacznikiem kolejności bajtów w przypadku plików CSV i TSV (Excel poprawnie otwiera CSV w
  UTF-8, gdy zaczyna się on od takiego znacznika), albo zawsze, albo nigdy. Końce wierszy pozostają bez zmian.
- **Przewodnik** — druga karta wyjaśnia, skąd się biorą krzaczki, jak rozpoznać przyczynę po wyglądzie zniekształconego
  tekstu (dziesięć wzorów, każdy zniekształcany przez samą przeglądarkę przy otwarciu narzędzia, z przyciskiem
  **Wypróbuj**, który odwraca wybrany wzór), jakiego tekstu nie da się odzyskać, jak uniknąć krzaczków i co robi
  narzędzie.

<p align="center"><img src="../.github/file.png" width="720" alt="Karta Napraw tekst z plikiem fruits.csv, 80 bajtów, otwartym w miejscu tekstu: „Zapisany w Shift_JIS.”, potem Odczyty — wybrany Shift_JIS, w którym plik czyta się jako lista owoców po japońsku, potem EUC-JP z 24 nieczytelnymi znakami, Big5 z 13, GBK i UTF-8 z 23 nieczytelnymi znakami — oraz przycisk Więcej zestawów znaków (29), podgląd całego pliku w Shift_JIS, ustawienie BOM „Tylko CSV i TSV” i Pobierz jako UTF-8, który zapisuje plik jako fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Karta Przewodnik otwarta na temacie Jak rozpoznać przyczynę po wyglądzie: po lewej lista tematów, a po prawej wzory — café jako cafÃ©, 안녕하세요, 日本語 i Привет w UTF-8 odczytane jako Windows-1252 oraz 한글 w EUC-KR odczytane jako Windows-1252 — każdy z tym, co go wyróżnia, i przyciskiem Wypróbuj"></p>

Każdy zestaw znaków jest odczytywany własnymi dekoderami przeglądarki (`TextDecoder`), a tabela, która zamienia znaki z
powrotem na bajty, jest budowana z nich przy pierwszym użyciu — dzięki temu tekst jest odwracany dokładnie tak, jak
odczytuje go ta przeglądarka, i nie trzeba w tym celu niczego pobierać. IBM437, którego nie odczytuje żadna
przeglądarka, pochodzi z tabeli Unicode (`CP437.TXT`). W przypadku koreańskiego, japońskiego i chińskiego punkty zależą
od tego, jak często pisze się każdą sylabę hangul i każdy znak chiński — zliczono to w bankach drzew Universal
Dependencies. Wyszukiwanie i odczytywanie plików działają w Web Workerze, więc strona się nie zatrzymuje, gdy
odczytywany jest długi tekst lub duży plik.

Narzędzie jest dostępne w 22 językach — angielskim, koreańskim, japońskim, chińskim (uproszczonym i tradycyjnym),
niemieckim, hiszpańskim (Hiszpania i Ameryka Łacińska), francuskim, włoskim, portugalskim (Portugalia i Brazylia),
niderlandzkim, szwedzkim, polskim, rosyjskim, tureckim, arabskim, hindi, tajskim, indonezyjskim i wietnamskim — i używa
języka strony, na której się znajduje. W pozostałych językach wyświetla się po angielsku. Kolory odpowiadają jasnemu lub
ciemnemu ustawieniu urządzenia albo ustawieniu samej strony, jeśli strona je przekaże.

Kod źródłowy w tym repozytorium jest objęty licencją MIT, z wyjątkiem kolejności sylab hangul i znaków chińskich w
`src/domain/hangul.ts` i `src/domain/han.ts`: ustalono je na podstawie zliczeń w bankach drzew i, tak jak te banki, są
objęte licencją CC BY-SA 4.0 ([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)). Ikona na
górze jest pokazana wyłącznie poglądowo: nie obejmuje jej licencja MIT, lecz CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), i nie ma jej w kompilacjach zbudowanych z tego
repozytorium.

## Wypróbuj

Naprawa krzaczków działa na [hobbyworker.me](https://hobbyworker.me/pl/services/mojibake-fixer/), we wszystkich 22
językach.

## Wymagania

- Aktualna przeglądarka: Chrome lub Edge 111 albo nowsze, Safari 16.4 albo nowsze, Firefox 114 albo nowszy.
- Narzędzie z niczym się nie łączy: poza wczytaniem własnych plików — modułu, jego chunków i jego workera, wszystkich z
  folderu, w którym leży moduł — nie wysyła żadnych żądań. Content Security Policy musi zezwalać na te pliki
  (`script-src 'self'` oraz `worker-src 'self'`, jeśli polityka go ustawia) i na style, które element umieszcza we
  własnym shadow root (`style-src 'unsafe-inline'`).
- Kopiowanie korzysta ze schowka przeglądarki, do którego strona ma dostęp tylko przez HTTPS (albo na `localhost`). W
  innych przypadkach przycisk kopiowania informuje, że nie udało się skopiować, a tekst można zaznaczyć i skopiować
  ręcznie.

## Budowanie

```sh
npm install
npm run dev     # strona demonstracyjna na porcie 5196, z przełącznikami języka, motywu i szerokości
npm test        # testy jednostkowe (Vitest)
npm run build   # dist/mojibake-fixer.js, jego chunki, jego worker i THIRD_PARTY_LICENSES.txt
```

Budowanie i testy sprawdzono z Node.js 24.

`dist/mojibake-fixer.js` to moduł ES, który zawiera Svelte i po wczytaniu rejestruje `<mojibake-fixer>`. Obok niego leżą
pliki wczytywane w razie potrzeby: jego worker (`mojibake-fixer-worker-….js`), przewodnik po angielsku
(`mojibake-fixer-en-….js`) oraz — dla każdego innego języka — jego teksty i jego przewodnik (dwa pliki o nazwie
`mojibake-fixer-ko-….js`). Trzymaj je w jednym folderze i dołączaj do nich plik `THIRD_PARTY_LICENSES.txt`.

Testy działają w Node, którego `TextDecoder` odczytuje EUC-KR, Big5, EUC-JP i Shift_JIS inaczej niż przeglądarki
(brakuje mu tysięcy znaków, które ma Chrome). Testy odczytują tekst dekoderem zbudowanym z tego, co Chrome odczytał dla
każdego bajtu i każdej pary bajtów, zmierzonego raz i zapisanego w `tests/fixtures/chrome.json.gz`.

## Sposób użycia

1. **Napraw tekst**, pierwsza karta: wklej tekst z krzaczkami do pola — wiersz nad nim mówi, że pole przyjmuje też plik.
   Pod pustym polem czeka kilka przykładów w języku oryginału; naciśnij jeden, aby go wypróbować.
2. Wyniki pojawiają się, gdy tylko przestaniesz pisać, od najlepszego. Pokazywanych jest pięć; **Pokaż więcej (N)**
   pokazuje resztę. Każdy wynik mówi, jak powstały krzaczki — jedno zdanie na każde zniekształcenie — z etykietami tego,
   co zostało zrobione po drodze: **Zniekształcony 2 razy**, **Utracone znaki: N**, **Uzupełnione niewidoczne znaki:
   N**, **Uzupełnione brakujące znaki ucieczki**, **Litery złożone**. **Inne drogi do tego samego tekstu: N** wymienia
   pozostałe pary zestawów znaków, które go dają.
3. Naciśnij przycisk kopiowania przy tym, który czyta się poprawnie. Jeśli tekst był długi, pokazywanych jest tylko jego
   pierwszych 20 000 znaków, a kopiowany jest cały.
4. **Język oryginału** nad polem mówi, w jakim języku był tekst. Na początku wybrany jest język strony; wybierz inny
   albo **Dowolny język**, gdy tekst jest w innym języku — zwłaszcza gdy jest krótki, bo może się czytać jak słowo w
   kilku językach.
5. **Wybierz zestawy znaków samodzielnie**, zwinięte pod wynikami: wybierz **Zapisany w** i **Odczytany jako**, a tekst
   zostanie odczytany z powrotem w ten sposób. Narzędzie informuje, gdy oba zestawy są takie same albo gdy tekst zawiera
   znaki, których nie ma w zestawie, jako który został odczytany.
6. **Otwórz plik…** obok języka oryginału otwiera plik w polu; otwiera się tam też plik upuszczony na narzędzie albo
   wklejony do pola. Pole zmienia się w kafelek pliku (**Wyczyść** na kafelku przywraca puste pole), a wiersz pod nim
   mówi, co wykryto — zapis w danym zestawie znaków, znacznik kolejności bajtów, tylko litery alfabetu angielskiego,
   cyfry i symbole, pusty plik albo plik, który nie jest tekstowy. **Odczyty** pokazuje jego początek w pięciu zestawach
   znaków, a **Więcej zestawów znaków (N)** w pozostałych; wybierz ten, który czyta się poprawnie. Podgląd pokazuje cały
   plik w tym zestawie znaków wraz z liczbą znaków, których nie udało się odczytać.
7. Wybierz **BOM** — **Tylko CSV i TSV**, **Dodaj** albo **Pomiń** — i naciśnij **Pobierz jako UTF-8**.
8. **Przewodnik**, druga karta, zawiera listę tematów i pokazuje wybrany. **Wypróbuj** przy wzorze wstawia go do pola na
   karcie Napraw tekst i wyszukuje go w języku przykładu.

## Użycie na stronie

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

Element nie ma własnych atrybutów.

- Język to `lang` elementu albo najbliższego przodka — zwykle `<html lang>` — i zmienia się razem z nim. Języka
  przeglądarki używa się tylko wtedy, gdy żaden element go nie deklaruje. Języki to `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (Hiszpania) `es-419` (Ameryka Łacińska) `fr` `pt` (Portugalia) `pt-br` (Brazylia) `vi` `de` `it` `pl` `ru`
  `th` `ar` `nl` `sv` `tr` `hi`; znaczniki takie jak `zh-TW` czy `pt-BR` są odwzorowywane na odpowiedni język. W języku
  arabskim narzędzie ma układ od prawej do lewej, a nazwy zestawów znaków, cyfry i kod pozostają zapisane od lewej do
  prawej; wklejony tekst zachowuje własny kierunek.
- Tryb jasny lub ciemny wynika z właściwości CSS `color-scheme`, domyślnie z ustawienia urządzenia. Aby element podążał
  za trybem ciemnym strony, nadaj mu własną wartość: `mojibake-fixer { color-scheme: inherit; }` przejmuje ustawienie
  strony, albo `mojibake-fixer { color-scheme: dark; }` na czas, gdy strona jest ciemna. Przeglądarki bez `light-dark()`
  (Chrome i Edge przed wersją 123, Firefox przed 120, Safari przed 17.5) pokazują jasne kolory.
- Element wypełnia szerokość, którą daje mu kontener, i zmienia swój układ, gdy jest ona mała.
- W `localStorage` przechowywany jest jeden wpis, `mojibake-fixer:preferences`: język oryginału, BOM i ostatnio używana
  karta. Wklejony tekst, otwarte pliki, ich nazwy i wynik nigdy nie są przechowywane. Język oryginału lub BOM wybrany w
  innej karcie przeglądarki jest stosowany także tutaj.
- Adres strony wskazuje, która karta jest otwarta — `?tab=fix` albo `?tab=explain` — więc do każdej można podać link.
  Gdy nie ma `tab`, otwiera się ostatnio używana karta. Element zapisuje ten parametr za pomocą `history.replaceState`,
  a wszystkie pozostałe zostawia bez zmian. To, co zostało wklejone, nigdy nie trafia do adresu.
- To, co robi użytkownik, wychodzi na zewnątrz jako zdarzenie `mojibake-fixer`, które bąbelkuje i jest composed. Jego
  `detail` zawiera rodzaje, zestawy znaków i liczby, nigdy wklejony tekst, wynik, nazwę pliku ani jego zawartość:

  | `detail.type` | Wysyłane                                                                                                                             | Pozostałe pola                                                                                                                                                                                                                                                                                                |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `fix`         | gdy tekst został przeszukany i przez 1,5 sekundy się nie zmienił; ten sam tekst w tym samym języku nie jest liczony dwa razy z rzędu | `verdict` (`intact` `sure` `unsure` `lost`), `count` — liczba wyników, `written` i `read` — jak pierwszy wynik został zniekształcony za pierwszym razem (identyfikatory zestawów znaków, np. `utf-8` i `windows-1252`, albo `none`), `layers` — ile razy został zniekształcony, `language` (język albo `any`) |
  | `copy`        | gdy kopiowany jest wynik albo to, co dały ręcznie wybrane zestawy znaków                                                             | `source` (`candidate` `manual`), `rank` — `1` dla pierwszego wyniku, `0` dla zestawów znaków wybranych ręcznie                                                                                                                                                                                                |
  | `manual`      | gdy zestawy znaków są wybierane ręcznie                                                                                              | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                                                                           |
  | `file`        | gdy otwierany jest plik                                                                                                              | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` — pierwszy odczyt albo `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                                                                                      |
  | `charset`     | gdy dla pliku zostaje wybrany inny zestaw znaków niż ten wykryty jako pierwszy                                                       | `charset`                                                                                                                                                                                                                                                                                                     |
  | `download`    | gdy plik jest zapisywany jako UTF-8                                                                                                  | `charset` — ten, w którym został odczytany, `bom` (`true` `false`)                                                                                                                                                                                                                                            |
  | `setting`     | gdy zmienia się język oryginału lub BOM                                                                                              | `setting` (`language` `bom`), `value` — język, `any` lub `page`; albo `auto` `on` `off`                                                                                                                                                                                                                       |
  | `tab`         | gdy wybierana jest karta                                                                                                             | `tab` (`fix` `explain`)                                                                                                                                                                                                                                                                                       |
  | `explain`     | gdy otwierany jest temat przewodnika                                                                                                 | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                                                                               |
  | `example`     | gdy na karcie Napraw tekst wypróbowywany jest przykład                                                                               | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                                                                    |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` oraz typy `FixerEvent` i `Locale` są eksportowane.

Własny build może dodać do narzędzia dwie części. `buttonRowItem()` zwraca komponent Svelte rysowany na końcu rzędu kart
(na przykład okrągły przycisk z klasą `icon-button`), a `footer()` — rysowany na samym dole; każdy otrzymuje aktualnie
wyświetlany język (`{ language }`, typ `PartProps`) i znajduje się wewnątrz shadow root narzędzia, w jego kolorach
(właściwości niestandardowe `--mf-*`):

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

`src/app/index.ts` niczego nie rejestruje, więc podklasa może przyjąć nazwę `mojibake-fixer`. Kod źródłowy korzysta z
aliasów ścieżek ustawionych w `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) i wczytuje swój worker za
pomocą `new Worker(new URL(…, import.meta.url))`; build, który go kompiluje, potrzebuje takich samych aliasów i musi
dołączyć worker do bundla (Vite to robi).

## Struktura

```
src/
├── domain/         zestawy znaków, zamiana tekstu z powrotem na bajty i ich ponowne odczytywanie, warstwy, to, co jest uzupełniane, punktacja, to, co zostało utracone, rozpoznawanie zestawu znaków pliku, preferencje (bez operacji wejścia-wyjścia)
├── data/           dekodery przeglądarki, IBM437, worker i to, co w nim działa, localStorage, schowek, pliki i pobieranie, adres i język strony
├── presentation/   to, co rysuje interfejs: naprawa, plik, karty, przewodnik i jego przykłady, zdarzenia, język
├── ui/             interfejs (Svelte), jego teksty w 22 językach (words/), przewodnik w 22 językach (explain/)
└── app/            element <mojibake-fixer> — index.ts to publiczne API i niczego nie rejestruje, main.ts to punkt wejścia bundla
tests/              Vitest — zniekształcenia z eksperymentu i inne próbki, tekst zniekształcony więcej niż raz, to, co jest uzupełniane, i to, co zostaje utracone, pliki, preferencje i adres, teksty i przewodnik; fixtures/ zawiera to, co odczytuje Chrome
scripts/            sprawdzenie, czy każdy import wskazuje do wewnątrz: ui → presentation → domain ← data
licenses/           licencja Unicode dla tabeli IBM437, skąd pochodzi kolejność sylab hangul i znaków chińskich, oraz CC BY-SA 4.0
docs/               te pliki README
index.html          strona demonstracyjna
```

Tylko `ui` i `app` importują Svelte; pilnuje tego `npm run check`. Teksty w każdym języku mają te same klucze i symbole
zastępcze co angielskie; tego też pilnują kontrola typów i testy.

## Ograniczenia

- To, co utracono, nie wraca: � i `???` stoją tam, gdzie oryginalne znaki zostały odrzucone, zanim tekst tu trafił.
  Jeśli oryginalny plik wciąż istnieje, otwórz raczej jego.
- Wyniki są układane według punktacji, a nie z pewnością: krótki tekst — słowo czy dwa — może się czytać jak słowo w
  kilku językach, a właściwy wynik może znaleźć się na pierwszym miejscu dopiero po wybraniu właściwego języka
  oryginału.
- Zniekształcenia są odwracane maksymalnie trzy razy.
- Odwracane są tylko błędy zestawów znaków. Tekst zakodowany w inny sposób — encje HTML, kodowanie procentowe, Base64,
  sekwencje `\u` — nie jest dekodowany.
- UTF-32, UTF-7 i EBCDIC nie są odczytywane, bo przeglądarki ich nie odczytują; ISO-8859-1 jest odczytywany jako
  Windows-1252, a gb18030 jako GBK, tak jak robią to przeglądarki.
- Pliki są zapisywane tylko jako UTF-8; zapis w starym zestawie znaków nie jest dostępny. Pliki większe niż 10 MB nie są
  otwierane, a podgląd pokazuje pierwsze 20 000 znaków (pobrany plik zawiera całość).
- Nazwy plików z archiwum zip są naprawiane, gdy zostaną wklejone jako tekst; same archiwa zip nie są otwierane.

## Licencja

MIT — zobacz [LICENSE](../LICENSE). Kolejność sylab hangul i znaków chińskich w `src/domain/hangul.ts` i
`src/domain/han.ts`: CC BY-SA 4.0 — zobacz
[licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt). Licencje Svelte, tabeli IBM437 z Unicode
i tych kolejności znajdują się w pliku `THIRD_PARTY_LICENSES.txt`, tworzonym podczas budowania. Ikona na górze:
CC BY-SA 4.0 — zobacz [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
