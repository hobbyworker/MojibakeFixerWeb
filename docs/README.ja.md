<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="アプリアイコン"></p>

<h1 align="center">Web向け文字化け復元ツール</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ja/services/mojibake-fixer/">Webサイト</a> · <a href="https://hobbyworker.me/ja/projects/mojibake-fixer/">ブログ</a> · <a href="mailto:support@hobbyworker.me">お問い合わせ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <b>日本語</b> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

`cafÃ©`、`ì•ˆë…•`、`ÇÑ±Û`のような文字化け（mojibake）したテキストを、
書かれたとおりの「café」「안녕」「한글」に戻すWebコンポーネントです。テキストを貼り付けると、
そのテキストが書かれたときの文字コードと、誤って読まれたときの文字コードを見つけ出し、2重・3重の文字化けも元に戻し、
文字が完全に失われている場合はそう伝えます。古い文字コードで保存されたファイルを開き、正しい文字コードで読んで、
UTF-8で保存することもできます。すべての処理はブラウザー内で行われ、貼り付けたテキスト、開いたファイル、
元に戻した結果がどこかへ送信されることはありません。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="「Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.」を貼り付けた文字化け復元ツールの「文字化けを直す」タブ。「最も可能性が高い」と「2重の文字化け」の印が付いた1つ目の候補は「Le café est déjà fermé à midi.」で、その原因（UTF-8で書かれてWindows-1252として読まれ、それがさらにUTF-8で保存されてWindows-1252として読まれた）とコピーボタンがあり、その下に2つ目の候補がある">
  </picture>
</p>

| 文字化けの見た目  | 元のテキスト | 起きたこと                                           |
| ----------------- | ------------ | ---------------------------------------------------- |
| `cafÃ©`           | café         | UTF-8をWindows-1252として読んだ                      |
| `ì•ˆë…•`          | 안녕         | UTF-8の韓国語をWindows-1252として読んだ              |
| `æ—¥æœ¬èªž`       | 日本語       | UTF-8の日本語をWindows-1252として読んだ              |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет       | UTF-8のロシア語をWindows-1252として読んだ            |
| `ÇÑ±Û`            | 한글         | EUC-KRの韓国語をWindows-1252として読んだ             |
| `Ïðèâåò`          | Привет       | Windows-1251のロシア語をWindows-1252として読んだ     |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは   | UTF-8の日本語をShift_JISとして読んだ                 |
| `浣犲ソ`          | 你好         | UTF-8の中国語をGBKとして読んだ                       |
| `cafÃƒÂ©`         | café         | UTF-8をWindows-1252として読むことが2回               |
| `�ѱ�`             | 한글         | EUC-KRの韓国語をUTF-8として読んだ — 失われた         |
| `占쏙옙`          | —            | 2つの�をUTF-8で保存し、EUC-KRとして読んだ — 失われた |

- **文字化けを直す**：文字化けしたテキストを貼り付けると、入力が止まったところで探し始めます。テキストを、
  読むときに使われた可能性のある36種類の文字コードそれぞれでバイトに戻し、そのバイトを、
  書くときに使われた可能性のある37種類の文字コードそれぞれで読みます。対象は、ブラウザーが読めるすべての文字コードと、
  zipのファイル名に使われていたIBM437です。読んだ結果ごとに、選んだ言語の文章らしさをスコアにし、
  よいものから順に候補として並べます。1つ目の候補がほかより明らかに上回るときだけ、
  「**最も可能性が高い**」と表示します。各候補には、
  テキストがどう化けたか（「UTF-8で書かれたテキストがWindows-1252として読まれました。」）と、
  同じテキストになる文字コードの組み合わせがほかにいくつあるかが示され、コピーボタンが付きます。スコアは表示しません。
- **何重もの文字化け**：化けたまま保存され、さらに化けたテキストを、3重まで1層ずつほどき、
  層ごとに1文ずつ説明を付けます（「それがさらにUTF-8で保存され、Windows-1252として読まれました。」）。
- **補完**：文字化けしたテキストをコピーするときに抜け落ちる見えない文字（Windows-1252では何も表示されないバイトや、
  普通のスペースに変わったノーブレークスペース）と、ISO-2022-JPで欠けたエスケープ文字を補います。
  同じ文字として読まれるバイト列が複数ある文字コード（Shift_JIS、Big5、EUC-JP、GBK）では、そのすべてを試します。
- **元に戻せないもの**：�（U+FFFD）、`占쏙옙` / `锟斤拷` / `鐃緒申`、`???`を見分け、
  そこにあった文字がなぜ失われたのかを伝えます。テキストの一部だけが失われた場合は、その周りの残りの部分が元に戻り、
  失われた文字の数を数えます。
- **文字化けしていないテキスト**：どの候補も元のテキストより読みやすくならないときは、
  「このテキストは文字化けしていないようです。」と表示し、候補は「**それでも候補を表示**」の奥にしまっておきます。
- **元の言語**：文字化けする前のテキストの言語です。既定ではページの言語で、20言語（韓国語、日本語、
  中国語（簡体字・繁体字）、英語、スペイン語、フランス語、ポルトガル語、ドイツ語、イタリア語、オランダ語、
  スウェーデン語、インドネシア語、ポーランド語、トルコ語、ベトナム語、ロシア語、タイ語、アラビア語、
  ヒンディー語）のどれか、またはすべての言語を選べます。言語がわかると、正常なテキストがどの文字を使うのか、
  どの古い文字コードで保存されていそうかがわかります。
- **文字コードを自分で選ぶ**：テキストを書いたときの文字コードと読んだときの文字コードがわかっている場合に、
  そのとおりに読み直します。
- **分解された文字**：Macで作ったファイル名が、ほかの環境で`ㅎㅏㄴㄱㅡㄹ`のように（分解された形、
  NFD）表示されるものを結合し直します。
- **ファイル**：10 MBまでのテキストファイル（TXT、CSV、SRT、SMI、HTMLなど）を同じ入力欄で開くか、
  ツールにドロップします。入力欄はそのファイルのカードになり、ツールは、ファイルがどの文字コードで書かれたかを、
  バイト順マーク（BOM）から、またはすべての文字コードで読んでみて判定します。
  選べる文字コードごとにファイルの先頭がどう読めるかを示し、選んだ文字コードでファイル全体をプレビューし、
  UTF-8で保存します（`name-utf8.csv`）。BOMは、CSVとTSVのファイルにだけ付けるか（先頭にBOMがあるUTF-8のCSVは、
  Excelでそのまま開けます）、常に付けるか、付けないかを選べます。改行コードはそのままにします。
- **解説**：2つ目のタブで、文字化けが起きる理由、化け方から原因を探る方法（10の化け方。
  どれもツールを開いたときにブラウザー自身が化けさせたもので、「**試す**」で1つずつ元に戻してみられます）、
  元に戻せないテキスト、文字化けを防ぐ方法、このツールがしていることを解説します。

<p align="center"><img src="../.github/file.png" width="720" alt="テキストの代わりにfruits.csv（80バイト）を開いた「文字化けを直す」タブ。「Shift_JISで書かれています。」の下に「読み込み結果」があり、選択中のShift_JISは日本語の果物の一覧として読め、続いて読めない文字が24個のEUC-JP、13個のBig5、GBK、23個のUTF-8が並ぶ。その下に「ほかの文字コード29件」のボタン、Shift_JISで表示したファイル全体のプレビュー、BOMの設定「CSV・TSVのみ」と「UTF-8でダウンロード」があり、fruits-utf8.csvとして保存される"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="「化け方から原因を探る」を開いた「解説」タブ。左にトピックの一覧、右に化け方の例として、UTF-8で書かれてWindows-1252として読まれたcafé（cafÃ©）、안녕하세요、日本語、Привет、そしてEUC-KRで書かれてWindows-1252として読まれた한글が並び、それぞれに見分け方と「試す」ボタンがある"></p>

すべての文字コードは、ブラウザー自身のデコーダー（`TextDecoder`）で読み、文字をバイトに戻す表も、
初めて必要になったときにそのデコーダーから作ります。そのため、元に戻すときの基準はそのブラウザーの読み方そのものになり、
そのために何かをダウンロードする必要もありません。どのブラウザーも読まないIBM437は、
Unicodeの表（`CP437.TXT`）から作っています。
韓国語・日本語・中国語のスコアには、Universal Dependenciesのツリーバンクで数えた、
ハングル音節と漢字それぞれの出現頻度を使います。検索とファイルの読み込みはWeb Workerで動くので、
長いテキストや大きなファイルを読んでいる間もページは止まりません。

このツールは22言語に対応しています。英語、韓国語、日本語、中国語（簡体字・繁体字）、ドイツ語、
スペイン語（スペイン・ラテンアメリカ）、フランス語、イタリア語、ポルトガル語（ポルトガル・ブラジル）、オランダ語、
スウェーデン語、ポーランド語、ロシア語、トルコ語、アラビア語、ヒンディー語、タイ語、インドネシア語、ベトナム語です。
表示言語は、置かれたページの言語に従います。それ以外の言語では英語で表示されます。
配色はデバイスのライト／ダーク設定に従い、ページが自身の設定を渡した場合はページの設定に従います。

このリポジトリのソースはMITライセンスです。
ただし、`src/domain/hangul.ts`と`src/domain/han.ts`のハングル音節と漢字の順序はツリーバンクから数えたもので、
ツリーバンクと同じCC BY-SA 4.0です（[`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)）。
冒頭のアイコンは紹介のために置いた画像で、
MITライセンスではなくCC BY-SA 4.0です（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)）。
このリポジトリからビルドしたものには含まれません。

## 試してみる

文字化け復元ツールは[hobbyworker.me](https://hobbyworker.me/ja/services/mojibake-fixer/)で公開しており、
22言語すべてで使えます。

## 動作要件

- 最新のブラウザー：ChromeまたはEdge 111以降、Safari 16.4以降、Firefox 114以降。
- 外部への通信はありません。ツールは、自身のファイルを読み込む以外のリクエストを送りません。そのファイルとは、
  モジュール、そのチャンク、ワーカーで、どれもモジュールと同じフォルダーから読み込みます。Content Security Policyでは、
  これらのファイル（`script-src 'self'`と、ポリシーで`worker-src`を設定している場合は`worker-src 'self'`）と、
  要素が自身のシャドウルートに入れるスタイル（`style-src 'unsafe-inline'`）を許可する必要があります。
- コピーにはブラウザーのクリップボードを使います。ページがクリップボードを使えるのは、
  HTTPS（または`localhost`）の場合だけです。それ以外では、コピーボタンはコピーできなかったことを表示します。その場合は、
  テキストを選択して手動でコピーできます。

## ビルド

```sh
npm install
npm run dev     # デモページ（ポート5196）。言語、テーマ、幅を切り替えられる
npm test        # 単体テスト（Vitest）
npm run build   # dist/mojibake-fixer.js、そのチャンク、ワーカー、THIRD_PARTY_LICENSES.txt
```

ビルドとテストはNode.js 24で確認しています。

`dist/mojibake-fixer.js`はSvelteを含むESモジュールで、読み込まれると`<mojibake-fixer>`を登録します。その隣に、
必要になったときに読み込まれるファイルがあります。ワーカー（`mojibake-fixer-worker-….js`）、
英語の解説（`mojibake-fixer-en-….js`）、
英語以外の各言語の文言と解説（`mojibake-fixer-ko-….js`という名前のファイルが2つ）です。
これらを1つのフォルダーにまとめて置き、`THIRD_PARTY_LICENSES.txt`も一緒に配布してください。

テストはNodeで動きますが、Nodeの`TextDecoder`はEUC-KR、Big5、EUC-JP、
Shift_JISをブラウザーとは違うように読みます（Chromeにある文字が数千個欠けています）。そのためテストでは、
Chromeがすべてのバイトとバイトの組をどう読んだかをもとに作ったデコーダーで読みます。Chromeの読み方は一度だけ測って、
`tests/fixtures/chrome.json.gz`に収めてあります。

## 使い方

1. 1つ目のタブ「**文字化けを直す**」：文字化けしたテキストを入力欄に貼り付けます。入力欄の上の1行にもあるとおり、
   ファイルも開けます。入力欄が空のときは、その下に元の言語の例がいくつかあり、押すと試せます。
2. 入力が止まるとすぐに、よいものから順に候補が表示されます。表示されるのは5件で、
   「**さらにN件表示**」で残りを表示します。各候補には、テキストがどう化けたか（化けた回数ごとに1文）が示され、
   途中で行ったことがタグで付きます。「**2重の文字化け**」、「**N文字欠落**」、「**見えない文字をN個補完**」、
   「**欠けたエスケープ文字を補完**」、「**文字を結合**」です。「**同じテキストになるほかの組み合わせN件**」は、
   同じテキストになるほかの文字コードの組み合わせを一覧にします。
3. 正しく読める候補のコピーボタンを押します。テキストが長い場合、表示されるのは最初の20,000文字だけですが、
   コピーするとすべてが含まれます。
4. 入力欄の上の「**元の言語**」で、テキストが何語だったかを指定します。最初はページの言語が選ばれています。
   テキストがほかの言語なら、その言語か「**すべての言語**」を選んでください。特に短いテキストは、
   いくつもの言語の単語として読めることがあります。
5. 候補の下に折りたたまれた「**文字コードを自分で選ぶ**」：
   「**書いたときの文字コード**」と「**読んだときの文字コード**」を選ぶと、そのとおりにテキストを読み直します。
   2つが同じとき、または読んだときの文字コードにない文字がテキストにあるときは、そう表示します。
6. 「元の言語」の横にある「**ファイルを開く…**」を押すと、入力欄でファイルを開けます。ツールにドロップしたファイルや、
   入力欄に貼り付けたファイルも、そこで開きます。
   入力欄はそのファイルのカードになり（カードの「**消去**」を押すと空の入力欄に戻ります）、その下の行に、
   わかったことが表示されます。どの文字コードで書かれたか、バイト順マーク（BOM）があるか、英字・数字・記号だけか、空か、
   テキストファイルではないか、です。「**読み込み結果**」はファイルの先頭を5つの文字コードで表示し、
   「**ほかの文字コードN件**」で残りの文字コードでも表示します。正しく読めるものを選んでください。プレビューには、
   その文字コードで読んだファイル全体が、読めなかった文字の数とともに表示されます。
7. 「**BOM**」（「**CSV・TSVのみ**」、「**付ける**」、「**付けない**」）を選び、「**UTF-8でダウンロード**」を押します。
8. 2つ目のタブ「**解説**」は、トピックの一覧と、選んだトピックを表示します。化け方の「**試す**」を押すと、
   その化け方が「文字化けを直す」タブの入力欄に入り、例の言語で検索されます。

## ページに組み込む

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

この要素に独自の属性はありません。

- 言語は、要素の`lang`、なければ最も近い祖先の`lang`（通常は`<html lang>`）で決まり、その値が変われば切り替わります。
  どの要素にも指定がない場合に限り、ブラウザーの言語を使います。対応する言語は`en` `ko` `ja` `zh-hans` `zh-hant` `id`
  `es`（スペイン）`es-419`（ラテンアメリカ）`fr` `pt`（ポルトガル）`pt-br`（ブラジル）`vi` `de` `it` `pl` `ru` `th` `ar`
  `nl` `sv` `tr` `hi`で、`zh-TW`や`pt-BR`のようなタグは対応する言語に読み替えます。アラビア語では、
  ツールは右から左へ配置され、文字コード名、数字、コードは左から右のままです。貼り付けたテキストは、
  それ自身の方向を保ちます。
- ライトかダークかはCSSの`color-scheme`で決まり、既定ではデバイスの設定に従います。ページのダークモードに合わせるには、
  要素に`color-scheme`を指定します。`mojibake-fixer { color-scheme: inherit; }`ならページの値を引き継ぎます。
  ページがダークの間だけ`mojibake-fixer { color-scheme: dark; }`を指定する方法もあります。
  `light-dark()`に対応していないブラウザー（123より前のChromeとEdge、120より前のFirefox、17.5より前のSafari）では、
  ライトの配色で表示されます。
- 要素はコンテナーから与えられた幅いっぱいに広がり、幅が狭いときは配置を変えます。
- `localStorage`に保存する項目は`mojibake-fixer:preferences`の1つだけです。中身は、元の言語、BOM、最後に使ったタブです。
  貼り付けたテキスト、開いたファイルとその名前、元に戻した結果は保存しません。
  ブラウザーの別のタブで元の言語やBOMを選ぶと、こちらにも反映されます。
- どのタブを開いているかは、ページのURLに表れます（`?tab=fix`、`?tab=explain`）。そのため、どのタブにもリンクできます。
  `tab`がなければ、最後に使ったタブが開きます。要素はこのパラメーターを`history.replaceState`で書き込み、
  ほかのパラメーターはそのままにします。貼り付けた内容をURLに入れることはありません。
- 利用者が行った操作は、バブリングするcomposedな`mojibake-fixer`イベントとして通知されます。`detail`に入るのは種別、
  文字コード、数値だけで、貼り付けたテキスト、元に戻した結果、ファイルの名前や中身が入ることはありません。

  | `detail.type` | 送信されるタイミング                                                                                     | そのほかのフィールド                                                                                                                                                                                                                          |
  | ------------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `fix`         | テキストを検索し、そのテキストが1.5秒間変わらなかったとき。同じ言語の同じテキストは、続けて2回は数えない | `verdict`（`intact` `sure` `unsure` `lost`）、`count`（候補の数）、`written`と`read`（1つ目の候補が最初にどう化けたか。`utf-8`や`windows-1252`のような文字コードのID、または`none`）、`layers`（化けた回数）、`language`（言語、または`any`） |
  | `copy`        | 候補、または自分で選んだ文字コードで読んだ結果をコピーしたとき                                           | `source`（`candidate` `manual`）、`rank`（1つ目の候補なら`1`、自分で選んだ文字コードなら`0`）                                                                                                                                                 |
  | `manual`      | 文字コードを自分で選んだとき                                                                             | `written`、`read`、`result`（`ok` `same` `foreign`）                                                                                                                                                                                          |
  | `file`        | ファイルを開いたとき                                                                                     | `result`（`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`）、`charset`（最初の読み込み結果の文字コード、または`none`）、`size`（`under_100kb` `under_1mb` `under_10mb` `over_10mb`）                                  |
  | `charset`     | 最初に見つかったものとは別の文字コードをファイルに選んだとき                                             | `charset`                                                                                                                                                                                                                                     |
  | `download`    | ファイルをUTF-8で保存したとき                                                                            | `charset`（読み込んだ文字コード）、`bom`（`true` `false`）                                                                                                                                                                                    |
  | `setting`     | 元の言語またはBOMを変更したとき                                                                          | `setting`（`language` `bom`）、`value`（言語、`any`、`page`、または`auto` `on` `off`）                                                                                                                                                        |
  | `tab`         | タブを選択したとき                                                                                       | `tab`（`fix` `explain`）                                                                                                                                                                                                                      |
  | `explain`     | 解説のトピックを開いたとき                                                                               | `topic`（`why` `shapes` `lost` `prevent` `how`）                                                                                                                                                                                              |
  | `example`     | 「文字化けを直す」タブで例を試したとき                                                                   | `example`（`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`）                                                                   |

  `EVENT`、`TAG`、`LOCALES`、`isRightToLeft`と、`FixerEvent`型、`Locale`型をエクスポートしています。

独自のビルドを作れば、ツールに2つの部品を追加できます。
`buttonRowItem()`はタブの並びの末尾に描画するSvelteコンポーネント（たとえば`icon-button`クラスを付けた丸いボタン）を、
`footer()`は最下部に描画するコンポーネントを返します。どちらも表示中の言語（`{ language }`、`PartProps`型）を受け取り、
ツールのシャドウルートの中に、ツールの配色（`--mf-*`カスタムプロパティ）で描画されます。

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

`src/app/index.ts`は何も登録しないので、サブクラスが`mojibake-fixer`という名前を使えます。
ソースは`vite.config.ts`で設定したパスエイリアス（`$domain`、`$data`、`$presentation`、`$ui`）を使って書かれ、
ワーカーを`new Worker(new URL(…, import.meta.url))`で読み込みます。
これをコンパイルするビルドには同じエイリアスが必要で、ワーカーもバンドルしなければなりません（Viteはそうします）。

## 構成

```
src/
├── domain/         文字コード、テキストをバイトに戻して読み直す処理、文字化けの層、補完するもの、スコア、失われたもの、ファイルの文字コードの判定、設定（入出力なし）
├── data/           ブラウザーのデコーダー、IBM437、ワーカーとその中で動く処理、localStorage、クリップボード、ファイルとダウンロード、ページのURLと言語
├── presentation/   UIが描画する内容：文字化けの修正、ファイル、タブ、解説とその例、イベント、言語
├── ui/             UI（Svelte）、22言語の文言（words/）、22言語の解説（explain/）
└── app/            <mojibake-fixer>要素。index.tsは公開APIで何も登録しない。main.tsはバンドルのエントリーポイント
tests/              Vitest：実験で使った文字化けとほかのサンプル、何重もの文字化け、補完するものと失われるもの、ファイル、設定とURL、文言と解説。fixtures/にはChromeが読んだ結果がある
scripts/            すべてのimportが内側を向いていることの検査：ui → presentation → domain ← data
licenses/           IBM437の表に付くUnicodeのライセンス、ハングル音節と漢字の順序の出典、CC BY-SA 4.0
docs/               これらのREADME
index.html          デモページ
```

Svelteをimportするのは`ui`と`app`だけで、`npm run check`がこれを検査します。各言語の文言は、
英語と同じキーとプレースホルダーを持ちます。こちらも型チェックとテストが検査します。

## 制限事項

- 失われたものは戻りません。�や`???`は、テキストがここに来る前に元の文字が捨てられた跡です。元のファイルが残っていれば、
  代わりにそのファイルを開いてください。
- 候補の順位はスコアによるもので、確かなものではありません。短いテキスト（1語か2語）は、
  いくつもの言語の単語として読めることがあり、正しい元の言語を選んで初めて正しい候補が先頭に来ることもあります。
- 元に戻せるのは3重の文字化けまでです。
- 元に戻すのは文字コードだけです。ほかの方法でエスケープされたテキスト（HTMLエンティティ、パーセントエンコーディング、
  Base64、`\u`エスケープ）はデコードしません。
- UTF-32、UTF-7、EBCDICは、ブラウザーが読まないため読みません。ISO-8859-1はWindows-1252として、
  gb18030はGBKとして読みます。どちらもブラウザーと同じです。
- ファイルはUTF-8でのみ保存します。古い文字コードで保存する機能はありません。10 MBを超えるファイルは開かず、
  プレビューには最初の20,000文字を表示します（ダウンロードしたファイルにはすべて含まれます）。
- zipファイル内のファイル名は、テキストとして貼り付ければ直せます。zipファイルそのものは開きません。

## ライセンス

MITライセンスです。[LICENSE](../LICENSE)を参照してください。
`src/domain/hangul.ts`と`src/domain/han.ts`のハングル音節と漢字の順序はCC BY-SA 4.0 —
[licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt)を参照してください。
Svelte、UnicodeのIBM437の表、これらの順序のライセンスは、
ビルド時に生成される`THIRD_PARTY_LICENSES.txt`にあります。
冒頭のアイコンはCC BY-SA 4.0 — [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)を参照してください。
