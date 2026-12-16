<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App 圖像"></p>

<h1 align="center">網頁版亂碼修復工具</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/zh-hant/services/mojibake-fixer/">網站</a> · <a href="https://hobbyworker.me/zh-hant/projects/mojibake-fixer/">部落格</a> · <a href="mailto:support@hobbyworker.me">聯絡</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <b>繁體中文</b></p>

這是一個Web Component，能把亂碼（國際上稱為mojibake），例如`cafÃ©`、`ì•ˆë…•`或`ÇÑ±Û`，還原成原本寫下的文字：「café」、
「안녕」和「한글」。貼上文字後，它會找出文字寫入時所用的字元集和被誤讀時所用的字元集，能解開亂碼了兩、三次的文字，
字元已經永久遺失時也會如實告知。以舊字元集儲存的檔案可以開啟，用正確的字元集讀取後另存為UTF-8。一切都在瀏覽器內完成：
貼上的文字、開啟的檔案和還原的結果都不會傳送到任何地方。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="貼上「Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.」、停在「修復亂碼」分頁的亂碼修復工具：第一個候選結果標示「最有可能」和「2重亂碼」，內容為「Le café est déjà fermé à midi.」，附有原因（用UTF-8寫的文字被當成Windows-1252讀取，之後又以UTF-8儲存，再被當成Windows-1252讀取）和複製按鈕，下方是第二個候選結果">
  </picture>
</p>

| 看起來的樣子      | 原本的文字 | 發生了什麼                                  |
| ----------------- | ---------- | ------------------------------------------- |
| `cafÃ©`           | café       | UTF-8被當成Windows-1252讀取                 |
| `ì•ˆë…•`          | 안녕       | UTF-8的韓文被當成Windows-1252讀取           |
| `æ—¥æœ¬èªž`       | 日本語     | UTF-8的日文被當成Windows-1252讀取           |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет     | UTF-8的俄文被當成Windows-1252讀取           |
| `ÇÑ±Û`            | 한글       | EUC-KR的韓文被當成Windows-1252讀取          |
| `Ïðèâåò`          | Привет     | Windows-1251的俄文被當成Windows-1252讀取    |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは | UTF-8的日文被當成Shift_JIS讀取              |
| `浣犲ソ`          | 你好       | UTF-8的中文被當成GBK讀取                    |
| `cafÃƒÂ©`         | café       | UTF-8被當成Windows-1252讀取，發生了兩次     |
| `�ѱ�`             | 한글       | EUC-KR的韓文被當成UTF-8讀取 — 已遺失        |
| `占쏙옙`          | —          | 兩個�以UTF-8儲存後被當成EUC-KR讀取 — 已遺失 |

- **修復亂碼**：貼上亂碼文字，停止輸入後就會開始尋找。文字會依它可能被讀取時所用的36種字元集分別還原成位元組，
  再用它可能被寫入時所用的37種字元集逐一讀取這些位元組：包括瀏覽器能讀取的所有字元集，以及zip檔名過去使用的IBM437。
  每種讀取結果都會依其像不像所選語言的文字來評分，候選結果由好到差依序排列；只有當第一個明顯領先時，
  才會標為「**最有可能**」。每個候選結果都會說明文字是怎麼亂掉的（「用UTF-8寫的文字被當成Windows-1252讀取。」）、
  還有多少個其他字元集組合能得到相同的文字，並附有複製按鈕。分數不會顯示。
- **多次亂碼**：儲存後又再次亂掉的亂碼會一層一層地解開，最多三層，每一層都有自己的一句說明
  （「之後又以UTF-8儲存，再被當成Windows-1252讀取。」）。
- **補回**：複製亂碼時遺失的看不見的字元（Windows-1252不會顯示出任何東西的位元組、變成一般空格的不換行空格），
  以及ISO-2022-JP缺少的跳脫字元，都會被補回。對於有多個位元組序列讀成同一字元的字元集（Shift_JIS、Big5、EUC-JP、GBK），
  會嘗試所有序列。
- **無法還原的部分**：能辨識�（U+FFFD）、`占쏙옙` / `锟斤拷` / `鐃緒申`和`???`，並說明原本在那裡的字元為什麼已經遺失。
  如果只有部分文字遺失，其餘部分仍會照常還原，並計算遺失的字元數。
- **不是亂碼的文字**：如果沒有任何候選結果比原本的文字讀起來更通順，工具會顯示「這段文字看起來不是亂碼。」，
  並把候選結果收在「**仍然顯示候選結果**」後面。
- **原文語言**：文字變成亂碼之前所用的語言。預設是頁面的語言，可以從20種語言中選擇——韓文、日文、中文（簡體和繁體）、
  英文、西班牙文、法文、葡萄牙文、德文、義大利文、荷蘭文、瑞典文、印尼文、波蘭文、土耳其文、越南文、俄文、泰文、
  阿拉伯文和印地文——也可以選擇任何語言。它告訴工具：正常的文字會用到哪些字母，以及文字可能曾以哪些舊字元集儲存。
- **手動選擇字元集**：如果你知道文字是用哪個字元集寫的、又被當成哪個字元集讀取，就可以照這種方式讀回來。
- **被拆開的字母**：在Mac上建立的檔名在其他地方顯示成`ㅎㅏㄴㄱㅡㄹ`（分解形式，NFD）時，會重新組合起來。
- **檔案**：在同一個輸入框中開啟文字檔，或把它拖放到工具上，最大10 MB：TXT、CSV、SRT、SMI、HTML等。
  輸入框會變成這個檔案的卡片，工具會說明檔案是用哪個字元集寫的（根據位元組順序標記，或用每種字元集讀取後判斷），
  顯示檔案開頭在每種可選字元集下的讀取結果，用所選的字元集預覽整個檔案，並儲存為UTF-8（`name-utf8.csv`）。
  CSV和TSV檔案會加上位元組順序標記——開頭帶有這個標記的UTF-8 CSV可以直接用Excel正確開啟——也可以選擇一律加上或一律不加。
  換行字元維持原狀。
- **說明**：第二個分頁會說明為什麼會出現亂碼、如何從亂碼的樣子找出原因（十種樣子，
  每一種都是工具開啟時由瀏覽器當場產生的亂碼，並附有「**試試看**」按鈕，可以把它還原）、哪些文字無法還原、如何避免亂碼，
  以及這個工具做了什麼。

<p align="center"><img src="../.github/file.png" width="720" alt="在輸入框的位置開啟fruits.csv（80位元組）的「修復亂碼」分頁：「這是用Shift_JIS寫的檔案。」，接著是「讀取結果」——已選取的Shift_JIS讀出一份日文的水果清單，接著是有24個字元無法讀取的EUC-JP、有13個的Big5、GBK和有23個的UTF-8——下方是「其他29個字元集」按鈕、以Shift_JIS顯示的整個檔案的預覽、BOM設定「僅限CSV和TSV」和「以UTF-8下載」，檔案將儲存為fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="開啟「從亂碼的樣子找原因」的「說明」分頁：左側是主題清單，右側是各種亂碼的樣子——UTF-8被當成Windows-1252讀取的café（顯示為cafÃ©）、안녕하세요、日本語和Привет，以及EUC-KR被當成Windows-1252讀取的한글——每一種都附有它的特徵和「試試看」按鈕"></p>

所有字元集都用瀏覽器內建的解碼器（`TextDecoder`）讀取，把字元還原成位元組的對照表也是在第一次需要時用這些解碼器產生的，
因此還原的結果就是該瀏覽器讀出的結果，也不需要為此下載任何東西。沒有任何瀏覽器能讀取的IBM437，
則來自Unicode的對照表（`CP437.TXT`）。韓文、日文和中文按每個諺文音節和漢字的書寫頻率來評分，
頻率統計自Universal Dependencies的樹庫。尋找和讀取檔案都在Web Worker中執行，
所以讀取長篇文字或大型檔案時頁面不會卡住。

本工具提供22種語言：英文、韓文、日文、中文（簡體和繁體）、德文、西班牙文（西班牙和拉丁美洲）、法文、義大利文、
葡萄牙文（葡萄牙和巴西）、荷蘭文、瑞典文、波蘭文、俄文、土耳其文、阿拉伯文、印地文、泰文、印尼文和越南文，
並會跟隨所在頁面的語言。其他語言則以英文顯示。配色會跟隨裝置的淺色或深色設定；如果頁面把自己的設定傳下來，
則跟隨頁面的設定。

本儲存庫的原始碼採用 MIT 授權條款，
但 `src/domain/hangul.ts` 和 `src/domain/han.ts` 中的諺文音節順序和漢字順序除外：它們是從樹庫統計而來，
與樹庫一樣採用 CC BY-SA 4.0 授權條款（[`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)）。
最上方的圖像僅供展示，它不採用 MIT 授權條款，
而是採用 CC BY-SA 4.0 授權條款（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)），
以本儲存庫建置出的檔案也不包含它。

## 試用

亂碼修復工具可在[hobbyworker.me](https://hobbyworker.me/zh-hant/services/mojibake-fixer/)上使用，22種語言都有提供。

## 需求

- 新版瀏覽器：Chrome或Edge 111以上、Safari 16.4以上、Firefox 114以上。
- 不會連線到任何地方：除了載入自己的檔案——模組、它的chunk和它的worker，
  全都來自模組所在的資料夾——本工具不會發出任何請求。Content Security Policy必須允許這些檔案（`script-src 'self'`；
  如果政策有設定`worker-src`，還需要`worker-src 'self'`），以及元素放進自己shadow root的樣式
  （`style-src 'unsafe-inline'`）。
- 複製會用到瀏覽器的剪貼簿，而頁面只有在HTTPS（或`localhost`）上才能使用剪貼簿。在其他地方，複製按鈕會說明無法複製，
  這時可以手動選取文字並複製。

## 建置

```sh
npm install
npm run dev     # 示範頁面，連接埠5196，可切換語言、主題和寬度
npm test        # 單元測試（Vitest）
npm run build   # dist/mojibake-fixer.js、它的chunk、它的worker，以及THIRD_PARTY_LICENSES.txt
```

建置和測試已在Node.js 24上確認過。

`dist/mojibake-fixer.js`是內含Svelte的ES模組，載入時會註冊`<mojibake-fixer>`。旁邊是需要時才會載入的檔案：
它的worker（`mojibake-fixer-worker-….js`）、英文的說明（`mojibake-fixer-en-….js`），
以及其他每種語言的介面文字和說明（兩個名為`mojibake-fixer-ko-….js`的檔案）。請將它們放在同一個資料夾，
並一併附上`THIRD_PARTY_LICENSES.txt`。

測試在Node中執行，而Node的`TextDecoder`讀取EUC-KR、Big5、EUC-JP和Shift_JIS的方式與瀏覽器不同
（它缺少Chrome擁有的數千個字元）。因此測試使用的解碼器是根據Chrome對每個位元組和位元組對的讀取結果製作的，
這些結果已一次測得並存放在`tests/fixtures/chrome.json.gz`。

## 使用方式

1. 第一個分頁「**修復亂碼**」：把亂碼文字貼到輸入框中。輸入框上方的一行說明，它也可以接受檔案。
   空白的輸入框下方有幾個原文語言的範例，按一下即可試用。
2. 停止輸入後，候選結果就會由好到差依序出現。預設顯示五個；「**再顯示N個**」會顯示其餘的。
   每個候選結果都會說明文字是怎麼亂掉的——每亂一次就有一句說明——並以標籤標出過程中做了什麼：「**2重亂碼**」、
   「**遺失N個字元**」、「**補回N個看不見的字元**」、「**補回缺少的跳脫字元**」、「**已組合字元**」。
   「**另有N種組合得到相同文字**」會列出能得到該文字的其他字元集組合。
3. 按下讀起來正確的那個候選結果的複製按鈕。如果文字很長，只會顯示前20,000個字元，但複製時會包含全部內容。
4. 輸入框上方的「**原文語言**」表示文字原本是什麼語言。一開始選取的是頁面的語言；如果文字是其他語言，
   請選擇該語言或「**任何語言**」——尤其是短的文字，它可能被讀成好幾種語言中的某個詞。
5. 收合在候選結果下方的「**手動選擇字元集**」：選擇「**寫入時的字元集**」和「**讀取時的字元集**」，
   文字就會照這種方式讀回來。如果兩者相同，或文字中有讀取時的字元集所沒有的字元，也會加以說明。
6. 「原文語言」旁邊的「**開啟檔案…**」會在輸入框中開啟檔案；拖放到工具上或貼到輸入框中的檔案也會被開啟。
   輸入框會變成這個檔案的卡片（按下卡片上的「**清除**」即可回到空白的輸入框），下方的一行會說明找到了什麼：
   以某個字元集寫成、帶有位元組順序標記、只有英文字母、數字和符號、空的檔案，或不是文字檔。
   「**讀取結果**」會顯示檔案開頭在五種字元集下的讀取結果，「**其他N個字元集**」則是其餘字元集的讀取結果；
   請選擇讀起來正確的那個。預覽會以該字元集顯示整個檔案，並註明有多少個字元無法讀取。
7. 選擇「**BOM**」——「**僅限CSV和TSV**」、「**加上**」或「**不加**」——然後按下「**以UTF-8下載**」。
8. 第二個分頁「**說明**」會列出各個主題，並顯示所選的主題。按下某種亂碼樣子上的「**試試看**」，
   會把它放進「修復亂碼」分頁的輸入框，並以該範例的語言進行尋找。

## 在頁面中使用

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

此元素沒有自己專屬的屬性。

- 語言取自元素的`lang`，沒有的話則取自最近的祖先元素（通常是`<html lang>`），並隨之改變。只有在沒有任何元素宣告語言時，
  才會使用瀏覽器的語言。支援的語言有`en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`（西班牙）`es-419`（拉丁美洲）
  `fr` `pt`（葡萄牙）`pt-br`（巴西）`vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`；
  `zh-TW`或`pt-BR`這類標籤會對應到相符的語言。在阿拉伯文中，本工具會由右至左排版，字元集名稱、
  數字和程式碼則維持由左至右；貼上的文字會保持它自己的方向。
- 淺色或深色由CSS的`color-scheme`決定，預設跟隨裝置的設定。要跟隨頁面的深色模式，請為元素指定`color-scheme`：
  `mojibake-fixer { color-scheme: inherit; }`會沿用頁面的設定，
  也可以在頁面為深色時套用`mojibake-fixer { color-scheme: dark; }`。不支援`light-dark()`的瀏覽器（Chrome和Edge 123之前、
  Firefox 120之前、Safari 17.5之前的版本）會以淺色顯示。
- 元素會填滿容器給它的寬度，寬度較窄時會重新排列版面。
- `localStorage`只保存一個項目`mojibake-fixer:preferences`：原文語言、BOM和上次使用的分頁。貼上的文字、
  開啟的檔案及其名稱和還原的結果都不會保存。在瀏覽器另一個分頁中選擇的原文語言或BOM，在這裡也會跟著套用。
- 頁面的網址會標明目前開啟的分頁：`?tab=fix`或`?tab=explain`，因此每個分頁都可以直接連結。沒有`tab`時，
  會開啟上次使用的分頁。元素以`history.replaceState`寫入這個參數，其他參數則維持原狀。貼上的內容絕不會寫進網址。
- 使用者的操作會以`mojibake-fixer`事件送出，此事件會冒泡，而且是composed。它的`detail`只包含種類、字元集和數字，
  絕不包含貼上的文字、還原的結果、檔案的名稱或內容：

  | `detail.type` | 送出時機                                                              | 其他欄位                                                                                                                                                                                                                         |
  | ------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `fix`         | 文字尋找完畢並維持不變1.5秒時；同一語言下的同一段文字不會連續計算兩次 | `verdict`（`intact` `sure` `unsure` `lost`）、`count`（候選結果數）、`written`和`read`（第一個候選結果最初是怎麼亂掉的：字元集id，例如`utf-8`和`windows-1252`，或`none`）、`layers`（亂碼了幾次）、`language`（某種語言或`any`） |
  | `copy`        | 複製候選結果，或手動選擇字元集得到的結果時                            | `source`（`candidate` `manual`）、`rank`（第一個候選結果為`1`，手動選擇字元集時為`0`）                                                                                                                                           |
  | `manual`      | 手動選擇字元集時                                                      | `written`、`read`、`result`（`ok` `same` `foreign`）                                                                                                                                                                             |
  | `file`        | 開啟檔案時                                                            | `result`（`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`）、`charset`（最初的讀取結果，或`none`）、`size`（`under_100kb` `under_1mb` `under_10mb` `over_10mb`）                                         |
  | `charset`     | 為檔案選擇了與最初找到的不同的字元集時                                | `charset`                                                                                                                                                                                                                        |
  | `download`    | 將檔案儲存為UTF-8時                                                   | `charset`（讀取時所用的字元集）、`bom`（`true` `false`）                                                                                                                                                                         |
  | `setting`     | 變更原文語言或BOM時                                                   | `setting`（`language` `bom`）、`value`（某種語言、`any`或`page`；或`auto` `on` `off`）                                                                                                                                           |
  | `tab`         | 選擇分頁時                                                            | `tab`（`fix` `explain`）                                                                                                                                                                                                         |
  | `explain`     | 開啟說明中的某個主題時                                                | `topic`（`why` `shapes` `lost` `prevent` `how`）                                                                                                                                                                                 |
  | `example`     | 在「修復亂碼」分頁中試用範例時                                        | `example`（`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`）                                                      |

  `EVENT`、`TAG`、`LOCALES`、`isRightToLeft`以及`FixerEvent`和`Locale`型別都有匯出。

自行建置的版本可以為本工具加上兩個部分。`buttonRowItem()`回傳的Svelte元件會繪製在分頁那一列的末端
（例如帶有`icon-button` class的圓形按鈕），`footer()`回傳的元件則繪製在最底部；
兩者都會收到目前顯示的語言（`{ language }`，即`PartProps`型別），並位於本工具的shadow root內，
套用本工具的配色（`--mf-*`自訂屬性）：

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

`src/app/index.ts`不會註冊任何東西，因此子類別可以使用`mojibake-fixer`這個名稱。
原始碼使用了`vite.config.ts`中設定的路徑別名（`$domain`、`$data`、`$presentation`、`$ui`），
並以`new Worker(new URL(…, import.meta.url))`載入它的worker；要編譯這份原始碼的建置也需要相同的別名，
而且必須把worker一併打包（Vite會這麼做）。

## 結構

```
src/
├── domain/         字元集、把文字還原成位元組再重新讀取、亂碼的層、補回的內容、分數、遺失的內容、辨識檔案的字元集、偏好設定（不涉及輸入輸出）
├── data/           瀏覽器的解碼器、IBM437、worker及在其中執行的內容、localStorage、剪貼簿、檔案和下載、頁面的網址和語言
├── presentation/   介面要繪製的內容：修復、檔案、分頁、說明及其範例、事件、語言
├── ui/             介面（Svelte）、22種語言的介面文字（words/）、22種語言的說明（explain/）
└── app/            <mojibake-fixer>元素：index.ts是公開API，不註冊任何東西；main.ts是bundle的進入點
tests/              Vitest：實驗中的亂碼和其他樣本、亂碼了不只一次的文字、補回的內容和遺失的內容、檔案、偏好設定和網址、介面文字和說明；fixtures/存放Chrome的讀取結果
scripts/            檢查所有import都指向內層：ui → presentation → domain ← data
licenses/           IBM437對照表的Unicode授權條款、諺文音節和漢字順序的出處，以及CC BY-SA 4.0
docs/               這些README
index.html          示範頁面
```

只有`ui`和`app`會匯入Svelte；`npm run check`會確認這一點。每種語言的介面文字，鍵和預留位置都與英文相同；
型別檢查和測試也會確認這一點。

## 限制

- 已經遺失的內容無法找回：�和`???`所在的位置，原本的字元在文字來到這裡之前就已被丟棄。如果原始檔案還在，
  請改為開啟該檔案。
- 候選結果是依分數排序的，並非確知：短的文字（一兩個詞）可能被讀成好幾種語言中的某個詞，只有選對原文語言，
  正確的那個才可能排在第一位。
- 亂碼最多解開三次。
- 只解開字元集造成的亂碼。以其他方式跳脫的文字（HTML實體、百分比編碼、Base64、`\u`跳脫）不會被解碼。
- 不讀取UTF-32、UTF-7和EBCDIC，因為瀏覽器也不讀取它們；和瀏覽器一樣，ISO-8859-1以Windows-1252讀取，gb18030以GBK讀取。
- 檔案只能儲存為UTF-8，不提供以舊字元集儲存的功能。大於10 MB的檔案無法開啟，
  預覽只顯示前20,000個字元（下載的檔案包含全部內容）。
- 以文字形式貼上zip檔的檔名時可以修復；但不會開啟zip檔本身。

## 授權條款

MIT，詳見[LICENSE](../LICENSE)。
`src/domain/hangul.ts`和`src/domain/han.ts`中的諺文音節和漢字順序採用 CC BY-SA 4.0 —
請參閱 [licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt)。
Svelte、Unicode的IBM437對照表和這些順序的授權條款收錄在建置時產生的`THIRD_PARTY_LICENSES.txt`。
最上方的圖像採用 CC BY-SA 4.0 — 請參閱 [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)。
