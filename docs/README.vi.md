<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Biểu tượng ứng dụng"></p>

<h1 align="center">Công cụ sửa lỗi ký tự cho web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/vi/services/mojibake-fixer/">Trang web</a> · <a href="https://hobbyworker.me/vi/projects/mojibake-fixer/">Blog</a> · <a href="mailto:support@hobbyworker.me">Liên hệ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <b>Tiếng Việt</b> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Một web component đưa văn bản bị lỗi ký tự — mojibake (文字化け), như `cafÃ©`, `ì•ˆë…•` hay `ÇÑ±Û` — trở lại đúng như
khi được viết: “café”, “안녕” và “한글”. Dán văn bản vào, công cụ sẽ tìm ra bảng mã đã dùng để viết văn bản và bảng mã
mà nó bị đọc nhầm theo, gỡ được văn bản bị lỗi hai hoặc ba lần, và cho biết khi có ký tự đã mất hẳn. Một tệp lưu bằng
bảng mã cũ có thể được mở, đọc theo đúng bảng mã rồi lưu thành UTF-8. Mọi thứ diễn ra trong trình duyệt: văn bản đã dán,
các tệp đã mở và những gì được khôi phục không bao giờ được gửi đi đâu.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Công cụ sửa lỗi ký tự ở thẻ “Sửa lỗi ký tự” với “Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.” đã được dán vào: kết quả đầu tiên, được gắn nhãn Khả năng cao nhất và Lỗi 2 lần, là “Le café est déjà fermé à midi.”, kèm nguyên nhân — được viết bằng UTF-8, bị đọc theo Windows-1252, sau đó lại được lưu bằng UTF-8 và bị đọc theo Windows-1252 — và một nút sao chép, nằm trên kết quả thứ hai">
  </picture>
</p>

| Trông như thế này | Vốn là     | Chuyện gì đã xảy ra                                             |
| ----------------- | ---------- | --------------------------------------------------------------- |
| `cafÃ©`           | café       | UTF-8 bị đọc theo Windows-1252                                  |
| `ì•ˆë…•`          | 안녕       | Tiếng Hàn trong UTF-8 bị đọc theo Windows-1252                  |
| `æ—¥æœ¬èªž`       | 日本語     | Tiếng Nhật trong UTF-8 bị đọc theo Windows-1252                 |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет     | Tiếng Nga trong UTF-8 bị đọc theo Windows-1252                  |
| `ÇÑ±Û`            | 한글       | Tiếng Hàn trong EUC-KR bị đọc theo Windows-1252                 |
| `Ïðèâåò`          | Привет     | Tiếng Nga trong Windows-1251 bị đọc theo Windows-1252           |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは | Tiếng Nhật trong UTF-8 bị đọc theo Shift_JIS                    |
| `浣犲ソ`          | 你好       | Tiếng Trung trong UTF-8 bị đọc theo GBK                         |
| `cafÃƒÂ©`         | café       | UTF-8 bị đọc theo Windows-1252, hai lần                         |
| `�ѱ�`             | 한글       | Tiếng Hàn trong EUC-KR bị đọc theo UTF-8 — đã mất               |
| `占쏙옙`          | —          | hai ký tự � được lưu bằng UTF-8 rồi bị đọc theo EUC-KR — đã mất |

- **Sửa lỗi ký tự** — dán văn bản bị lỗi vào, việc tìm kiếm bắt đầu ngay khi bạn ngừng gõ. Văn bản được chuyển trở lại
  thành byte theo từng bảng mã trong 36 bảng mã mà nó có thể đã bị đọc theo, rồi các byte đó được đọc theo từng bảng mã
  trong 37 bảng mã mà nó có thể đã được viết bằng: mọi bảng mã mà trình duyệt đọc được, cùng IBM437, bảng mã từng dùng
  để viết tên tệp trong zip. Mỗi kết quả đọc được chấm điểm theo mức giống văn bản viết bằng ngôn ngữ đã chọn, và các
  kết quả được liệt kê từ tốt nhất trở xuống; kết quả đầu tiên chỉ được gắn **Khả năng cao nhất** khi nó vượt hẳn các
  kết quả khác. Mỗi kết quả cho biết văn bản đã hỏng ra sao (“Được viết bằng UTF-8 nhưng bị đọc theo Windows-1252.”), có
  bao nhiêu cặp bảng mã khác cho ra cùng văn bản đó, và có một nút sao chép. Điểm không được hiển thị.
- **Lỗi nhiều lần** — văn bản bị lỗi rồi được lưu lại và bị lỗi thêm lần nữa sẽ được gỡ từng lớp một, tối đa ba lớp, và
  mỗi lớp có một câu riêng (“Sau đó lại được lưu bằng UTF-8 và bị đọc theo Windows-1252.”).
- **Bù lại** — các ký tự ẩn bị rơi mất khi sao chép văn bản lỗi (những byte mà Windows-1252 không hiển thị gì, dấu cách
  không ngắt dòng đã biến thành dấu cách thường) và các ký tự escape bị thiếu của ISO-2022-JP. Với những bảng mã có
  nhiều chuỗi byte cùng đọc thành một ký tự (Shift_JIS, Big5, EUC-JP, GBK), mọi chuỗi đều được thử.
- **Những gì không thể khôi phục** — � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申` và `???` đều được nhận ra, và công cụ
  cho biết vì sao ký tự vốn ở đó đã mất. Khi chỉ một phần văn bản bị mất, phần còn lại xung quanh vẫn được khôi phục, và
  số ký tự đã mất được đếm.
- **Văn bản không bị lỗi** — khi không kết quả nào đọc tốt hơn chính văn bản đó, công cụ báo “Văn bản này có vẻ không bị
  lỗi ký tự.” và giữ các kết quả lại sau nút **Vẫn hiện kết quả**.
- **Ngôn ngữ gốc** — ngôn ngữ của văn bản trước khi bị lỗi: mặc định là ngôn ngữ của trang, một trong 20 ngôn ngữ —
  tiếng Hàn, tiếng Nhật, tiếng Trung (Giản thể và Phồn thể), tiếng Anh, tiếng Tây Ban Nha, tiếng Pháp, tiếng Bồ Đào Nha,
  tiếng Đức, tiếng Ý, tiếng Hà Lan, tiếng Thụy Điển, tiếng Indonesia, tiếng Ba Lan, tiếng Thổ Nhĩ Kỳ, tiếng Việt, tiếng
  Nga, tiếng Thái, tiếng Ả Rập và tiếng Hindi — hoặc mọi ngôn ngữ. Ngôn ngữ cho biết một văn bản lành lặn dùng những chữ
  nào và nhiều khả năng đã được lưu trong những bảng mã cũ nào.
- **Tự chọn bảng mã** — khi bạn biết văn bản được viết bằng bảng mã nào và bị đọc theo bảng mã nào, hãy đọc lại nó theo
  đúng cách đó.
- **Chữ bị tách rời** — tên tệp tạo trên Mac mà ở nơi khác hiện thành `ㅎㅏㄴㄱㅡㄹ` (dạng tách rời, NFD) sẽ được ghép
  lại.
- **Tệp** — mở một tệp văn bản ngay trong ô dán văn bản, hoặc thả nó vào công cụ, tối đa 10 MB: TXT, CSV, SRT, SMI, HTML
  và nhiều loại khác. Ô chuyển thành khung thông tin của tệp, và công cụ cho biết tệp được viết bằng bảng mã nào — dựa
  vào dấu thứ tự byte (BOM) của tệp, hoặc bằng cách đọc thử theo mọi bảng mã —, hiển thị phần đầu tệp được đọc ra sao
  theo từng bảng mã có thể chọn, xem trước toàn bộ tệp theo bảng mã đã chọn, và lưu thành UTF-8 (`name-utf8.csv`), kèm
  dấu thứ tự byte cho tệp CSV và TSV — Excel mở đúng tệp CSV UTF-8 khi đầu tệp có dấu này —, hoặc luôn kèm, hoặc không
  bao giờ kèm. Ký tự xuống dòng được giữ nguyên.
- **Giải thích** — thẻ thứ hai giải thích vì sao văn bản bị lỗi, cách tìm nguyên nhân qua hình dạng của văn bản lỗi
  (mười dạng, mỗi dạng do chính trình duyệt làm lỗi khi công cụ mở ra, kèm nút **Thử** để khôi phục từng dạng), văn bản
  nào không thể khôi phục, cách giữ cho văn bản không bị lỗi, và công cụ này làm gì.

<p align="center"><img src="../.github/file.png" width="720" alt="Thẻ “Sửa lỗi ký tự” với fruits.csv, 80 byte, được mở thay cho văn bản: “Tệp được viết bằng Shift_JIS.”, tiếp đến Kết quả đọc — Shift_JIS được chọn và đọc ra một danh sách trái cây bằng tiếng Nhật, rồi EUC-JP với 24 ký tự không đọc được, Big5 với 13, GBK và UTF-8 với 23 — và một nút Thêm 29 bảng mã, bản xem trước toàn bộ tệp theo Shift_JIS, thiết lập BOM “Chỉ CSV và TSV” và Tải xuống dạng UTF-8, lưu thành fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Thẻ “Giải thích” đang mở ở Tìm nguyên nhân qua hình dạng lỗi: danh sách chủ đề ở bên trái, và bên phải là các dạng lỗi — café thành cafÃ©, 안녕하세요, 日本語 và Привет trong UTF-8 bị đọc theo Windows-1252, và 한글 trong EUC-KR bị đọc theo Windows-1252 — mỗi dạng kèm dấu hiệu nhận biết và một nút Thử"></p>

Mọi bảng mã đều được đọc bằng chính bộ giải mã của trình duyệt (`TextDecoder`), và bảng chuyển ký tự trở lại thành byte
được tạo từ các bộ giải mã đó vào lần đầu cần đến — nhờ vậy, những gì được khôi phục đúng với cách chính trình duyệt đó
đọc, và không cần tải thêm gì cho việc này. IBM437, bảng mã không trình duyệt nào đọc, được lấy từ bảng của Unicode
(`CP437.TXT`). Tiếng Hàn, tiếng Nhật và tiếng Trung được chấm điểm theo mức độ thường gặp của từng âm tiết Hangul và
từng chữ Hán trong văn viết, đếm trên các treebank của Universal Dependencies. Việc tìm kiếm và đọc tệp chạy trong một
Web Worker, nên trang không bị đứng trong lúc đọc một văn bản dài hay một tệp lớn.

Công cụ hỗ trợ 22 ngôn ngữ — tiếng Anh, tiếng Hàn, tiếng Nhật, tiếng Trung (Giản thể và Phồn thể), tiếng Đức, tiếng Tây
Ban Nha (Tây Ban Nha và Mỹ Latinh), tiếng Pháp, tiếng Ý, tiếng Bồ Đào Nha (Bồ Đào Nha và Brazil), tiếng Hà Lan, tiếng
Thụy Điển, tiếng Ba Lan, tiếng Nga, tiếng Thổ Nhĩ Kỳ, tiếng Ả Rập, tiếng Hindi, tiếng Thái, tiếng Indonesia và tiếng
Việt — và hiển thị theo ngôn ngữ của trang chứa nó. Với các ngôn ngữ khác, công cụ hiển thị bằng tiếng Anh. Màu sắc theo
thiết lập sáng hoặc tối của thiết bị, hoặc theo thiết lập của chính trang khi trang truyền thiết lập đó cho công cụ.

Mã nguồn trong kho này được cấp phép MIT, trừ thứ tự các âm tiết Hangul và chữ Hán trong `src/domain/hangul.ts` và
`src/domain/han.ts`: các thứ tự này được đếm từ các treebank đó và, giống như chúng, được cấp phép CC BY-SA 4.0
([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)). Biểu tượng ở đầu trang chỉ để minh
họa: biểu tượng này không thuộc phạm vi giấy phép MIT mà được cấp phép CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), và không có trong các bản build từ kho này.

## Dùng thử

Công cụ sửa lỗi ký tự chạy trên [hobbyworker.me](https://hobbyworker.me/vi/services/mojibake-fixer/), với đủ 22 ngôn
ngữ.

## Yêu cầu

- Trình duyệt phiên bản mới: Chrome hoặc Edge 111 trở lên, Safari 16.4 trở lên, Firefox 114 trở lên.
- Không kết nối tới đâu cả: công cụ không gửi yêu cầu nào ngoài việc tải các tệp của chính nó — module, các chunk của nó
  và worker của nó, tất cả đều từ thư mục chứa module. Content Security Policy phải cho phép các tệp đó
  (`script-src 'self'`, và `worker-src 'self'` nếu chính sách có đặt `worker-src`) cùng các style mà phần tử đặt vào
  shadow root của chính nó (`style-src 'unsafe-inline'`).
- Việc sao chép dùng clipboard của trình duyệt, thứ mà trang chỉ có được qua HTTPS (hoặc trên `localhost`). Ở nơi khác,
  nút sao chép sẽ báo không sao chép được, và có thể tự chọn văn bản rồi sao chép thủ công.

## Build

```sh
npm install
npm run dev     # trang demo ở cổng 5196, có nút chuyển ngôn ngữ, chủ đề và chiều rộng
npm test        # kiểm thử đơn vị (Vitest)
npm run build   # dist/mojibake-fixer.js, các chunk của nó, worker của nó và THIRD_PARTY_LICENSES.txt
```

Việc build và kiểm thử đã được kiểm tra với Node.js 24.

`dist/mojibake-fixer.js` là một ES module có kèm Svelte và đăng ký `<mojibake-fixer>` khi được tải. Bên cạnh nó là các
tệp được tải khi cần: worker của nó (`mojibake-fixer-worker-….js`), phần giải thích bằng tiếng Anh
(`mojibake-fixer-en-….js`), và với mỗi ngôn ngữ khác là chuỗi giao diện cùng phần giải thích của ngôn ngữ đó (hai tệp có
tên `mojibake-fixer-ko-….js`). Hãy để tất cả trong cùng một thư mục, và phát hành `THIRD_PARTY_LICENSES.txt` cùng với
chúng.

Các bài kiểm thử chạy trong Node, mà `TextDecoder` của Node đọc EUC-KR, Big5, EUC-JP và Shift_JIS khác với trình duyệt
(nó thiếu hàng nghìn ký tự mà Chrome có). Vì vậy, các bài kiểm thử đọc bằng một bộ giải mã được tạo từ những gì Chrome
đã đọc ra cho mọi byte và mọi cặp byte, được đo một lần và lưu vào `tests/fixtures/chrome.json.gz`.

## Cách dùng

1. **Sửa lỗi ký tự**, thẻ đầu tiên: dán văn bản bị lỗi vào ô — dòng phía trên ô cho biết ô cũng nhận cả tệp. Bên dưới ô
   trống có sẵn vài ví dụ bằng ngôn ngữ gốc; bấm vào một ví dụ để thử.
2. Các kết quả hiện ra ngay khi bạn ngừng gõ, tốt nhất ở trên cùng. Năm kết quả được hiển thị; **Hiện thêm N** hiển thị
   phần còn lại. Mỗi kết quả cho biết văn bản đã hỏng ra sao — mỗi lần bị lỗi một câu — kèm các nhãn cho những gì đã
   được làm trong quá trình đó: **Lỗi 2 lần**, **Mất N ký tự**, **Đã bù N ký tự ẩn**, **Đã bù ký tự escape bị thiếu**,
   **Đã ghép chữ**. **Thêm N cách khác cho ra cùng văn bản** liệt kê các cặp bảng mã khác cho ra văn bản đó.
3. Bấm nút sao chép của kết quả đọc đúng. Nếu văn bản dài, chỉ 20.000 ký tự đầu tiên được hiển thị, còn khi sao chép sẽ
   lấy toàn bộ.
4. **Ngôn ngữ gốc** phía trên ô cho biết văn bản thuộc ngôn ngữ nào. Ban đầu ngôn ngữ của trang được chọn; hãy chọn ngôn
   ngữ khác, hoặc **Mọi ngôn ngữ**, khi văn bản thuộc một ngôn ngữ khác — nhất là văn bản ngắn, vốn có thể đọc thành một
   từ của nhiều ngôn ngữ.
5. **Tự chọn bảng mã**, được thu gọn bên dưới các kết quả: chọn **Bảng mã khi viết** và **Bảng mã khi đọc**, văn bản sẽ
   được đọc lại theo cách đó. Công cụ sẽ báo khi hai bảng mã giống nhau, hoặc khi văn bản có những ký tự mà bảng mã khi
   đọc không có.
6. **Mở tệp…** bên cạnh ngôn ngữ gốc sẽ mở một tệp trong ô; tệp được thả vào công cụ hoặc dán vào ô cũng được mở. Ô
   chuyển thành khung thông tin của tệp (bấm **Xóa** trên khung để trở lại ô trống), và dòng bên dưới cho biết điều tìm
   được — được viết bằng một bảng mã nào đó, được đánh dấu bằng dấu thứ tự byte, chỉ có chữ cái tiếng Anh, chữ số và ký
   hiệu, trống, hoặc không phải tệp văn bản. **Kết quả đọc** hiển thị phần đầu tệp theo năm bảng mã, và
   **Thêm N bảng mã** theo các bảng mã còn lại; hãy chọn bảng mã đọc đúng. Phần xem trước hiển thị toàn bộ tệp theo bảng
   mã đó, kèm số ký tự không đọc được.
7. Chọn **BOM** — **Chỉ CSV và TSV**, **Thêm** hoặc **Không thêm** — rồi bấm **Tải xuống dạng UTF-8**.
8. **Giải thích**, thẻ thứ hai, liệt kê các chủ đề và hiển thị chủ đề được chọn. Nút **Thử** ở một dạng lỗi sẽ đưa dạng
   đó vào ô của thẻ “Sửa lỗi ký tự” và tìm theo ngôn ngữ của ví dụ.

## Dùng trong trang web

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

Phần tử không có thuộc tính riêng nào.

- Ngôn ngữ là `lang` của phần tử hoặc của phần tử tổ tiên gần nhất — thường là `<html lang>` — và thay đổi theo nó. Chỉ
  khi không phần tử nào khai báo ngôn ngữ thì ngôn ngữ của trình duyệt mới được dùng. Các ngôn ngữ là `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (Tây Ban Nha) `es-419` (Mỹ Latinh) `fr` `pt` (Bồ Đào Nha) `pt-br` (Brazil) `vi` `de`
  `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; các thẻ ngôn ngữ như `zh-TW` hay `pt-BR` được ánh xạ sang ngôn ngữ tương
  ứng. Với tiếng Ả Rập, công cụ được bố trí từ phải sang trái, còn tên bảng mã, chữ số và code vẫn giữ chiều từ trái
  sang phải; văn bản được dán vào giữ nguyên hướng của chính nó.
- Sáng hay tối là do `color-scheme` của CSS quyết định, mặc định theo thiết lập của thiết bị. Để theo chế độ tối của
  trang, hãy đặt `color-scheme` cho phần tử: `mojibake-fixer { color-scheme: inherit; }` lấy giá trị của trang, hoặc
  `mojibake-fixer { color-scheme: dark; }` trong lúc trang đang ở chế độ tối. Các trình duyệt không có `light-dark()`
  (Chrome và Edge trước 123, Firefox trước 120, Safari trước 17.5) hiển thị màu sáng.
- Phần tử lấp đầy chiều rộng mà phần tử chứa nó cấp cho và tự sắp xếp lại khi chiều rộng đó hẹp.
- `localStorage` lưu một mục duy nhất, `mojibake-fixer:preferences`: ngôn ngữ gốc, BOM và thẻ được dùng lần cuối. Văn
  bản đã dán, các tệp đã mở, tên của chúng và những gì được khôi phục không bao giờ được lưu. Ngôn ngữ gốc hay BOM được
  chọn ở một tab khác của trình duyệt cũng được áp dụng ở đây.
- Địa chỉ trang cho biết thẻ nào đang mở — `?tab=fix` hoặc `?tab=explain` — nhờ đó có thể liên kết tới từng thẻ. Khi
  không có `tab`, thẻ được dùng lần cuối sẽ mở. Phần tử ghi tham số này bằng `history.replaceState` và giữ nguyên mọi
  tham số khác. Nội dung được dán không bao giờ được đưa vào địa chỉ.
- Thao tác của người dùng được phát ra dưới dạng sự kiện `mojibake-fixer` có bubbling và composed. `detail` của nó chứa
  loại, bảng mã và con số, không bao giờ chứa văn bản đã dán, những gì được khôi phục, tên của một tệp hay nội dung của
  tệp:

  | `detail.type` | Được gửi                                                                                                                       | Các trường khác                                                                                                                                                                                                                                              |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `fix`         | khi một văn bản đã được tìm và giữ nguyên trong 1,5 giây; cùng một văn bản với cùng ngôn ngữ không được tính hai lần liên tiếp | `verdict` (`intact` `sure` `unsure` `lost`), `count` — số kết quả, `written` và `read` — kết quả đầu tiên bị lỗi lần đầu như thế nào (id bảng mã như `utf-8` và `windows-1252`, hoặc `none`), `layers` — số lần bị lỗi, `language` (một ngôn ngữ hoặc `any`) |
  | `copy`        | khi một kết quả, hoặc kết quả từ bảng mã tự chọn, được sao chép                                                                | `source` (`candidate` `manual`), `rank` — `1` cho kết quả đầu tiên, `0` cho bảng mã tự chọn                                                                                                                                                                  |
  | `manual`      | khi bảng mã được tự chọn                                                                                                       | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                          |
  | `file`        | khi một tệp được mở                                                                                                            | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` — kết quả đọc đầu tiên, hoặc `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                               |
  | `charset`     | khi chọn cho tệp một bảng mã khác với bảng mã tìm được ban đầu                                                                 | `charset`                                                                                                                                                                                                                                                    |
  | `download`    | khi tệp được lưu thành UTF-8                                                                                                   | `charset` — bảng mã đã dùng để đọc tệp, `bom` (`true` `false`)                                                                                                                                                                                               |
  | `setting`     | khi ngôn ngữ gốc hoặc BOM được thay đổi                                                                                        | `setting` (`language` `bom`), `value` — một ngôn ngữ, `any` hoặc `page`; hoặc `auto` `on` `off`                                                                                                                                                              |
  | `tab`         | khi một thẻ được chọn                                                                                                          | `tab` (`fix` `explain`)                                                                                                                                                                                                                                      |
  | `explain`     | khi một chủ đề của phần giải thích được mở                                                                                     | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                              |
  | `example`     | khi một ví dụ được thử ở thẻ “Sửa lỗi ký tự”                                                                                   | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                   |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` cùng các kiểu `FixerEvent` và `Locale` được export.

Một bản build riêng có thể thêm hai phần vào công cụ. `buttonRowItem()` trả về một component Svelte được vẽ ở cuối hàng
thẻ (chẳng hạn một nút tròn với class `icon-button`), còn `footer()` trả về một component được vẽ ở dưới cùng; mỗi
component nhận ngôn ngữ đang hiển thị (`{ language }`, kiểu `PartProps`) và nằm bên trong shadow root của công cụ, dùng
màu của công cụ (các custom property `--mf-*`):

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

`src/app/index.ts` không đăng ký gì, nên lớp con có thể lấy tên `mojibake-fixer`. Mã nguồn được viết với các alias đường
dẫn đặt trong `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`), và tải worker của nó bằng
`new Worker(new URL(…, import.meta.url))`; bản build biên dịch mã nguồn này cần các alias đó và phải bundle cả worker
(Vite làm việc này).

## Cấu trúc

```
src/
├── domain/         các bảng mã, chuyển văn bản trở lại thành byte rồi đọc lại, các lớp lỗi, những gì được bù lại, điểm, những gì đã mất, tìm bảng mã của tệp, thiết lập (không có nhập xuất)
├── data/           bộ giải mã của trình duyệt, IBM437, worker và những gì chạy trong nó, localStorage, clipboard, tệp và tải xuống, địa chỉ và ngôn ngữ của trang
├── presentation/   những gì giao diện vẽ: phần sửa lỗi, phần tệp, các thẻ, phần giải thích và các ví dụ của nó, các sự kiện, ngôn ngữ
├── ui/             giao diện (Svelte), chuỗi giao diện bằng 22 ngôn ngữ (words/), phần giải thích bằng 22 ngôn ngữ (explain/)
└── app/            phần tử <mojibake-fixer> — index.ts là API công khai và không đăng ký gì, main.ts là điểm vào của bundle
tests/              Vitest — các mẫu lỗi của thí nghiệm và các mẫu khác, văn bản bị lỗi nhiều lần, những gì được bù lại và những gì bị mất, tệp, thiết lập và địa chỉ, chuỗi giao diện và phần giải thích; fixtures/ chứa những gì Chrome đọc ra
scripts/            kiểm tra rằng mọi import đều hướng vào trong: ui → presentation → domain ← data
licenses/           giấy phép của Unicode cho bảng IBM437, nguồn gốc của thứ tự các âm tiết Hangul và chữ Hán, và CC BY-SA 4.0
docs/               các README này
index.html          trang demo
```

Chỉ `ui` và `app` import Svelte; `npm run check` đảm bảo điều đó. Chuỗi giao diện của mọi ngôn ngữ có cùng khóa và
placeholder với tiếng Anh; trình kiểm tra kiểu và các bài kiểm thử cũng đảm bảo điều này.

## Hạn chế

- Những gì đã mất thì không lấy lại được: � và `???` nằm ở chỗ các ký tự gốc đã bị bỏ đi, trước khi văn bản đến được
  đây. Nếu vẫn còn tệp gốc, hãy mở chính tệp đó.
- Các kết quả được xếp hạng theo điểm, chứ không phải biết chắc: một văn bản ngắn — một hai từ — có thể đọc thành một từ
  của nhiều ngôn ngữ, và kết quả đúng có thể chỉ đứng đầu khi đã chọn đúng ngôn ngữ gốc.
- Lỗi ký tự được gỡ tối đa ba lần.
- Chỉ lỗi bảng mã được gỡ. Văn bản được escape theo cách khác — thực thể HTML, mã hóa phần trăm, Base64, escape `\u` —
  không được giải mã.
- UTF-32, UTF-7 và EBCDIC không được đọc, vì trình duyệt không đọc chúng; ISO-8859-1 được đọc như Windows-1252 và
  gb18030 như GBK, giống như trình duyệt.
- Tệp chỉ được lưu thành UTF-8; không có tùy chọn lưu bằng bảng mã cũ. Tệp lớn hơn 10 MB không được mở, và phần xem
  trước hiển thị 20.000 ký tự đầu tiên (tệp tải xuống có đầy đủ).
- Tên tệp trong zip được sửa khi dán dưới dạng văn bản; bản thân tệp zip không được mở.

## Giấy phép

MIT — xem [LICENSE](../LICENSE). Thứ tự các âm tiết Hangul và chữ Hán trong `src/domain/hangul.ts` và
`src/domain/han.ts`: CC BY-SA 4.0 — xem [licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt).
Giấy phép của Svelte, của bảng IBM437 của Unicode và của các thứ tự này nằm trong `THIRD_PARTY_LICENSES.txt`, do quá
trình build ghi ra. Biểu tượng ở đầu trang: CC BY-SA 4.0 — xem
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
