<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icona dell'app"></p>

<h1 align="center">Ripristina testo illeggibile</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/it/services/mojibake-fixer/">Sito web</a> · <a href="https://hobbyworker.me/it/projects/mojibake-fixer/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contatti</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <b>Italiano</b> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un componente web che riporta il testo illeggibile — il cosiddetto mojibake, come `cafÃ©`, `ì•ˆë…•` o `ÇÑ±Û` — a ciò che
era stato scritto: «café», «안녕» e «한글». Incolla il testo, e lo strumento trova il set di caratteri in cui è stato
scritto e quello con cui è stato letto per errore, ripristina un testo reso illeggibile due o tre volte e avvisa quando
dei caratteri sono andati persi per sempre. Un file salvato in un vecchio set di caratteri si può aprire, leggere con
quello giusto e salvare in UTF-8. Tutto avviene nel browser: il testo incollato, i file aperti e il risultato non
vengono mai inviati da nessuna parte.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Ripristina testo illeggibile nella scheda «Ripristina testo» con «Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.» incollato: il primo candidato, contrassegnato da «Più probabile» e «Reso illeggibile 2 volte», è «Le café est déjà fermé à midi.», con la sua causa — scritto in UTF-8, letto come Windows-1252, poi salvato come UTF-8 e letto di nuovo come Windows-1252 — e un pulsante di copia, sopra il secondo candidato">
  </picture>
</p>

| Come appare       | Cos'era    | Cosa è successo                                      |
| ----------------- | ---------- | ---------------------------------------------------- |
| `cafÃ©`           | café       | UTF-8 letto come Windows-1252                        |
| `ì•ˆë…•`          | 안녕       | coreano in UTF-8 letto come Windows-1252             |
| `æ—¥æœ¬èªž`       | 日本語     | giapponese in UTF-8 letto come Windows-1252          |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет     | russo in UTF-8 letto come Windows-1252               |
| `ÇÑ±Û`            | 한글       | coreano in EUC-KR letto come Windows-1252            |
| `Ïðèâåò`          | Привет     | russo in Windows-1251 letto come Windows-1252        |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは | giapponese in UTF-8 letto come Shift_JIS             |
| `浣犲ソ`          | 你好       | cinese in UTF-8 letto come GBK                       |
| `cafÃƒÂ©`         | café       | UTF-8 letto come Windows-1252, due volte             |
| `�ѱ�`             | 한글       | coreano in EUC-KR letto come UTF-8 — perso           |
| `占쏙옙`          | —          | due � salvati come UTF-8 e letti come EUC-KR — persi |

- **Ripristina testo**: incolla un testo illeggibile, e la ricerca parte appena smetti di scrivere. Il testo viene
  riportato ai byte di ciascuno dei 36 set di caratteri con cui può essere stato letto, e quei byte vengono letti in
  ciascuno dei 37 in cui può essere stato scritto: tutti i set di caratteri che i browser leggono, più IBM437, in cui
  erano scritti i nomi dei file negli archivi zip. Ogni lettura riceve un punteggio in base a quanto somiglia a un testo
  scritto nella lingua scelta, e i candidati vengono elencati dal migliore; il primo è chiamato **Più probabile** solo
  quando è nettamente davanti agli altri. Ogni candidato dice come il testo è diventato illeggibile («Scritto in UTF-8,
  letto come Windows-1252.») e quante altre coppie di set di caratteri danno lo stesso testo, e ha un pulsante di copia.
  I punteggi non vengono mostrati.
- **Reso illeggibile più volte**: un testo illeggibile che è stato salvato e reso di nuovo illeggibile viene
  ripristinato un livello alla volta, fino a tre, e ogni livello ha una frase tutta sua («Poi salvato come UTF-8 e letto
  di nuovo come Windows-1252.»).
- **Ciò che viene reinserito**: i caratteri invisibili che si perdono copiando un testo illeggibile (byte che
  Windows-1252 non mostra, uno spazio non separabile diventato uno spazio normale) e i caratteri di escape mancanti di
  ISO-2022-JP. Nei set di caratteri in cui più di una sequenza di byte si legge come lo stesso carattere (Shift_JIS,
  Big5, EUC-JP, GBK), si prova ogni sequenza.
- **Ciò che non può tornare**: � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申` e `???` vengono riconosciuti, e lo strumento
  spiega perché ciò che c'era è perso. Quando è andata persa solo una parte del testo, il resto viene ripristinato
  attorno a essa, e i caratteri persi vengono contati.
- **Testo non illeggibile**: quando nessun candidato si legge meglio del testo così com'è, lo strumento dice «Questo
  testo non sembra avere caratteri illeggibili.» e tiene i candidati dietro **Mostra comunque i candidati**.
- **Lingua originale**: la lingua in cui era il testo prima di diventare illeggibile. Può essere quella della pagina
  (predefinita), una delle 20 — coreano, giapponese, cinese (semplificato e tradizionale), inglese, spagnolo, francese,
  portoghese, tedesco, italiano, olandese, svedese, indonesiano, polacco, turco, vietnamita, russo, thailandese, arabo e
  hindi — oppure qualsiasi lingua. Indica quali lettere usa un testo integro e in quali vecchi set di caratteri è stato
  probabilmente conservato.
- **Scegli tu i set di caratteri**: quando sai in quale set di caratteri è stato scritto il testo e con quale è stato
  letto, rileggilo in quel modo.
- **Lettere scomposte**: un nome di file creato su un Mac che altrove appare come `ㅎㅏㄴㄱㅡㄹ` (scomposto, NFD) viene
  ricomposto.
- **File**: apri un file di testo nella stessa casella, o trascinalo sullo strumento, fino a 10 MB: TXT, CSV, SRT, SMI,
  HTML e altri. La casella diventa il riquadro del file, e lo strumento dice in quale set di caratteri è stato scritto —
  dal suo byte order mark (BOM) o leggendolo in ogni set di caratteri —, mostra come si legge il suo inizio in ciascuno
  dei set di caratteri tra cui scegliere, mostra un'anteprima dell'intero file in quello scelto e lo salva in UTF-8
  (`name-utf8.csv`), con un byte order mark per i file CSV e TSV — Excel apre correttamente un CSV in UTF-8 se inizia
  con un BOM —, oppure sempre, oppure mai. I fine riga restano come sono.
- **Guida**: la seconda scheda spiega perché il testo diventa illeggibile, come capire la causa dall'aspetto del testo
  illeggibile (dieci aspetti, ciascuno reso illeggibile dal browser stesso all'apertura dello strumento, con **Prova**
  per ripristinarne uno), quale testo non si può ripristinare, come evitare che il testo diventi illeggibile e cosa fa
  lo strumento.

<p align="center"><img src="../.github/file.png" width="720" alt="La scheda «Ripristina testo» con fruits.csv, 80 byte, aperto al posto del testo: «Scritto in Shift_JIS.», poi «Letture» — Shift_JIS scelto, che si legge come un elenco di frutta in giapponese, poi EUC-JP con 24 caratteri non letti, Big5 con 13, GBK e UTF-8 con 23 caratteri non letti — e un pulsante per altri 29 set di caratteri, un'anteprima dell'intero file in Shift_JIS, l'impostazione del BOM «Solo CSV e TSV» e «Scarica in UTF-8», che lo salva come fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="La scheda «Guida» aperta su «Capire la causa dall'aspetto»: a sinistra l'elenco degli argomenti, a destra gli aspetti — café come cafÃ©, 안녕하세요, 日本語 e Привет in UTF-8 letti come Windows-1252, e 한글 in EUC-KR letto come Windows-1252 — ciascuno con ciò che lo contraddistingue e un pulsante «Prova»"></p>

Ogni set di caratteri viene letto con i decodificatori del browser stesso (`TextDecoder`), e la tabella che riporta i
caratteri ai byte viene costruita a partire da essi la prima volta che serve: così il testo viene riportato ai byte
esattamente come li legge quel browser, e non serve scaricare niente. IBM437, che nessun browser legge, viene dalla
tabella di Unicode (`CP437.TXT`). Per coreano, giapponese e cinese il punteggio si basa sulla frequenza con cui ciascuna
sillaba hangul e ciascun sinogramma compaiono nei testi scritti, conteggiata in treebank di Universal Dependencies. La
ricerca e la lettura dei file avvengono in un Web Worker, così la pagina non si blocca mentre viene letto un testo lungo
o un file grande.

Lo strumento è disponibile in 22 lingue — inglese, coreano, giapponese, cinese (semplificato e tradizionale), tedesco,
spagnolo (Spagna e America Latina), francese, italiano, portoghese (Portogallo e Brasile), olandese, svedese, polacco,
russo, turco, arabo, hindi, thailandese, indonesiano e vietnamita — e segue la lingua della pagina in cui si trova. Per
le altre lingue usa l'inglese. I suoi colori seguono l'impostazione chiara o scura del dispositivo, oppure quella della
pagina quando la pagina gliela passa.

Il codice sorgente di questo repository è distribuito con licenza MIT, tranne l'ordine delle sillabe hangul e quello dei
sinogrammi in `src/domain/hangul.ts` e `src/domain/han.ts`: sono ricavati da un conteggio sui treebank e, come questi,
sono distribuiti con licenza CC BY-SA 4.0
([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)). L'icona in alto è mostrata solo a
titolo illustrativo: non è coperta dalla licenza MIT ma dalla licenza CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e non è inclusa nelle build ottenute da questo
repository.

## Provalo

Ripristina testo illeggibile è online su [hobbyworker.me](https://hobbyworker.me/it/services/mojibake-fixer/), in tutte
le 22 lingue.

## Requisiti

- Un browser aggiornato: Chrome o Edge 111 o successivi, Safari 16.4 o successivi, Firefox 114 o successivi.
- Nessun server viene contattato: lo strumento non fa richieste oltre al caricamento dei propri file — il modulo, i suoi
  chunk e il suo worker, tutti dalla cartella in cui si trova il modulo. Una Content Security Policy deve consentire
  quei file (`script-src 'self'`, e `worker-src 'self'` se la policy lo imposta) e gli stili che l'elemento inserisce
  nel proprio shadow root (`style-src 'unsafe-inline'`).
- La copia usa gli appunti del browser, a cui una pagina ha accesso solo tramite HTTPS (o su `localhost`). Altrove un
  pulsante di copia indica che non è riuscito a copiare, e il testo si può selezionare e copiare a mano.

## Compilazione

```sh
npm install
npm run dev     # la pagina demo sulla porta 5196, con i selettori di lingua, tema e larghezza
npm test        # test unitari (Vitest)
npm run build   # dist/mojibake-fixer.js, i suoi chunk, il suo worker e THIRD_PARTY_LICENSES.txt
```

La compilazione e i test sono stati verificati con Node.js 24.

`dist/mojibake-fixer.js` è un modulo ES che include Svelte e registra `<mojibake-fixer>` al caricamento. Accanto ci sono
i file che carica quando servono: il suo worker (`mojibake-fixer-worker-….js`), la guida in inglese
(`mojibake-fixer-en-….js`) e, per ogni altra lingua, i suoi testi e la sua guida (due file chiamati
`mojibake-fixer-ko-….js`). Tienili nella stessa cartella e distribuisci insieme a loro `THIRD_PARTY_LICENSES.txt`.

I test girano in Node, il cui `TextDecoder` legge EUC-KR, Big5, EUC-JP e Shift_JIS in modo diverso dai browser (gli
mancano migliaia di caratteri che Chrome ha). I test leggono con un decodificatore costruito da ciò che Chrome ha letto
per ogni byte e ogni coppia di byte, misurato una volta sola e salvato in `tests/fixtures/chrome.json.gz`.

## Uso

1. **Ripristina testo**, la prima scheda: incolla il testo illeggibile nella casella — la riga sopra dice che accetta
   anche un file. Sotto la casella vuota ci sono alcuni esempi nella lingua originale; premine uno per provarlo.
2. I candidati compaiono appena smetti di scrivere, dal migliore. Ne vengono mostrati cinque; **Mostra altri N** mostra
   il resto. Ciascuno dice come il testo è diventato illeggibile — una frase per ogni volta che è stato reso illeggibile
   — con etichette per ciò che è stato fatto lungo la strada: **Reso illeggibile 2 volte**, **N caratteri persi**, **N
   caratteri invisibili reinseriti**, **Caratteri di escape mancanti reinseriti**, **Lettere ricomposte**. **Altri N
   modi per arrivare allo stesso testo** elenca le altre coppie di set di caratteri che lo danno.
3. Premi il pulsante di copia di quello che si legge bene. Se il testo era lungo, vengono mostrati solo i suoi primi
   20.000 caratteri, e la copia include tutto il testo.
4. **Lingua originale**, sopra la casella, indica in che lingua era il testo. All'inizio è scelta la lingua della
   pagina; scegline un'altra, oppure **Qualsiasi lingua**, quando il testo è in un'altra lingua — soprattutto se è
   breve, perché può leggersi come una parola di più lingue.
5. **Scegli tu i set di caratteri**, in una sezione chiusa sotto i candidati: scegli **Scritto in** e **Letto come**, e
   il testo viene riletto in quel modo. Lo strumento lo segnala quando i due sono uguali, o quando il testo ha caratteri
   che il set di caratteri con cui sarebbe stato letto non contiene.
6. **Apri file…** accanto alla lingua originale apre un file nella casella; si apre lì anche un file trascinato sullo
   strumento o incollato nella casella. La casella diventa il riquadro del file — **Cancella** sul riquadro riporta la
   casella vuota — e la riga sotto dice cosa è stato trovato: scritto in un certo set di caratteri, indicato da un byte
   order mark, solo lettere senza accenti, cifre e simboli, vuoto, oppure non un file di testo. **Letture** mostra il
   suo inizio in cinque set di caratteri, e **Altri N set di caratteri** negli altri; scegli quello che si legge bene.
   L'anteprima mostra l'intero file in quel set di caratteri, con il numero di caratteri che non si sono potuti leggere.
7. Scegli il **BOM** — **Solo CSV e TSV**, **Aggiungi** o **Ometti** — e premi **Scarica in UTF-8**.
8. **Guida**, la seconda scheda, elenca gli argomenti e mostra quello scelto. **Prova** su un aspetto lo mette nella
   casella della scheda «Ripristina testo» e lo cerca nella lingua dell'esempio.

## Uso in una pagina

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

L'elemento non ha attributi propri.

- La lingua è quella dell'attributo `lang` dell'elemento o dell'antenato più vicino — di solito `<html lang>` — e cambia
  insieme a esso. La lingua del browser viene usata solo quando nessun elemento ne dichiara una. Le lingue sono `en`
  `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spagna) `es-419` (America Latina) `fr` `pt` (Portogallo) `pt-br` (Brasile)
  `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tag come `zh-TW` o `pt-BR` vengono ricondotti a una di queste.
  In arabo lo strumento è disposto da destra a sinistra, mentre i nomi dei set di caratteri, le cifre e il codice
  restano da sinistra a destra; un testo incollato mantiene la propria direzione.
- La modalità chiara o scura dipende dalla proprietà CSS `color-scheme`, che per impostazione predefinita segue il
  dispositivo. Per seguire la modalità scura della pagina, impostala sull'elemento:
  `mojibake-fixer { color-scheme: inherit; }` prende quella della pagina, oppure
  `mojibake-fixer { color-scheme: dark; }` finché la pagina è scura. I browser senza `light-dark()` (Chrome ed Edge
  prima della versione 123, Firefox prima della 120, Safari prima della 17.5) mostrano i colori chiari.
- L'elemento occupa la larghezza che gli dà il contenitore e si ridispone quando è stretta.
- `localStorage` conserva una sola voce, `mojibake-fixer:preferences`: la lingua originale, il BOM e la scheda usata per
  ultima. Il testo incollato, i file aperti, i loro nomi e il risultato non vengono mai conservati. Se la lingua
  originale o il BOM vengono cambiati in un'altra scheda del browser, lo strumento si adegua anche qui.
- L'indirizzo della pagina dice quale scheda è aperta — `?tab=fix` oppure `?tab=explain` — così si può creare un link a
  ciascuna. Senza `tab` si apre l'ultima scheda usata. L'elemento scrive il parametro con `history.replaceState` e
  lascia invariati tutti gli altri. Ciò che viene incollato non finisce mai nell'indirizzo.
- Ciò che fa l'utente viene emesso come evento `mojibake-fixer`, che risale il DOM (bubbling) e attraversa lo shadow
  root (composed). Il suo `detail` contiene tipi, set di caratteri e numeri, mai il testo incollato, il risultato, il
  nome di un file o il suo contenuto:

  | `detail.type` | Inviato                                                                                                                                            | Altri campi                                                                                                                                                                                                                                                                                                                    |
  | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `fix`         | quando un testo è stato cercato ed è rimasto invariato per 1,5 secondi; lo stesso testo nella stessa lingua non viene contato due volte di seguito | `verdict` (`intact` `sure` `unsure` `lost`), `count` — numero di candidati, `written` e `read` — come il primo candidato è stato reso illeggibile la prima volta (id di set di caratteri come `utf-8` e `windows-1252`, oppure `none`), `layers` — quante volte è stato reso illeggibile, `language` (una lingua oppure `any`) |
  | `copy`        | quando viene copiato un candidato, o ciò che si ottiene dai set di caratteri scelti a mano                                                         | `source` (`candidate` `manual`), `rank` — `1` per il primo candidato, `0` per i set di caratteri scelti a mano                                                                                                                                                                                                                 |
  | `manual`      | quando i set di caratteri vengono scelti a mano                                                                                                    | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                                                                                            |
  | `file`        | quando viene aperto un file                                                                                                                        | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` — la prima lettura, oppure `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                                                                                                   |
  | `charset`     | quando per il file viene scelto un set di caratteri diverso da quello trovato per primo                                                            | `charset`                                                                                                                                                                                                                                                                                                                      |
  | `download`    | quando il file viene salvato in UTF-8                                                                                                              | `charset` — quello con cui è stato letto, `bom` (`true` `false`)                                                                                                                                                                                                                                                               |
  | `setting`     | quando viene cambiata la lingua originale o il BOM                                                                                                 | `setting` (`language` `bom`), `value` — una lingua, `any` o `page`; oppure `auto` `on` `off`                                                                                                                                                                                                                                   |
  | `tab`         | quando viene scelta una scheda                                                                                                                     | `tab` (`fix` `explain`)                                                                                                                                                                                                                                                                                                        |
  | `explain`     | quando viene aperto un argomento della guida                                                                                                       | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                                                                                                |
  | `example`     | quando viene provato un esempio nella scheda «Ripristina testo»                                                                                    | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                                                                                     |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` e i tipi `FixerEvent` e `Locale` sono esportati.

Chi compila una propria variante può aggiungere due parti allo strumento. `buttonRowItem()` restituisce un componente
Svelte disegnato alla fine della riga delle schede (per esempio un pulsante rotondo con la classe `icon-button`), e
`footer()` uno disegnato in fondo; ciascuno riceve la lingua mostrata (`{ language }`, il tipo `PartProps`) e si trova
dentro lo shadow root dello strumento, con i suoi colori (le proprietà personalizzate `--mf-*`):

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

`src/app/index.ts` non registra nulla, quindi la sottoclasse può prendere il nome `mojibake-fixer`. Il codice sorgente
usa gli alias di percorso definiti in `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) e carica il suo
worker con `new Worker(new URL(…, import.meta.url))`; chi lo compila ha bisogno degli stessi alias e deve includere il
worker nel bundle (Vite lo fa).

## Struttura

```
src/
├── domain/         i set di caratteri, il ritorno dal testo ai byte e la loro rilettura, i livelli, ciò che viene reinserito, il punteggio, ciò che è andato perso, la ricerca del set di caratteri di un file, le preferenze (nessun input/output)
├── data/           i decodificatori del browser, IBM437, il worker e ciò che vi gira, localStorage, gli appunti, i file e i download, l'indirizzo e la lingua della pagina
├── presentation/   ciò che l'interfaccia disegna: il ripristino, il file, le schede, la guida e i suoi esempi, gli eventi, la lingua
├── ui/             l'interfaccia (Svelte), i suoi testi in 22 lingue (words/), la guida in 22 lingue (explain/)
└── app/            l'elemento <mojibake-fixer> — index.ts è l'API pubblica e non registra nulla, main.ts è il punto di ingresso del bundle
tests/              Vitest — i testi resi illeggibili dell'esperimento e altri campioni, testi resi illeggibili più volte, ciò che viene reinserito e ciò che va perso, i file, le preferenze e l'indirizzo, i testi e la guida; fixtures/ contiene ciò che legge Chrome
scripts/            il controllo che ogni import punti verso l'interno: ui → presentation → domain ← data
licenses/           la licenza di Unicode per la tabella IBM437, la provenienza dell'ordine delle sillabe hangul e dei sinogrammi, e CC BY-SA 4.0
docs/               questi README
index.html          la pagina demo
```

Solo `ui` e `app` importano Svelte; `npm run check` lo verifica. I testi di ogni lingua hanno le stesse chiavi e gli
stessi segnaposto dell'inglese; lo verificano anche il controllo dei tipi e i test.

## Limiti

- Ciò che è andato perso non torna: � e `???` stanno al posto dei caratteri originali, scartati prima che il testo
  arrivasse qui. Se il file originale esiste ancora, apri invece quello.
- I candidati sono ordinati in base a un punteggio, non con certezza: un testo breve — una parola o due — può leggersi
  come una parola di più lingue, e quello giusto può arrivare primo solo se è scelta la lingua originale giusta.
- Un testo reso illeggibile viene ripristinato fino a tre volte.
- Vengono corretti solo gli errori di set di caratteri. Il testo codificato in altri modi — entità HTML,
  percent-encoding, Base64, escape `\u` — non viene decodificato.
- UTF-32, UTF-7 ed EBCDIC non vengono letti, perché i browser non li leggono; ISO-8859-1 viene letto come Windows-1252 e
  gb18030 come GBK, come fanno i browser.
- I file vengono salvati solo in UTF-8; il salvataggio in un vecchio set di caratteri non è disponibile. I file più
  grandi di 10 MB non vengono aperti, e l'anteprima mostra i primi 20.000 caratteri (il file scaricato contiene tutto).
- I nomi dei file di un archivio zip vengono ripristinati se incollati come testo; gli archivi zip in sé non vengono
  aperti.

## Licenza

MIT — vedi [LICENSE](../LICENSE). L'ordine delle sillabe hangul e quello dei sinogrammi in `src/domain/hangul.ts` e
`src/domain/han.ts`: CC BY-SA 4.0 — vedi [licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt).
Le licenze di Svelte, della tabella IBM437 di Unicode e di questi ordini si trovano in `THIRD_PARTY_LICENSES.txt`,
scritto durante la compilazione. L'icona in alto: CC BY-SA 4.0 — vedi
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
