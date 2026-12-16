<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="应用图标"></p>

<h1 align="center">网页版乱码修复工具</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/zh-hans/services/mojibake-fixer/">网站</a> · <a href="https://hobbyworker.me/zh-hans/projects/mojibake-fixer/">博客</a> · <a href="mailto:support@hobbyworker.me">联系我们</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <b>简体中文</b> · <a href="README.zh-Hant.md">繁體中文</a></p>

这是一个Web组件，能把乱码（国际上称为mojibake），例如`cafÃ©`、`ì•ˆë…•`或`ÇÑ±Û`，还原成原本写下的文字：
“café”“안녕”和“한글”。粘贴文本后，它会找出文本写入时所用的字符集和被误读时所用的字符集，能解开乱码了两三次的文本，
字符已经永久丢失时也会如实告知。用旧字符集保存的文件可以打开，用正确的字符集读取后另存为UTF-8。一切都在浏览器中完成：
粘贴的文本、打开的文件和还原的结果都不会发送到任何地方。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="粘贴了“Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.”的乱码修复工具，显示的是“修复乱码”标签页：第一个候选结果标有“最有可能”和“2重乱码”，内容为“Le café est déjà fermé à midi.”，附有原因（用UTF-8写的文本被当作Windows-1252读取，之后又以UTF-8保存，再被当作Windows-1252读取）和复制按钮，下方是第二个候选结果">
  </picture>
</p>

| 看起来的样子      | 原来的文字 | 发生了什么                                  |
| ----------------- | ---------- | ------------------------------------------- |
| `cafÃ©`           | café       | UTF-8被当作Windows-1252读取                 |
| `ì•ˆë…•`          | 안녕       | UTF-8的韩语被当作Windows-1252读取           |
| `æ—¥æœ¬èªž`       | 日本語     | UTF-8的日语被当作Windows-1252读取           |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет     | UTF-8的俄语被当作Windows-1252读取           |
| `ÇÑ±Û`            | 한글       | EUC-KR的韩语被当作Windows-1252读取          |
| `Ïðèâåò`          | Привет     | Windows-1251的俄语被当作Windows-1252读取    |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは | UTF-8的日语被当作Shift_JIS读取              |
| `浣犲ソ`          | 你好       | UTF-8的中文被当作GBK读取                    |
| `cafÃƒÂ©`         | café       | UTF-8被当作Windows-1252读取，发生了两次     |
| `�ѱ�`             | 한글       | EUC-KR的韩语被当作UTF-8读取 — 已丢失        |
| `占쏙옙`          | —          | 两个�以UTF-8保存后被当作EUC-KR读取 — 已丢失 |

- **修复乱码**：粘贴乱码文本，停止输入后就会开始查找。文本会按它可能被读取时所用的36种字符集分别还原成字节，
  再用它可能被写入时所用的37种字符集逐一读取这些字节：包括浏览器能读取的所有字符集，以及zip文件名曾经使用的IBM437。
  每种读取结果都会按其像不像所选语言的文字来打分，候选结果按从好到差的顺序排列；只有当第一个明显领先时，
  才会标为“**最有可能**”。每个候选结果都会说明文本是怎样乱掉的（“用UTF-8写的文本被当作Windows-1252读取。”）、
  还有多少个其他字符集组合能得到相同的文本，并带有复制按钮。分数不会显示。
- **多次乱码**：保存后又再次乱掉的乱码会一层一层地解开，最多三层，每一层都有自己的一句说明
  （“之后又以UTF-8保存，再被当作Windows-1252读取。”）。
- **补回**：复制乱码时丢失的不可见字符（Windows-1252显示不出任何内容的字节、变成普通空格的不换行空格），
  以及ISO-2022-JP缺失的转义字符，都会被补回。对于有多个字节序列读作同一字符的字符集（Shift_JIS、Big5、EUC-JP、GBK），
  会尝试所有序列。
- **无法还原的部分**：能识别�（U+FFFD）、`占쏙옙` / `锟斤拷` / `鐃緒申`和`???`，并说明原来在那里的字符为什么已经丢失。
  如果只有部分文本丢失，其余部分仍会照常还原，并统计丢失的字符数。
- **不是乱码的文本**：如果没有哪个候选结果比原样的文本读起来更通顺，工具会显示“这段文本看起来不是乱码。”，
  并把候选结果收在“**仍然显示候选结果**”后面。
- **原文语言**：文本变成乱码之前所用的语言。默认是页面的语言，可以从20种语言中选择——韩语、日语、中文（简体和繁体）、
  英语、西班牙语、法语、葡萄牙语、德语、意大利语、荷兰语、瑞典语、印度尼西亚语、波兰语、土耳其语、越南语、俄语、泰语、
  阿拉伯语和印地语——也可以选择任意语言。它告诉工具：正常的文本会用到哪些字母，以及文本可能曾以哪些旧字符集保存。
- **手动选择字符集**：如果你知道文本是用哪个字符集写的、又被当作哪个字符集读取，就可以按这种方式读回来。
- **被拆开的字母**：在Mac上创建的文件名在其他地方显示成`ㅎㅏㄴㄱㅡㄹ`（分解形式，NFD）时，会重新组合起来。
- **文件**：在同一个输入框中打开文本文件，或把它拖放到工具上，最大10 MB：TXT、CSV、SRT、SMI、HTML等。
  输入框会变成该文件的卡片，工具会说明文件是用哪个字符集写的（根据字节顺序标记，或用每种字符集读取后判断），
  显示文件开头在每种可选字符集下的读取结果，用所选的字符集预览整个文件，并保存为UTF-8（`name-utf8.csv`）。
  CSV和TSV文件会带上字节顺序标记——开头带有该标记的UTF-8 CSV可以直接用Excel正确打开——也可以选择总是添加或从不添加。
  换行符保持原样。
- **说明**：第二个标签页讲解为什么会出现乱码、如何从乱码的样子找出原因（十种样子，
  每一种都是工具打开时由浏览器当场生成的乱码，并带有“**试一试**”按钮，可以把它还原）、哪些文本无法还原、如何避免乱码，
  以及这个工具做了什么。

<p align="center"><img src="../.github/file.png" width="720" alt="在输入框的位置打开了fruits.csv（80字节）的“修复乱码”标签页：“这是用Shift_JIS写的文件。”，然后是“读取结果”——已选中的Shift_JIS读出一份日语的水果清单，接着是有24个字符无法读取的EUC-JP、有13个的Big5、GBK和有23个的UTF-8——下面是“其他29个字符集”按钮、用Shift_JIS显示的整个文件的预览、BOM设置“仅CSV和TSV”和“以UTF-8下载”，文件将保存为fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="打开了“从乱码的样子找原因”的“说明”标签页：左侧是主题列表，右侧是各种乱码的样子——UTF-8被当作Windows-1252读取的café（显示为cafÃ©）、안녕하세요、日本語和Привет，以及EUC-KR被当作Windows-1252读取的한글——每一种都附有它的特征和“试一试”按钮"></p>

所有字符集都用浏览器自带的解码器（`TextDecoder`）读取，把字符还原成字节的对照表也是在第一次需要时用这些解码器生成的，
因此还原的结果就是该浏览器读出的结果，也不需要为此下载任何东西。没有浏览器能读取的IBM437，
则来自Unicode的对照表（`CP437.TXT`）。韩语、日语和中文按每个谚文音节和汉字的书写频率来打分，
频率统计自Universal Dependencies的树库。查找和读取文件都在Web Worker中运行，
所以读取长文本或大文件时页面不会卡住。

本工具提供22种语言：英语、韩语、日语、中文（简体和繁体）、德语、西班牙语（西班牙和拉丁美洲）、法语、意大利语、
葡萄牙语（葡萄牙和巴西）、荷兰语、瑞典语、波兰语、俄语、土耳其语、阿拉伯语、印地语、泰语、印度尼西亚语和越南语，
并跟随所在页面的语言。其他语言一律显示英语。配色跟随设备的浅色或深色设置；如果页面把自己的设置传给它，则跟随页面的设置。

本仓库的源代码采用 MIT 许可证，
但 `src/domain/hangul.ts` 和 `src/domain/han.ts` 中的谚文音节顺序和汉字顺序除外：它们是从树库统计得出的，
与树库一样采用 CC BY-SA 4.0 许可证（[`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)）。
顶部的图标仅供展示，它不采用 MIT 许可证，
而是采用 CC BY-SA 4.0 许可证（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)），
用本仓库构建出的文件中也不包含它。

## 试用

乱码修复工具在[hobbyworker.me](https://hobbyworker.me/zh-hans/services/mojibake-fixer/)上运行，22种语言均可使用。

## 运行要求

- 较新的浏览器：Chrome或Edge 111及以上版本、Safari 16.4及以上版本、Firefox 114及以上版本。
- 不与任何外部通信：除了加载自身的文件——模块、它的分块和它的worker，全都来自模块所在的文件夹——工具不发出任何请求。
  Content Security Policy需要允许这些文件（`script-src 'self'`；如果策略设置了`worker-src`，
  还需要`worker-src 'self'`），以及元素放进自身影子根（shadow root）的样式（`style-src 'unsafe-inline'`）。
- 复制使用浏览器的剪贴板，而页面只有在HTTPS下（或在`localhost`上）才能使用剪贴板。在其他情况下，复制按钮会提示无法复制，
  这时可以手动选中文本并复制。

## 构建

```sh
npm install
npm run dev     # 演示页面，端口5196，可切换语言、主题和宽度
npm test        # 单元测试（Vitest）
npm run build   # dist/mojibake-fixer.js、它的分块（chunk）、它的worker和THIRD_PARTY_LICENSES.txt
```

构建和测试已在Node.js 24上验证。

`dist/mojibake-fixer.js`是一个包含Svelte的ES模块，加载时会注册`<mojibake-fixer>`。与它放在一起的是按需加载的文件：
它的worker（`mojibake-fixer-worker-….js`）、英语的说明（`mojibake-fixer-en-….js`），
以及其他每种语言的界面文字和说明（两个名为`mojibake-fixer-ko-….js`的文件）。请把它们放在同一个文件夹中，
并随附`THIRD_PARTY_LICENSES.txt`一起发布。

测试在Node中运行，而Node的`TextDecoder`读取EUC-KR、Big5、EUC-JP和Shift_JIS的方式与浏览器不同
（它缺少Chrome拥有的数千个字符）。因此测试使用的解码器是根据Chrome对每个字节和字节对的读取结果制作的，
这些结果已一次性测得并保存在`tests/fixtures/chrome.json.gz`中。

## 使用方法

1. 第一个标签页“**修复乱码**”：把乱码文本粘贴到输入框中。输入框上方的一行说明，它也可以接收文件。
   空的输入框下方有几个原文语言的示例，点一下即可试用。
2. 停止输入后，候选结果就会按从好到差的顺序出现。默认显示五个；“**再显示N个**”会显示其余的。
   每个候选结果都会说明文本是怎样乱掉的——每乱一次就有一句说明——并用标签标出过程中做了什么：
   “**2重乱码**”“**丢失N个字符**”“**补回N个不可见字符**”“**补回缺失的转义字符**”“**已组合字符**”。
   “**另有N种组合得到相同文本**”会列出能得到该文本的其他字符集组合。
3. 点击读起来正确的那个候选结果的复制按钮。如果文本很长，只显示前20,000个字符，但复制时会包含全部内容。
4. 输入框上方的“**原文语言**”表示文本原本是什么语言。最初选中的是页面的语言；如果文本是其他语言，
   请选择该语言或“**任意语言**”——尤其是短文本，它可能被读成好几种语言中的某个词。
5. 收在候选结果下方的“**手动选择字符集**”：选择“**写入时的字符集**”和“**读取时的字符集**”，文本就会按这种方式读回来。
   如果两者相同，或者文本中有读取时的字符集里没有的字符，也会给出提示。
6. “原文语言”旁边的“**打开文件…**”会在输入框中打开文件；拖放到工具上或粘贴到输入框中的文件也会被打开。
   输入框会变成该文件的卡片（点击卡片上的“**清除**”即可回到空的输入框），下方的一行会说明发现了什么：用某个字符集写成、
   带有字节顺序标记、只有英文字母、数字和符号、空文件，或者不是文本文件。
   “**读取结果**”会显示文件开头在五种字符集下的读取结果，“**其他N个字符集**”中是其余字符集的读取结果；
   请选择读起来正确的那个。预览会用该字符集显示整个文件，并注明有多少个字符无法读取。
7. 选择“**BOM**”——“**仅CSV和TSV**”“**添加**”或“**不添加**”——然后点击“**以UTF-8下载**”。
8. 第二个标签页“**说明**”列出各个主题，并显示所选的主题。点击某种乱码样子上的“**试一试**”，
   会把它放进“修复乱码”标签页的输入框，并用该示例的语言进行查找。

## 在页面中使用

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

该元素没有自己特有的属性。

- 语言取自元素的`lang`，没有时取最近的祖先元素的`lang`（通常是`<html lang>`），并随之变化。
  只有在没有任何元素声明语言时，才使用浏览器的语言。支持的语言有`en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`（西班牙）
  `es-419`（拉丁美洲）`fr` `pt`（葡萄牙）`pt-br`（巴西）`vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`；
  `zh-TW`、`pt-BR`这样的标签会映射到对应的语言。在阿拉伯语中，工具从右到左排版，字符集名称、数字和代码则保持从左到右；
  粘贴的文本保持它自身的方向。
- 浅色还是深色由CSS的`color-scheme`决定，默认跟随设备的设置。要跟随页面的深色模式，请为元素指定`color-scheme`：
  `mojibake-fixer { color-scheme: inherit; }`会沿用页面的值，
  也可以在页面处于深色时使用`mojibake-fixer { color-scheme: dark; }`。不支持`light-dark()`的浏览器
  （123之前的Chrome和Edge、120之前的Firefox、17.5之前的Safari）显示浅色配色。
- 元素会占满容器给它的宽度，宽度较窄时会重新排列。
- `localStorage`中只保存一项，即`mojibake-fixer:preferences`：原文语言、BOM和上次使用的标签页。粘贴的文本、
  打开的文件及其名称和还原的结果都不会保存。在浏览器的另一个标签页中选择的原文语言或BOM，这里也会随之采用。
- 页面地址表明打开的是哪个标签页：`?tab=fix`或`?tab=explain`，因此每个标签页都可以被链接。没有`tab`时，
  打开上次使用的标签页。元素用`history.replaceState`写入这个参数，其他参数保持原样。粘贴的内容绝不会写入地址。
- 用户的操作会作为一个冒泡且composed的`mojibake-fixer`事件发出。它的`detail`中只有种类、字符集和数字，
  绝不会有粘贴的文本、还原的结果、文件名或文件内容：

  | `detail.type` | 发送时机                                                              | 其他字段                                                                                                                                                                                                                         |
  | ------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `fix`         | 文本查找完毕且保持1.5秒不变时；同一语言下的同一段文本不会连续计数两次 | `verdict`（`intact` `sure` `unsure` `lost`）、`count`（候选结果数）、`written`和`read`（第一个候选结果最初是怎样乱掉的：字符集id，例如`utf-8`和`windows-1252`，或`none`）、`layers`（乱码了几次）、`language`（某种语言或`any`） |
  | `copy`        | 复制候选结果或手动选择字符集得到的结果时                              | `source`（`candidate` `manual`）、`rank`（第一个候选结果为`1`，手动选择字符集时为`0`）                                                                                                                                           |
  | `manual`      | 手动选择字符集时                                                      | `written`、`read`、`result`（`ok` `same` `foreign`）                                                                                                                                                                             |
  | `file`        | 打开文件时                                                            | `result`（`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`）、`charset`（最初的读取结果，或`none`）、`size`（`under_100kb` `under_1mb` `under_10mb` `over_10mb`）                                         |
  | `charset`     | 为文件选择了与最初找到的不同的字符集时                                | `charset`                                                                                                                                                                                                                        |
  | `download`    | 把文件保存为UTF-8时                                                   | `charset`（读取时所用的字符集）、`bom`（`true` `false`）                                                                                                                                                                         |
  | `setting`     | 更改原文语言或BOM时                                                   | `setting`（`language` `bom`）、`value`（某种语言、`any`或`page`；或`auto` `on` `off`）                                                                                                                                           |
  | `tab`         | 选择标签页时                                                          | `tab`（`fix` `explain`）                                                                                                                                                                                                         |
  | `explain`     | 打开说明中的某个主题时                                                | `topic`（`why` `shapes` `lost` `prevent` `how`）                                                                                                                                                                                 |
  | `example`     | 在“修复乱码”标签页中试用示例时                                        | `example`（`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`）                                                      |

  `EVENT`、`TAG`、`LOCALES`、`isRightToLeft`以及`FixerEvent`和`Locale`类型均已导出。

自行构建时，可以给工具加上两个部分。`buttonRowItem()`返回一个Svelte组件，
绘制在标签页那一行的末尾（例如带有`icon-button`类的圆形按钮）；`footer()`返回的组件绘制在最底部。
两者都会收到当前显示的语言（`{ language }`，即`PartProps`类型），并位于工具的影子根之内，
使用工具的配色（`--mf-*`自定义属性）：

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

`src/app/index.ts`不注册任何元素，因此子类可以使用`mojibake-fixer`这个名称。
源码使用了`vite.config.ts`中设置的路径别名（`$domain`、`$data`、`$presentation`、`$ui`），
并用`new Worker(new URL(…, import.meta.url))`加载它的worker；编译这些源码的构建需要同样的别名，
并且必须把worker一起打包（Vite会这样做）。

## 结构

```
src/
├── domain/         字符集、把文本还原成字节再重新读取、乱码的层、补回的内容、分数、丢失的内容、识别文件的字符集、偏好设置（无输入输出）
├── data/           浏览器的解码器、IBM437、worker及其中运行的内容、localStorage、剪贴板、文件和下载、页面的地址和语言
├── presentation/   界面要绘制的内容：修复、文件、标签页、说明及其示例、事件、语言
├── ui/             界面（Svelte）、22种语言的界面文字（words/）、22种语言的说明（explain/）
└── app/            <mojibake-fixer>元素：index.ts是公开API，不注册任何元素；main.ts是打包入口
tests/              Vitest：实验中的乱码和其他样本、乱码了不止一次的文本、补回的内容和丢失的内容、文件、偏好设置和地址、界面文字和说明；fixtures/中存放Chrome的读取结果
scripts/            检查所有import都指向内层：ui → presentation → domain ← data
licenses/           IBM437对照表的Unicode许可证、谚文音节和汉字顺序的出处，以及CC BY-SA 4.0
docs/               这些README
index.html          演示页面
```

只有`ui`和`app`导入Svelte；`npm run check`负责检查这一点。每种语言的界面文字都与英语有相同的键和占位符；
这一点同样由类型检查和测试来保证。

## 限制

- 已经丢失的内容无法找回：�和`???`所在的位置，原来的字符在文本来到这里之前就已被丢弃。如果原始文件还在，
  请改为打开那个文件。
- 候选结果是按分数排序的，并非确知：短文本（一两个词）可能被读成好几种语言中的某个词，只有选对原文语言，
  正确的那个才可能排在第一位。
- 乱码最多解开三次。
- 只解开字符集造成的乱码。以其他方式转义的文本（HTML实体、百分号编码、Base64、`\u`转义）不会被解码。
- 不读取UTF-32、UTF-7和EBCDIC，因为浏览器也不读取它们；与浏览器一样，ISO-8859-1按Windows-1252读取，gb18030按GBK读取。
- 文件只能保存为UTF-8，不提供以旧字符集保存的功能。大于10 MB的文件无法打开，
  预览只显示前20,000个字符（下载的文件包含全部内容）。
- zip文件的文件名以文本形式粘贴时可以修复；但不会打开zip文件本身。

## 许可证

MIT，详见[LICENSE](../LICENSE)。
`src/domain/hangul.ts`和`src/domain/han.ts`中的谚文音节和汉字顺序采用 CC BY-SA 4.0 —
参见 [licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt)。
Svelte、Unicode的IBM437对照表和这些顺序的许可证都在构建时生成的`THIRD_PARTY_LICENSES.txt`中。
顶部的图标采用 CC BY-SA 4.0 — 参见 [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)。
