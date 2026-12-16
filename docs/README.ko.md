<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="앱 아이콘"></p>

<h1 align="center">깨진 글자 되돌리기</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ko/services/mojibake-fixer/">웹사이트</a> · <a href="https://hobbyworker.me/ko/projects/mojibake-fixer/">블로그</a> · <a href="mailto:support@hobbyworker.me">문의</a></p>

<p align="center"><a href="../README.md">English</a> · <b>한국어</b> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

`cafÃ©` · `ì•ˆë…•` · `ÇÑ±Û` 같은 깨진 글(모지바케, 文字化け)을 원래 쓴 글인 「café」 · 「안녕」 · 「한글」로 되돌리는 웹
컴포넌트입니다. 글을 붙여 넣으면 그 글을 쓴 문자 집합과 잘못 읽은 문자 집합을 찾아내고, 두세 번 깨진 글도 되돌리며,
글자를 아주 잃었을 때는 그렇다고 알려 줍니다. 옛 문자 집합으로 저장한 파일도 열어서 맞는 문자 집합으로 읽고 UTF-8 로
저장할 수 있습니다. 모든 일이 브라우저 안에서 끝납니다 — 붙여 넣은 글, 연 파일, 되돌린 결과는 어디로도 보내지 않습니다.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="「Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.」를 붙여 넣은 깨진 글자 되돌리기의 고치기 탭 — 가장 그럴듯함 · 2번 깨짐 표시가 붙은 첫째 후보 「Le café est déjà fermé à midi.」와 그 원인(UTF-8 로 쓴 글을 Windows-1252 로 읽고, 그것을 다시 UTF-8 로 저장해 Windows-1252 로 읽음), 복사 버튼, 그 아래 둘째 후보">
  </picture>
</p>

| 깨진 모양         | 원래 글    | 어떻게 깨졌나                                   |
| ----------------- | ---------- | ----------------------------------------------- |
| `cafÃ©`           | café       | UTF-8 글을 Windows-1252 로 읽음                 |
| `ì•ˆë…•`          | 안녕       | UTF-8 한국어를 Windows-1252 로 읽음             |
| `æ—¥æœ¬èªž`       | 日本語     | UTF-8 일본어를 Windows-1252 로 읽음             |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет     | UTF-8 러시아어를 Windows-1252 로 읽음           |
| `ÇÑ±Û`            | 한글       | EUC-KR 한국어를 Windows-1252 로 읽음            |
| `Ïðèâåò`          | Привет     | Windows-1251 러시아어를 Windows-1252 로 읽음    |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは | UTF-8 일본어를 Shift_JIS 로 읽음                |
| `浣犲ソ`          | 你好       | UTF-8 중국어를 GBK 로 읽음                      |
| `cafÃƒÂ©`         | café       | UTF-8 글을 Windows-1252 로 읽기를 두 번         |
| `�ѱ�`             | 한글       | EUC-KR 한국어를 UTF-8 로 읽음 — 잃음            |
| `占쏙옙`          | —          | � 두 개를 UTF-8 로 저장해 EUC-KR 로 읽음 — 잃음 |

- **고치기** — 깨진 글을 붙여 넣고 입력을 멈추면 곧바로 찾기 시작합니다. 글을 읽었을 수 있는 문자 집합 36가지 각각의
  바이트로 되돌리고, 그 바이트를 썼을 수 있는 문자 집합 37가지로 각각 다시 읽습니다 — 브라우저가 읽는 문자 집합 모두와,
  zip 파일 이름을 쓰던 IBM437 입니다. 읽은 결과마다 고른 언어의 글처럼 보이는 정도로 점수를 매겨 나은 것부터 후보를
  늘어놓고, 첫째 후보가 뚜렷이 앞설 때만 **가장 그럴듯함** 이라고 붙입니다. 후보마다 글이 어떻게 깨졌는지(「UTF-8(으)로
  쓴 글을 Windows-1252(으)로 읽었습니다.」)와 같은 글이 나오는 다른 문자 집합 조합이 몇 개인지를 알려 주고, 복사 버튼이
  있습니다. 점수는 보이지 않습니다.
- **여러 번 깨진 글** — 깨진 채 저장되어 다시 깨진 글을 세 겹까지 한 겹씩 풀고, 겹마다 문장을 하나씩 따로
  붙입니다(「그것을 다시 UTF-8(으)로 저장해 Windows-1252(으)로 읽었습니다.」).
- **채워 넣기** — 깨진 글을 복사할 때 빠지는 보이지 않는 글자(Windows-1252 로는 아무것도 보이지 않는 바이트, 일반
  공백으로 바뀐 줄바꿈 없는 공백)와 ISO-2022-JP 에서 빠진 이스케이프 문자를 채웁니다. 같은 글자로 읽히는 바이트 열이 둘
  이상인 문자 집합(Shift_JIS · Big5 · EUC-JP · GBK)에서는 그 바이트 열을 모두 해 봅니다.
- **되돌릴 수 없는 것** — �(U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申`, `???` 를 알아보고, 그 자리에 있던 글자가 왜
  사라졌는지 알려 줍니다. 글의 일부만 잃었으면 그 둘레의 나머지는 되돌아오고, 잃은 글자의 수를 셉니다.
- **깨지지 않은 글** — 넣은 글 그대로보다 더 잘 읽히는 후보가 없으면 「깨진 글이 아닌 것 같습니다.」라고 알리고, 후보는
  **그래도 후보 보기** 뒤에 접어 둡니다.
- **원래 언어** — 깨지기 전에 글이 쓰인 언어입니다. 기본은 페이지의 언어이고, 20개 언어 — 한국어, 일본어, 중국어(간체 ·
  번체), 영어, 스페인어, 프랑스어, 포르투갈어, 독일어, 이탈리아어, 네덜란드어, 스웨덴어, 인도네시아어, 폴란드어, 터키어,
  베트남어, 러시아어, 태국어, 아랍어, 힌디어 — 가운데 하나나 모든 언어를 고를 수 있습니다. 이것으로 온전한 글이 어떤
  글자를 쓰는지, 어느 옛 문자 집합에 담겼을 법한지를 압니다.
- **직접 고르기** — 글을 쓴 문자 집합과 읽은 문자 집합을 알 때 그대로 되읽어 봅니다.
- **풀린 자모** — 맥에서 만든 파일 이름이 다른 곳에서 `ㅎㅏㄴㄱㅡㄹ` 처럼(자모가 풀린 꼴, NFD) 보이면 다시 합칩니다.
- **파일** — 같은 입력란에서 글 파일을 열거나 도구에 놓습니다. 10 MB 까지, TXT · CSV · SRT · SMI · HTML 등을 엽니다.
  입력란은 그 파일의 카드가 되고, 도구는 파일을 어느 문자 집합으로 썼는지 — 바이트 순서 표시(BOM)를 보거나 모든 문자
  집합으로 읽어 보고 — 알려 주고, 고를 수 있는 문자 집합마다 파일 앞부분이 어떻게 읽히는지 보여 주며, 고른 문자 집합으로
  파일 전체를 미리 보여 주고, UTF-8 로 저장합니다(`name-utf8.csv`). 바이트 순서 표시는 CSV · TSV 파일에만 넣거나(엑셀은
  이것으로 시작하는 UTF-8 CSV 를 그대로 엽니다), 늘 넣거나, 넣지 않을 수 있습니다. 줄바꿈 문자는 그대로 둡니다.
- **설명** — 둘째 탭이 글자가 왜 깨지는지, 깨진 모양으로 원인을 찾는 법(모양 열 가지로, 모두 도구가 열릴 때 브라우저가
  직접 깨뜨린 것이고 **해 보기** 로 하나씩 되돌려 볼 수 있습니다), 되돌릴 수 없는 글, 다시 깨지지 않게 하는 법, 이
  도구가 하는 일을 설명합니다.

<p align="center"><img src="../.github/file.png" width="720" alt="입력란 자리에 fruits.csv(80바이트)를 연 고치기 탭 — 「Shift_JIS(으)로 쓴 파일입니다.」, 그 아래 읽어 본 결과: 골라 둔 Shift_JIS 는 일본어 과일 목록으로 읽히고, 이어서 읽지 못한 글자가 24개인 EUC-JP, 13개인 Big5, GBK, 23개인 UTF-8 — 그리고 다른 문자 집합 29개 버튼, Shift_JIS 로 본 파일 전체의 미리 보기, BOM 설정 「CSV · TSV만」과 UTF-8로 내려받기, fruits-utf8.csv 로 저장됨"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="깨진 모양으로 원인 찾기를 연 설명 탭 — 왼쪽에 설명 목록, 오른쪽에 깨진 모양들: UTF-8 로 쓴 café(cafÃ©) · 안녕하세요 · 日本語 · Привет 을 Windows-1252 로 읽은 것과 EUC-KR 로 쓴 한글을 Windows-1252 로 읽은 것 — 모양마다 알아보는 표시와 해 보기 버튼"></p>

모든 문자 집합은 브라우저 자체의 디코더(`TextDecoder`)로 읽고, 글자를 바이트로 되돌리는 표도 처음 필요할 때 그 디코더로
만듭니다. 그래서 되돌리는 기준이 그 브라우저가 읽는 방식 그대로이고, 이를 위해 내려받을 것도 없습니다. 어느 브라우저도
읽지 않는 IBM437 은 Unicode 의 표(`CP437.TXT`)에서 가져옵니다. 한국어 · 일본어 · 중국어의 점수는 한글 음절과 한자마다
글에 얼마나 자주 나오는지를 따르는데, 이것은 Universal Dependencies 의 트리뱅크에서 셌습니다. 찾기와 파일 읽기는 Web
Worker 에서 돌기 때문에, 긴 글이나 큰 파일을 읽는 동안에도 페이지가 멈추지 않습니다.

도구는 22개 언어로 쓸 수 있습니다 — 영어, 한국어, 일본어, 중국어(간체 · 번체), 독일어, 스페인어(스페인 · 중남미),
프랑스어, 이탈리아어, 포르투갈어(포르투갈 · 브라질), 네덜란드어, 스웨덴어, 폴란드어, 러시아어, 터키어, 아랍어, 힌디어,
태국어, 인도네시아어, 베트남어. 놓인 페이지의 언어를 따르고, 그 밖의 언어에서는 영어로 나옵니다. 색은 기기의 라이트 ·
다크 설정을 따르고, 페이지가 넘겨주면 페이지의 것을 따릅니다.

이 저장소의 소스는 MIT 라이선스입니다. 다만 `src/domain/hangul.ts` · `src/domain/han.ts` 의 한글 음절과 한자의 순서는
트리뱅크에서 센 것이라 트리뱅크와 같은 CC BY-SA 4.0 입니다
([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)). 맨 위의 아이콘은 보여 주려고 둔 것으로
MIT 가 아니라 CC BY-SA 4.0 이고([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), 이 저장소의 빌드에는
들어가지 않습니다.

## 써 보기

깨진 글자 되돌리기는 [hobbyworker.me](https://hobbyworker.me/ko/services/mojibake-fixer/) 에서 22개 언어로 쓸 수
있습니다.

## 요구 사항

- 최신 브라우저 — Chrome · Edge 111 이상, Safari 16.4 이상, Firefox 114 이상
- 아무 곳에도 접속하지 않습니다. 도구는 자기 파일을 불러오는 것 말고는 요청을 보내지 않습니다. 그 파일은 모듈과 그
  조각들, 워커이고, 모두 모듈이 있는 폴더에서 불러옵니다. Content Security Policy 는 그 파일들(`script-src 'self'`,
  그리고 정책이 `worker-src` 를 정해 두었다면 `worker-src 'self'`)과 요소가 자기 섀도 루트에 넣는
  스타일(`style-src 'unsafe-inline'`)을 허용해야 합니다.
- 복사에는 브라우저의 클립보드를 쓰는데, 페이지가 클립보드를 쓸 수 있는 것은 HTTPS(또는 `localhost`)에서뿐입니다. 그
  밖의 곳에서는 복사 버튼이 복사하지 못했다고 알리고, 글을 선택해 직접 복사할 수 있습니다.

## 빌드

```sh
npm install
npm run dev     # 데모 페이지(포트 5196) — 언어 · 테마 · 너비 전환
npm test        # 단위 테스트 (Vitest)
npm run build   # dist/mojibake-fixer.js, 그 조각들, 워커, THIRD_PARTY_LICENSES.txt
```

Node.js 24 에서 빌드와 테스트를 확인했습니다.

`dist/mojibake-fixer.js` 는 Svelte 를 담은 ES 모듈이고, 불러오면 `<mojibake-fixer>` 를 등록합니다. 그 옆에 필요할 때
불러오는 파일들이 있습니다 — 워커(`mojibake-fixer-worker-….js`), 영어 설명(`mojibake-fixer-en-….js`), 그리고 영어가 아닌
언어마다 문구와 설명(`mojibake-fixer-ko-….js` 라는 이름의 파일 둘). 모두 한 폴더에 두고, 배포할 때는
`THIRD_PARTY_LICENSES.txt` 를 함께 둡니다.

테스트는 Node 에서 도는데, Node 의 `TextDecoder` 는 EUC-KR · Big5 · EUC-JP · Shift_JIS 를 브라우저와 다르게
읽습니다(Chrome 에 있는 글자 수천 개가 없습니다). 그래서 테스트는 Chrome 이 모든 바이트와 바이트 쌍을 읽은 결과로 만든
디코더로 읽습니다. 그 결과는 한 번 재어 `tests/fixtures/chrome.json.gz` 에 담아 두었습니다.

## 쓰는 법

1. 첫째 탭 **고치기** — 깨진 글을 입력란에 붙여 넣습니다. 입력란 위의 한 줄이 파일도 받는다고 알려 줍니다. 입력란이 비어
   있을 때는 그 아래에 원래 언어로 된 보기가 몇 개 있어, 하나를 누르면 해 볼 수 있습니다.
2. 입력을 멈추면 곧바로 후보가 나은 것부터 나옵니다. 다섯 개가 보이고, **N개 더 보기** 가 나머지를 보입니다. 후보마다
   글이 어떻게 깨졌는지 — 깨진 번마다 한 문장씩 — 알리고, 되돌리는 길에 한 일을 표시로 붙입니다: **2번 깨짐**,
   **N자 잃음**, **보이지 않는 글자 N개 채움**, **빠진 이스케이프 문자 채움**, **자모 합침**.
   **같은 글이 나오는 다른 조합 N개** 는 같은 글이 나오는 다른 문자 집합 조합을 늘어놓습니다.
3. 바르게 읽히는 후보의 복사 버튼을 누릅니다. 글이 길면 앞의 20,000자만 보이고, 복사하면 모두 담깁니다.
4. 입력란 위의 **원래 언어** 에서 글이 어느 언어였는지 고릅니다. 처음에는 페이지의 언어가 골라져 있습니다. 글이 다른
   언어라면 그 언어나 **모든 언어** 를 고르세요 — 특히 짧은 글은 여러 언어의 낱말로 읽힐 수 있습니다.
5. 후보 아래에 접혀 있는 **직접 고르기** — **쓴 문자 집합** 과 **읽은 문자 집합** 을 고르면 글을 그대로 되읽습니다. 둘이
   같을 때나, 읽은 문자 집합에 없는 글자가 글에 있을 때는 그렇다고 알립니다.
6. 원래 언어 옆의 **파일 열기…** 가 파일을 입력란에 엽니다. 도구에 놓거나 입력란에 붙여 넣은 파일도 열립니다. 입력란은
   그 파일의 카드가 되고 — 카드의 **지우기** 를 누르면 빈 입력란으로 돌아갑니다 — 그 아래 줄이 찾은 것을 알려 줍니다 —
   어느 문자 집합으로 썼는지, 바이트 순서 표시(BOM)가 있는지, 영문자 · 숫자 · 기호뿐인지, 빈 파일인지, 글 파일이 아닌지.
   **읽어 본 결과** 는 파일 앞부분을 다섯 문자 집합으로 보이고, **다른 문자 집합 N개** 는 나머지 문자 집합으로 보입니다.
   바르게 읽히는 것을 고르세요. 미리 보기는 그 문자 집합으로 파일 전체를 보이고, 읽지 못한 글자가 몇 개인지 알립니다.
7. **BOM** 을 **CSV · TSV만**, **넣기**, **빼기** 가운데에서 고르고 **UTF-8로 내려받기** 를 누릅니다.
8. 둘째 탭 **설명** 은 설명 목록과 거기서 고른 것을 보여 줍니다. 깨진 모양의 **해 보기** 는 그 모양을 고치기 탭의
   입력란에 넣고, 그 보기의 언어로 찾습니다.

## 페이지에 넣기

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

요소에는 자기만의 속성이 없습니다.

- 언어는 요소의 `lang`, 없으면 가장 가까운 조상의 `lang` — 보통 `<html lang>` — 이고, 그것이 바뀌면 따라 바뀝니다. 어느
  요소도 언어를 밝히지 않았을 때만 브라우저의 언어를 씁니다. 언어는 `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`(스페인)
  `es-419`(중남미) `fr` `pt`(포르투갈) `pt-br`(브라질) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi` 이고,
  `zh-TW` · `pt-BR` 같은 태그는 알맞은 것으로 맞춥니다. 아랍어에서는 도구가 오른쪽에서 왼쪽으로 놓이고, 문자 집합 이름 ·
  숫자 · 코드는 왼쪽에서 오른쪽 그대로입니다. 붙여 넣은 글은 제 방향을 지킵니다.
- 라이트 · 다크는 CSS `color-scheme` 에서 오고, 기본은 기기의 설정입니다. 페이지의 다크 모드를 따르게 하려면 요소에
  `color-scheme` 을 줍니다 — `mojibake-fixer { color-scheme: inherit; }` 는 페이지의 것을 받고, 페이지가 어두운 동안에는
  `mojibake-fixer { color-scheme: dark; }` 도 됩니다. `light-dark()` 가 없는 브라우저(Chrome · Edge 123 미만, Firefox
  120 미만, Safari 17.5 미만)는 밝은 색으로 나옵니다.
- 요소는 담긴 곳이 주는 너비를 채우고, 좁으면 배치를 바꿉니다.
- `localStorage` 에는 `mojibake-fixer:preferences` 하나만 남습니다 — 원래 언어, BOM, 마지막에 쓴 탭. 붙여 넣은 글, 연
  파일과 그 이름, 되돌린 결과는 남기지 않습니다. 브라우저의 다른 탭에서 원래 언어나 BOM 을 고르면 이쪽도 따라 바뀝니다.
- 어느 탭이 열렸는지는 페이지 주소에 있어 — `?tab=fix`, `?tab=explain` — 탭마다 링크할 수 있습니다. `tab` 이 없으면
  마지막에 쓴 탭이 열립니다. 요소는 이 파라미터를 `history.replaceState` 로 쓰고, 다른 파라미터는 그대로 둡니다. 붙여
  넣은 것은 주소에 싣지 않습니다.
- 사용자가 한 일은 버블링하는 composed 이벤트 `mojibake-fixer` 로 나갑니다. `detail` 에는 종류 · 문자 집합 · 숫자만
  있고, 붙여 넣은 글, 되돌린 결과, 파일의 이름이나 내용은 들어가지 않습니다.

  | `detail.type` | 보내는 때                                                                                       | 다른 필드                                                                                                                                                                                                                                |
  | ------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `fix`         | 글을 찾아본 뒤 그 글이 1.5초 동안 그대로일 때. 같은 언어의 같은 글은 잇달아 두 번 세지 않습니다 | `verdict` (`intact` `sure` `unsure` `lost`), `count` — 후보의 수, `written` 과 `read` — 첫째 후보가 처음에 어떻게 깨졌는지(`utf-8` · `windows-1252` 같은 문자 집합 id, 또는 `none`), `layers` — 깨진 횟수, `language` (언어, 또는 `any`) |
  | `copy`        | 후보나, 직접 고른 문자 집합으로 나온 글을 복사했을 때                                           | `source` (`candidate` `manual`), `rank` — 첫째 후보는 `1`, 직접 고른 문자 집합은 `0`                                                                                                                                                     |
  | `manual`      | 문자 집합을 직접 골랐을 때                                                                      | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                      |
  | `file`        | 파일을 열었을 때                                                                                | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` — 첫째로 읽은 문자 집합, 또는 `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                          |
  | `charset`     | 파일에 처음 찾은 것과 다른 문자 집합을 골랐을 때                                                | `charset`                                                                                                                                                                                                                                |
  | `download`    | 파일을 UTF-8 로 저장했을 때                                                                     | `charset` — 읽은 문자 집합, `bom` (`true` `false`)                                                                                                                                                                                       |
  | `setting`     | 원래 언어나 BOM 을 바꾸었을 때                                                                  | `setting` (`language` `bom`), `value` — 언어, `any`, `page`, 또는 `auto` `on` `off`                                                                                                                                                      |
  | `tab`         | 탭을 골랐을 때                                                                                  | `tab` (`fix` `explain`)                                                                                                                                                                                                                  |
  | `explain`     | 설명의 항목을 열었을 때                                                                         | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                          |
  | `example`     | 고치기 탭에서 보기를 해 보았을 때                                                               | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                               |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` 와 `FixerEvent` · `Locale` 타입을 내보냅니다.

자기 빌드를 만들면 도구에 두 부분을 더할 수 있습니다. `buttonRowItem()` 은 탭 줄의 끝에 그릴 Svelte 컴포넌트(이를테면
`icon-button` 클래스를 단 둥근 버튼)를, `footer()` 는 맨 아래에 그릴 컴포넌트를 돌려줍니다. 둘 다 지금 보이는
언어(`{ language }`, `PartProps` 타입)를 받고, 도구의 섀도 루트 안에서 도구의 색(`--mf-*` 사용자 지정 속성)으로
그려집니다.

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

`src/app/index.ts` 는 아무것도 등록하지 않으므로, 하위 클래스가 `mojibake-fixer` 라는 이름을 가질 수 있습니다. 소스는
`vite.config.ts` 에 둔 경로 별칭(`$domain`, `$data`, `$presentation`, `$ui`)으로 쓰여 있고, 워커를
`new Worker(new URL(…, import.meta.url))` 로 불러옵니다. 이를 컴파일하는 빌드에는 같은 별칭이 있어야 하고, 워커도
번들해야 합니다(Vite 는 그렇게 합니다).

## 구조

```
src/
├── domain/         문자 집합 · 글을 바이트로 되돌려 다시 읽기 · 깨진 겹 · 채워 넣는 것 · 점수 · 잃은 것 · 파일의 문자 집합 찾기 · 설정 (입출력 없음)
├── data/           브라우저의 디코더 · IBM437 · 워커와 그 안에서 도는 것 · localStorage · 클립보드 · 파일과 내려받기 · 페이지의 주소와 언어
├── presentation/   화면이 그리는 것 — 고치기 · 파일 · 탭 · 설명과 그 보기 · 이벤트 · 언어
├── ui/             화면 (Svelte) · 22개 언어의 문구 (words/) · 22개 언어의 설명 (explain/)
└── app/            <mojibake-fixer> 요소 — index.ts 는 공개 API 이고 아무것도 등록하지 않음, main.ts 는 번들의 진입점
tests/              Vitest — 실험의 깨진 글과 다른 표본 · 여러 번 깨진 글 · 채워 넣는 것과 잃는 것 · 파일 · 설정과 주소 · 문구와 설명. fixtures/ 에는 Chrome 이 읽은 것이 있음
scripts/            모든 import 가 안쪽을 향하는지 검사 — ui → presentation → domain ← data
licenses/           IBM437 표에 붙는 Unicode 의 라이선스, 한글 음절과 한자 순서의 출처, CC BY-SA 4.0
docs/               이 README 들
index.html          데모 페이지
```

Svelte 는 `ui` 와 `app` 만 import 합니다. `npm run check` 가 이를 지킵니다. 모든 언어의 문구는 영어와 키 · 자리표시자가
같고, 타입 검사와 테스트가 이것도 지킵니다.

## 한계

- 잃은 것은 돌아오지 않습니다. � 와 `???` 는 글이 여기 오기 전에 원래 글자가 버려진 자리에 있습니다. 원래 파일이 남아
  있다면 대신 그 파일을 열어 보세요.
- 후보의 순위는 점수로 매긴 것이지 확실히 아는 것이 아닙니다. 짧은 글 — 한두 낱말 — 은 여러 언어의 낱말로 읽힐 수 있어,
  원래 언어를 맞게 골라야만 맞는 후보가 맨 위에 올 수도 있습니다.
- 세 번 깨진 글까지 되돌립니다.
- 문자 집합만 되돌립니다. 다른 방식으로 이스케이프한 글 — HTML 엔터티, 퍼센트 인코딩, Base64, `\u` 이스케이프 — 은 풀지
  않습니다.
- UTF-32 · UTF-7 · EBCDIC 은 브라우저가 읽지 않으므로 읽지 않습니다. ISO-8859-1 은 Windows-1252 로, gb18030 은 GBK 로
  읽습니다 — 브라우저와 같습니다.
- 파일은 UTF-8 로만 저장합니다. 옛 문자 집합으로 저장하는 기능은 없습니다. 10 MB 보다 큰 파일은 열지 않고, 미리 보기는
  앞의 20,000자를 보입니다(내려받은 파일에는 모두 담깁니다).
- zip 파일 속 파일 이름은 글로 붙여 넣으면 되돌립니다. zip 파일 자체는 열지 않습니다.

## 라이선스

MIT — [LICENSE](../LICENSE) 를 보세요. `src/domain/hangul.ts` · `src/domain/han.ts` 의 한글 음절과 한자의 순서는
CC BY-SA 4.0 — [licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt) 를 보세요. Svelte · Unicode
IBM437 표 · 이 순서들의 라이선스는 빌드가 만드는 `THIRD_PARTY_LICENSES.txt` 에 있습니다. 맨 위의 아이콘은 CC BY-SA 4.0 —
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt) 를 보세요.
