<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icône de l’app"></p>

<h1 align="center">Correcteur de texte mal encodé pour le web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/fr/services/mojibake-fixer/">Site web</a> · <a href="https://hobbyworker.me/fr/projects/mojibake-fixer/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <b>Français</b> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un composant web qui rend à un texte mal encodé — ce qu’on appelle le mojibake, comme `cafÃ©`, `ì•ˆë…•` ou `ÇÑ±Û` — sa
forme d’origine : « café », « 안녕 » et « 한글 ». Collez le texte : l’outil trouve le jeu de caractères dans lequel il a
été écrit et celui dans lequel il a été lu à tort, défait un texte mal encodé deux ou trois fois, et indique quand des
caractères ont été perdus pour de bon. Un fichier enregistré dans un ancien jeu de caractères peut être ouvert, lu dans
le bon et enregistré en UTF-8. Tout se passe dans le navigateur : le texte collé, les fichiers ouverts et le résultat ne
sont jamais envoyés nulle part.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Le Correcteur de texte mal encodé sur l’onglet Réparer le texte, avec « Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi. » collé : le premier résultat, marqué Le plus probable et Mal encodé 2 fois, est « Le café est déjà fermé à midi. », avec sa cause — écrit en UTF-8, lu en Windows-1252, puis enregistré en UTF-8 et relu en Windows-1252 — et un bouton de copie, au-dessus du deuxième résultat">
  </picture>
</p>

| Ce qu’on voit     | Ce que c’était | Ce qui s’est passé                                     |
| ----------------- | -------------- | ------------------------------------------------------ |
| `cafÃ©`           | café           | UTF-8 lu en Windows-1252                               |
| `ì•ˆë…•`          | 안녕           | coréen en UTF-8 lu en Windows-1252                     |
| `æ—¥æœ¬èªž`       | 日本語         | japonais en UTF-8 lu en Windows-1252                   |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет         | russe en UTF-8 lu en Windows-1252                      |
| `ÇÑ±Û`            | 한글           | coréen en EUC-KR lu en Windows-1252                    |
| `Ïðèâåò`          | Привет         | russe en Windows-1251 lu en Windows-1252               |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは     | japonais en UTF-8 lu en Shift_JIS                      |
| `浣犲ソ`          | 你好           | chinois en UTF-8 lu en GBK                             |
| `cafÃƒÂ©`         | café           | UTF-8 lu en Windows-1252, deux fois                    |
| `�ѱ�`             | 한글           | coréen en EUC-KR lu en UTF-8 — perdu                   |
| `占쏙옙`          | —              | deux � enregistrés en UTF-8 puis lus en EUC-KR — perdu |

- **Réparer le texte** : collez un texte mal encodé, et la recherche démarre dès que vous arrêtez de taper. Le texte est
  retransformé en octets selon chacun des 36 jeux de caractères dans lesquels il a pu être lu, puis ces octets sont lus
  dans chacun des 37 dans lesquels il a pu être écrit : tous les jeux de caractères que lisent les navigateurs, plus
  IBM437, dans lequel étaient écrits les noms de fichiers des archives zip. Chaque lecture reçoit un score selon sa
  ressemblance avec un texte écrit dans la langue choisie, et les résultats sont classés du meilleur au moins bon ; le
  premier n’est appelé **Le plus probable** que s’il devance nettement les autres. Chaque résultat indique comment le
  texte s’est abîmé (« Écrit en UTF-8, lu en Windows-1252. ») et combien d’autres combinaisons de jeux de caractères
  donnent le même texte, et il a un bouton de copie. Les scores ne sont pas affichés.
- **Mal encodé plusieurs fois** : un texte mal encodé qui a été enregistré puis mal encodé de nouveau est défait couche
  par couche, jusqu’à trois, et chaque couche a sa propre phrase (« Puis enregistré en UTF-8 et relu en
  Windows-1252. »).
- **Ce qui est rétabli** : les caractères invisibles que la copie fait disparaître d’un texte mal encodé (des octets que
  Windows-1252 n’affiche pas, une espace insécable devenue une espace ordinaire) et les caractères d’échappement
  manquants d’ISO-2022-JP. Dans les jeux de caractères où plusieurs suites d’octets se lisent comme le même caractère
  (Shift_JIS, Big5, EUC-JP, GBK), chaque suite est essayée.
- **Ce qui ne peut pas revenir** : � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申` et `???` sont reconnus, et l’outil
  explique pourquoi ce qui se trouvait là a disparu. Quand seule une partie du texte a été perdue, le reste est récupéré
  autour, et les caractères perdus sont comptés.
- **Texte qui n’est pas mal encodé** : quand aucun résultat ne se lit mieux que le texte tel quel, l’outil affiche « Ce
  texte ne semble pas mal encodé. » et garde les résultats derrière **Afficher quand même les résultats**.
- **Langue d’origine** : la langue du texte avant qu’il ne s’abîme, soit celle de la page (par défaut), soit l’une des
  20 suivantes — coréen, japonais, chinois (simplifié et traditionnel), anglais, espagnol, français, portugais,
  allemand, italien, néerlandais, suédois, indonésien, polonais, turc, vietnamien, russe, thaï, arabe et hindi —, soit
  n’importe quelle langue. Elle indique quelles lettres utilise un texte intact et dans quels anciens jeux de caractères
  il était probablement conservé.
- **Choisir les jeux de caractères manuellement** : si vous savez dans quel jeu de caractères le texte a été écrit et
  dans lequel il a été lu, relisez-le de cette façon.
- **Lettres décomposées** : un nom de fichier créé sur Mac qui apparaît ailleurs sous la forme `ㅎㅏㄴㄱㅡㄹ`
  (décomposé, NFD) est recomposé.
- **Fichiers** : ouvrez un fichier texte dans la même zone de saisie, ou déposez-le sur l’outil, jusqu’à 10 Mo : TXT,
  CSV, SRT, SMI, HTML, etc. La zone de saisie devient la carte du fichier, et l’outil indique dans quel jeu de
  caractères il a été écrit — d’après sa marque d’ordre des octets (BOM), ou en le lisant dans chaque jeu de
  caractères —, montre comment son début se lit dans chacun des jeux de caractères proposés, affiche un aperçu du
  fichier entier dans celui qui est choisi, et l’enregistre en UTF-8 (`name-utf8.csv`), avec une marque d’ordre des
  octets pour les fichiers CSV et TSV — Excel ouvre correctement un CSV en UTF-8 qui commence par une telle marque —, ou
  toujours, ou jamais. Les fins de ligne sont laissées telles quelles.
- **Guide** : le deuxième onglet explique pourquoi le texte s’abîme, comment trouver la cause d’après l’aspect du texte
  mal encodé (dix aspects, chacun mal encodé par le navigateur lui-même à l’ouverture de l’outil, avec **Essayer** pour
  en récupérer un), quel texte ne peut pas être récupéré, comment éviter que le texte s’abîme, et ce que fait l’outil.

<p align="center"><img src="../.github/file.png" width="720" alt="L’onglet Réparer le texte avec fruits.csv, 80 octets, ouvert à la place du texte : « Écrit en Shift_JIS. », puis Lectures possibles — Shift_JIS choisi, qui se lit comme une liste de fruits en japonais, puis EUC-JP avec 24 caractères illisibles, Big5 avec 13, GBK et UTF-8 avec 23 caractères illisibles — et un bouton pour 29 autres jeux de caractères, un aperçu du fichier entier en Shift_JIS, le réglage du BOM « CSV et TSV uniquement » et Télécharger en UTF-8, qui l’enregistre sous fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="L’onglet Guide ouvert sur Trouver la cause d’après l’aspect : la liste des sujets à gauche et, à droite, les aspects — café sous la forme cafÃ©, 안녕하세요, 日本語 et Привет en UTF-8 lus en Windows-1252, et 한글 en EUC-KR lu en Windows-1252 — chacun avec ce qui le caractérise et un bouton Essayer"></p>

Chaque jeu de caractères est lu avec les décodeurs du navigateur lui-même (`TextDecoder`), et la table qui retransforme
les caractères en octets est construite à partir d’eux la première fois qu’elle sert — ainsi, ce qui est retransformé
correspond exactement à ce que lit ce navigateur, et rien ne doit être téléchargé pour cela. IBM437, qu’aucun navigateur
ne lit, provient de la table d’Unicode (`CP437.TXT`). Pour le coréen, le japonais et le chinois, le score repose sur la
fréquence à laquelle chaque syllabe hangeul et chaque sinogramme sont écrits, comptée dans des treebanks d’Universal
Dependencies. La recherche et la lecture des fichiers s’exécutent dans un Web Worker : la page ne se fige pas pendant la
lecture d’un long texte ou d’un gros fichier.

L’outil est disponible en 22 langues — anglais, coréen, japonais, chinois (simplifié et traditionnel), allemand,
espagnol (Espagne et Amérique latine), français, italien, portugais (Portugal et Brésil), néerlandais, suédois,
polonais, russe, turc, arabe, hindi, thaï, indonésien et vietnamien — et suit la langue de la page où il est placé. Pour
les autres langues, il s’affiche en anglais. Ses couleurs suivent le réglage clair ou sombre de l’appareil, ou celui de
la page lorsqu’elle le lui transmet.

Le code source de ce dépôt est sous licence MIT, à l’exception de l’ordre des syllabes hangeul et de celui des
sinogrammes dans `src/domain/hangul.ts` et `src/domain/han.ts` : ils sont tirés d’un comptage dans les treebanks et
placés, comme ces derniers, sous licence CC BY-SA 4.0
([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)). L’icône en haut de la page n’est
présentée qu’à titre d’illustration : elle n’est pas couverte par la licence MIT mais par la licence CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), et n’est pas incluse dans les compilations issues de ce
dépôt.

## Essayer

Le Correcteur de texte mal encodé est en ligne sur [hobbyworker.me](https://hobbyworker.me/fr/services/mojibake-fixer/),
dans les 22 langues.

## Prérequis

- Un navigateur récent : Chrome ou Edge 111 ou version ultérieure, Safari 16.4 ou version ultérieure, Firefox 114 ou
  version ultérieure.
- Aucun serveur n’est contacté : l’outil n’émet aucune requête en dehors du chargement de ses propres fichiers — le
  module, ses chunks et son worker, tous depuis le dossier où se trouve le module. Une Content Security Policy doit
  autoriser ces fichiers (`script-src 'self'`, et `worker-src 'self'` si la politique le définit) ainsi que les styles
  que l’élément place dans son propre shadow root (`style-src 'unsafe-inline'`).
- La copie passe par le presse-papiers du navigateur, auquel une page n’a accès qu’en HTTPS (ou sur `localhost`).
  Ailleurs, un bouton de copie indique qu’il n’a pas pu copier, et le texte peut être sélectionné et copié à la main.

## Compilation

```sh
npm install
npm run dev     # la page de démonstration sur le port 5196, avec sélecteurs de langue, de thème et de largeur
npm test        # tests unitaires (Vitest)
npm run build   # dist/mojibake-fixer.js, ses chunks, son worker et THIRD_PARTY_LICENSES.txt
```

La compilation et les tests ont été vérifiés avec Node.js 24.

`dist/mojibake-fixer.js` est un module ES qui embarque Svelte et enregistre `<mojibake-fixer>` à son chargement. À côté
de lui se trouvent les fichiers qu’il charge à la demande : son worker (`mojibake-fixer-worker-….js`), le guide en
anglais (`mojibake-fixer-en-….js`) et, pour chaque autre langue, ses textes et son guide (deux fichiers nommés
`mojibake-fixer-ko-….js`). Gardez-les dans un même dossier et distribuez `THIRD_PARTY_LICENSES.txt` avec eux.

Les tests s’exécutent dans Node, dont le `TextDecoder` lit EUC-KR, Big5, EUC-JP et Shift_JIS autrement que les
navigateurs (il lui manque des milliers de caractères que Chrome possède). Ils lisent avec un décodeur construit à
partir de ce que Chrome a lu pour chaque octet et chaque paire d’octets, mesuré une fois pour toutes dans
`tests/fixtures/chrome.json.gz`.

## Utilisation

1. **Réparer le texte**, le premier onglet : collez le texte mal encodé dans la zone de saisie — la ligne au-dessus
   précise qu’elle accepte aussi un fichier. Quelques exemples dans la langue d’origine attendent sous la zone vide ;
   appuyez sur l’un d’eux pour l’essayer.
2. Les résultats apparaissent dès que vous arrêtez de taper, du meilleur au moins bon. Cinq sont affichés ; **Afficher N
   de plus** affiche les autres. Chacun indique comment le texte s’est abîmé — une phrase pour chaque fois où il a été
   mal encodé — avec des étiquettes pour ce qui a été fait en chemin : **Mal encodé 2 fois**, **N caractères perdus**,
   **N caractères invisibles rétablis**, **Caractères d’échappement manquants rétablis**, **Lettres recomposées**. **N
   autres combinaisons donnant le même texte** liste les autres paires de jeux de caractères qui le donnent.
3. Appuyez sur le bouton de copie de celui qui se lit correctement. Si le texte est long, seuls ses 20 000 premiers
   caractères sont affichés, et la copie prend le texte entier.
4. **Langue d’origine**, au-dessus de la zone de saisie, indique dans quelle langue était le texte. La langue de la page
   est choisie au départ ; choisissez-en une autre, ou **Toutes les langues**, quand le texte est dans une autre langue
   — surtout un texte court, qui peut se lire comme un mot de plusieurs langues.
5. **Choisir les jeux de caractères manuellement**, replié sous les résultats : choisissez **Écrit en** et **Lu en**, et
   le texte est relu de cette façon. L’outil le signale quand les deux sont identiques, ou quand le texte contient des
   caractères absents du jeu de caractères dans lequel il aurait été lu.
6. **Ouvrir un fichier…**, à côté de la langue d’origine, ouvre un fichier dans la zone de saisie ; un fichier déposé
   sur l’outil ou collé dans la zone s’y ouvre aussi. La zone devient la carte du fichier (son bouton **Effacer** fait
   revenir la zone vide), et la ligne en dessous indique ce qui a été trouvé — écrit dans un jeu de caractères, signalé
   par une marque d’ordre des octets, uniquement des lettres sans accents, des chiffres et des symboles, vide, ou pas un
   fichier texte. **Lectures possibles** montre son début dans cinq jeux de caractères, et
   **N autres jeux de caractères** dans les autres ; choisissez celui qui se lit correctement. L’aperçu montre le
   fichier entier dans ce jeu de caractères, avec le nombre de caractères qui n’ont pas pu être lus.
7. Choisissez le **BOM** — **CSV et TSV uniquement**, **Ajouter** ou **Omettre** — et appuyez sur **Télécharger en
   UTF-8**.
8. **Guide**, le deuxième onglet, liste les sujets et affiche celui qui est choisi. **Essayer**, sur un aspect, place
   celui-ci dans la zone de saisie de l’onglet Réparer le texte et lance la recherche dans la langue de l’exemple.

## Utilisation dans une page

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

L’élément n’a aucun attribut qui lui soit propre.

- La langue est celle de l’attribut `lang` de l’élément ou de son ancêtre le plus proche — en général `<html lang>` — et
  change avec lui. La langue du navigateur n’est utilisée que si aucun élément n’en déclare une. Les langues sont `en`
  `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Espagne) `es-419` (Amérique latine) `fr` `pt` (Portugal) `pt-br` (Brésil)
  `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi` ; les étiquettes telles que `zh-TW` ou `pt-BR` sont ramenées à
  la langue correspondante. En arabe, l’outil est disposé de droite à gauche, tandis que les noms de jeux de caractères,
  les chiffres et le code restent de gauche à droite ; un texte collé garde sa propre direction.
- Le mode clair ou sombre vient de la propriété CSS `color-scheme`, qui reprend par défaut le réglage de l’appareil.
  Pour suivre le mode sombre de la page, définissez cette propriété sur l’élément :
  `mojibake-fixer { color-scheme: inherit; }` reprend celle de la page, ou `mojibake-fixer { color-scheme: dark; }` tant
  que la page est sombre. Les navigateurs sans `light-dark()` (Chrome et Edge avant la version 123, Firefox avant la
  120, Safari avant la 17.5) affichent les couleurs claires.
- L’élément occupe la largeur que lui donne son conteneur et se réorganise lorsqu’elle est étroite.
- `localStorage` conserve une seule entrée, `mojibake-fixer:preferences` : la langue d’origine, le BOM et l’onglet
  utilisé en dernier. Le texte collé, les fichiers ouverts, leurs noms et le résultat ne sont jamais conservés. Une
  langue d’origine ou un BOM choisi dans un autre onglet du navigateur est aussitôt repris ici.
- L’adresse de la page indique quel onglet est ouvert — `?tab=fix` ou `?tab=explain` —, ce qui permet de faire un lien
  vers chacun. Sans `tab`, c’est l’onglet utilisé en dernier qui s’ouvre. L’élément écrit ce paramètre avec
  `history.replaceState` et laisse tous les autres tels quels. Ce qui est collé n’est jamais placé dans l’adresse.
- Ce que fait l’utilisateur est émis sous la forme d’un événement `mojibake-fixer` qui remonte dans le DOM (bubbling) et
  franchit le shadow root (composed). Son `detail` contient des types, des jeux de caractères et des nombres, jamais le
  texte collé, le résultat, le nom d’un fichier ou son contenu :

  | `detail.type` | Émis                                                                                                                                            | Autres champs                                                                                                                                                                                                                                                                                                                        |
  | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `fix`         | lorsqu’un texte a été analysé et est resté inchangé pendant 1,5 seconde ; le même texte dans la même langue n’est pas compté deux fois de suite | `verdict` (`intact` `sure` `unsure` `lost`), `count` — nombre de résultats, `written` et `read` — comment le premier résultat a été mal encodé la première fois (identifiants de jeux de caractères tels que `utf-8` et `windows-1252`, ou `none`), `layers` — combien de fois il a été mal encodé, `language` (une langue ou `any`) |
  | `copy`        | lorsqu’un résultat, ou ce qu’ont donné des jeux de caractères choisis manuellement, est copié                                                   | `source` (`candidate` `manual`), `rank` — `1` pour le premier résultat, `0` pour des jeux de caractères choisis manuellement                                                                                                                                                                                                         |
  | `manual`      | lorsque des jeux de caractères sont choisis manuellement                                                                                        | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                                                                                                  |
  | `file`        | lorsqu’un fichier est ouvert                                                                                                                    | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` — la première lecture, ou `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                                                                                                          |
  | `charset`     | lorsqu’un autre jeu de caractères que celui trouvé en premier est choisi pour le fichier                                                        | `charset`                                                                                                                                                                                                                                                                                                                            |
  | `download`    | lorsque le fichier est enregistré en UTF-8                                                                                                      | `charset` — celui dans lequel il a été lu, `bom` (`true` `false`)                                                                                                                                                                                                                                                                    |
  | `setting`     | lorsque la langue d’origine ou le BOM est modifié                                                                                               | `setting` (`language` `bom`), `value` — une langue, `any` ou `page` ; ou `auto` `on` `off`                                                                                                                                                                                                                                           |
  | `tab`         | lorsqu’un onglet est choisi                                                                                                                     | `tab` (`fix` `explain`)                                                                                                                                                                                                                                                                                                              |
  | `explain`     | lorsqu’un sujet du guide est ouvert                                                                                                             | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                                                                                                      |
  | `example`     | lorsqu’un exemple est essayé dans l’onglet Réparer le texte                                                                                     | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                                                                                           |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` ainsi que les types `FixerEvent` et `Locale` sont exportés.

En compilant sa propre variante, on peut ajouter deux parties à l’outil. `buttonRowItem()` fournit un composant Svelte
affiché au bout de la rangée d’onglets (un bouton rond, par exemple, avec la classe `icon-button`), et `footer()` un
composant affiché tout en bas ; chacun reçoit la langue affichée (`{ language }`, le type `PartProps`) et prend place
dans le shadow root de l’outil, avec ses couleurs (les propriétés personnalisées `--mf-*`) :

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

`src/app/index.ts` n’enregistre rien ; la sous-classe peut donc prendre le nom `mojibake-fixer`. Le code source utilise
les alias de chemin définis dans `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) et charge son worker avec
`new Worker(new URL(…, import.meta.url))` ; toute variante qui le compile a besoin des mêmes alias et doit intégrer le
worker au bundle (Vite le fait).

## Structure

```
src/
├── domain/         les jeux de caractères, la retransformation du texte en octets et leur relecture, les couches, ce qui est rétabli, le score, ce qui a été perdu, la détection du jeu de caractères d’un fichier, les préférences (sans entrées-sorties)
├── data/           les décodeurs du navigateur, IBM437, le worker et ce qui s’y exécute, localStorage, le presse-papiers, les fichiers et les téléchargements, l’adresse et la langue de la page
├── presentation/   ce que l’interface affiche : la réparation, le fichier, les onglets, le guide et ses exemples, les événements, la langue
├── ui/             l’interface (Svelte), ses textes en 22 langues (words/), le guide en 22 langues (explain/)
└── app/            l’élément <mojibake-fixer> — index.ts est l’API publique et n’enregistre rien, main.ts est le point d’entrée du bundle
tests/              Vitest — les textes mal encodés de l’expérience et d’autres exemples, les textes mal encodés plusieurs fois, ce qui est rétabli et ce qui est perdu, les fichiers, les préférences et l’adresse, les textes et le guide ; fixtures/ contient ce que lit Chrome
scripts/            la vérification que chaque import pointe vers l’intérieur : ui → presentation → domain ← data
licenses/           la licence d’Unicode pour la table IBM437, l’origine de l’ordre des syllabes hangeul et des sinogrammes, et CC BY-SA 4.0
docs/               ces README
index.html          la page de démonstration
```

Seuls `ui` et `app` importent Svelte ; `npm run check` s’en assure. Les textes de chaque langue ont les mêmes clés et
les mêmes espaces réservés que l’anglais ; le vérificateur de types et les tests s’en assurent aussi.

## Limites

- Ce qui a été perdu ne revient pas : � et `???` se trouvent là où les caractères d’origine ont été jetés, avant que le
  texte n’arrive ici. Si le fichier d’origine existe encore, ouvrez plutôt celui-ci.
- Les résultats sont classés selon un score, pas avec certitude : un texte court — un mot ou deux — peut se lire comme
  un mot de plusieurs langues, et le bon résultat n’arrive parfois en tête qu’avec la bonne langue d’origine choisie.
- Un texte mal encodé est défait jusqu’à trois fois.
- Seules les erreurs de jeu de caractères sont corrigées. Un texte échappé d’une autre façon — entités HTML,
  encodage-pourcent, Base64, séquences d’échappement `\u` — n’est pas décodé.
- UTF-32, UTF-7 et EBCDIC ne sont pas lus, car les navigateurs ne les lisent pas ; ISO-8859-1 est lu comme Windows-1252
  et gb18030 comme GBK, comme le font les navigateurs.
- Les fichiers ne sont enregistrés qu’en UTF-8 ; l’enregistrement dans un ancien jeu de caractères n’est pas proposé.
  Les fichiers de plus de 10 Mo ne sont pas ouverts, et l’aperçu montre les 20 000 premiers caractères (le fichier
  téléchargé contient tout).
- Les noms de fichiers d’une archive zip sont réparés s’ils sont collés sous forme de texte ; les archives zip
  elles-mêmes ne sont pas ouvertes.

## Licence

MIT — voir [LICENSE](../LICENSE). L’ordre des syllabes hangeul et celui des sinogrammes dans `src/domain/hangul.ts` et
`src/domain/han.ts` : CC BY-SA 4.0 — voir [licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt).
Les licences de Svelte, de la table IBM437 d’Unicode et de ces ordres se trouvent dans `THIRD_PARTY_LICENSES.txt`, écrit
lors de la compilation. L’icône en haut de la page : CC BY-SA 4.0 — voir
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
