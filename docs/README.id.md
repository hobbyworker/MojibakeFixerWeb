<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ikon aplikasi"></p>

<h1 align="center">Perbaiki Teks Rusak</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/id/services/mojibake-fixer/">Situs web</a> · <a href="https://hobbyworker.me/id/projects/mojibake-fixer/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontak</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <b>Bahasa Indonesia</b> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Komponen web yang mengembalikan teks rusak — mojibake, seperti `cafÃ©`, `ì•ˆë…•`, atau `ÇÑ±Û` — menjadi teks yang semula
ditulis: “café”, “안녕”, dan “한글”. Tempel teksnya, dan alat ini menemukan set karakter yang dipakai untuk menulis teks
itu serta set karakter yang keliru dipakai untuk membacanya, mengurai teks yang rusak dua atau tiga kali, dan memberi
tahu jika ada karakter yang hilang untuk selamanya. File yang disimpan dalam set karakter lama dapat dibuka, dibaca
dengan set karakter yang benar, lalu disimpan sebagai UTF-8. Semuanya berlangsung di browser: teks yang ditempel, file
yang dibuka, dan hasil pemulihannya tidak pernah dikirim ke mana pun.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Perbaiki Teks Rusak pada tab Perbaiki teks dengan “Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.” yang sudah ditempel: hasil pertama, bertanda Paling mungkin dan Rusak 2 kali, adalah “Le café est déjà fermé à midi.”, beserta penyebabnya — ditulis dalam UTF-8, dibaca sebagai Windows-1252, lalu disimpan sebagai UTF-8 dan dibaca lagi sebagai Windows-1252 — dan tombol salin, di atas hasil kedua">
  </picture>
</p>

| Tampilannya       | Semula     | Yang terjadi                                                    |
| ----------------- | ---------- | --------------------------------------------------------------- |
| `cafÃ©`           | café       | UTF-8 dibaca sebagai Windows-1252                               |
| `ì•ˆë…•`          | 안녕       | Bahasa Korea dalam UTF-8 dibaca sebagai Windows-1252            |
| `æ—¥æœ¬èªž`       | 日本語     | Bahasa Jepang dalam UTF-8 dibaca sebagai Windows-1252           |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет     | Bahasa Rusia dalam UTF-8 dibaca sebagai Windows-1252            |
| `ÇÑ±Û`            | 한글       | Bahasa Korea dalam EUC-KR dibaca sebagai Windows-1252           |
| `Ïðèâåò`          | Привет     | Bahasa Rusia dalam Windows-1251 dibaca sebagai Windows-1252     |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは | Bahasa Jepang dalam UTF-8 dibaca sebagai Shift_JIS              |
| `浣犲ソ`          | 你好       | Bahasa Tionghoa dalam UTF-8 dibaca sebagai GBK                  |
| `cafÃƒÂ©`         | café       | UTF-8 dibaca sebagai Windows-1252, dua kali                     |
| `�ѱ�`             | 한글       | Bahasa Korea dalam EUC-KR dibaca sebagai UTF-8 — hilang         |
| `占쏙옙`          | —          | dua � disimpan sebagai UTF-8 dan dibaca sebagai EUC-KR — hilang |

- **Perbaiki teks** — tempel teks rusak, dan pencarian dimulai begitu Anda berhenti mengetik. Teks diubah kembali
  menjadi byte dari masing-masing 36 set karakter yang mungkin dipakai untuk membacanya, lalu byte itu dibaca dengan
  masing-masing 37 set karakter yang mungkin dipakai untuk menulisnya: semua set karakter yang dibaca browser, ditambah
  IBM437, yang dulu dipakai untuk menulis nama file zip. Setiap hasil pembacaan diberi skor menurut seberapa mirip
  dengan tulisan dalam bahasa yang dipilih, dan hasilnya diurutkan mulai dari yang terbaik; hasil pertama disebut
  **Paling mungkin** hanya jika jelas lebih unggul. Setiap hasil menyebutkan bagaimana teks itu rusak (“Ditulis dalam
  UTF-8, dibaca sebagai Windows-1252.”) dan berapa banyak pasangan set karakter lain yang menghasilkan teks yang sama,
  serta memiliki tombol salin. Skor tidak ditampilkan.
- **Rusak lebih dari sekali** — teks rusak yang disimpan lalu rusak lagi diurai lapis demi lapis, hingga tiga lapis, dan
  setiap lapis mendapat kalimatnya sendiri (“Lalu disimpan sebagai UTF-8 dan dibaca lagi sebagai Windows-1252.”).
- **Dikembalikan** — karakter tak terlihat yang hilang saat teks rusak disalin (byte yang tidak ditampilkan sama sekali
  oleh Windows-1252, no-break space yang berubah menjadi spasi biasa) dan karakter escape yang hilang dari ISO-2022-JP.
  Pada set karakter yang memiliki lebih dari satu urutan byte yang terbaca sebagai karakter yang sama (Shift_JIS, Big5,
  EUC-JP, GBK), setiap urutan dicoba.
- **Yang tidak dapat kembali** — � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申`, dan `???` dikenali, dan alat ini
  menjelaskan mengapa karakter yang semula ada di sana sudah hilang. Jika hanya sebagian teks yang hilang, sisanya tetap
  dipulihkan di sekitarnya, dan karakter yang hilang dihitung.
- **Teks yang tidak rusak** — jika tidak ada hasil yang terbaca lebih baik daripada teks apa adanya, alat ini
  menampilkan “Teks ini tampaknya tidak rusak.” dan menyimpan hasilnya di balik **Tetap tampilkan hasil**.
- **Bahasa asli** — bahasa teks sebelum rusak: secara default bahasa halaman, salah satu dari 20 bahasa — Korea, Jepang,
  Tionghoa (Sederhana dan Tradisional), Inggris, Spanyol, Prancis, Portugis, Jerman, Italia, Belanda, Swedia, Indonesia,
  Polandia, Turki, Vietnam, Rusia, Thai, Arab, dan Hindi — atau bahasa apa pun. Dari bahasa ini, alat ini tahu huruf apa
  saja yang dipakai teks yang utuh dan set karakter lama apa yang kemungkinan dipakai untuk menyimpannya.
- **Pilih set karakter sendiri** — jika Anda tahu set karakter yang dipakai untuk menulis teks dan set karakter yang
  dipakai untuk membacanya, baca kembali teks itu dengan cara tersebut.
- **Huruf yang terurai** — nama file yang dibuat di Mac lalu tampil di tempat lain sebagai `ㅎㅏㄴㄱㅡㄹ` (terurai, NFD)
  disatukan kembali.
- **File** — buka file teks di kotak yang sama, atau lepaskan di atas alat ini, hingga 10 MB: TXT, CSV, SRT, SMI, HTML,
  dan lainnya. Kotak itu menjadi kartu file, dan alat ini menyebutkan set karakter yang dipakai untuk menulisnya — dari
  byte order mark-nya, atau dengan membacanya dalam setiap set karakter — menampilkan bagaimana awal file terbaca dalam
  setiap set karakter yang dapat dipilih, menampilkan pratinjau seluruh file dalam set karakter yang dipilih, dan
  menyimpannya sebagai UTF-8 (`name-utf8.csv`) dengan byte order mark untuk file CSV dan TSV — Excel membuka CSV UTF-8
  dengan benar jika diawali BOM — atau selalu, atau tidak pernah. Akhir baris dibiarkan apa adanya.
- **Panduan** — tab kedua menjelaskan mengapa teks bisa rusak, cara menebak penyebab dari bentuk teks rusak (sepuluh
  bentuk, masing-masing dirusak oleh browser itu sendiri saat alat ini dibuka, dengan **Coba** untuk memulihkannya),
  teks mana yang tidak dapat dipulihkan, cara mencegah teks rusak, dan cara kerja alat ini.

<p align="center"><img src="../.github/file.png" width="720" alt="Tab Perbaiki teks dengan fruits.csv, 80 byte, yang dibuka di tempat teks: “Ditulis dalam Shift_JIS.”, lalu Hasil pembacaan — Shift_JIS dipilih dan terbaca sebagai daftar buah dalam bahasa Jepang, lalu EUC-JP dengan 24 karakter tak terbaca, Big5 dengan 13, GBK, dan UTF-8 dengan 23 — serta tombol untuk 29 set karakter lainnya, pratinjau seluruh file dalam Shift_JIS, setelan BOM “Hanya CSV dan TSV”, dan Unduh sebagai UTF-8, yang disimpan sebagai fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Tab Panduan yang terbuka pada Menebak penyebab dari bentuknya: daftar topik di kiri, dan di kanan bentuk-bentuknya — café sebagai cafÃ©, 안녕하세요, 日本語, dan Привет dalam UTF-8 yang dibaca sebagai Windows-1252, serta 한글 dalam EUC-KR yang dibaca sebagai Windows-1252 — masing-masing dengan cirinya dan tombol Coba"></p>

Setiap set karakter dibaca dengan decoder milik browser itu sendiri (`TextDecoder`), dan tabel yang mengubah karakter
kembali menjadi byte dibuat dari decoder itu saat pertama kali diperlukan — jadi apa yang dipulihkan adalah apa yang
dibaca browser itu, dan tidak ada yang perlu diunduh untuk itu. IBM437, yang tidak dibaca browser mana pun, berasal dari
tabel Unicode (`CP437.TXT`). Bahasa Korea, Jepang, dan Tionghoa diberi skor menurut seberapa sering setiap suku kata
Hangul dan setiap karakter Han ditulis, yang dihitung dari treebank Universal Dependencies. Pencarian dan pembacaan file
berjalan di Web Worker, sehingga halaman tidak macet selama teks panjang atau file besar dibaca.

Alat ini tersedia dalam 22 bahasa — Inggris, Korea, Jepang, Tionghoa (Sederhana dan Tradisional), Jerman, Spanyol
(Spanyol dan Amerika Latin), Prancis, Italia, Portugis (Portugal dan Brasil), Belanda, Swedia, Polandia, Rusia, Turki,
Arab, Hindi, Thai, Indonesia, dan Vietnam — dan mengikuti bahasa halaman tempatnya berada. Untuk bahasa lain, alat ini
tampil dalam bahasa Inggris. Warnanya mengikuti setelan terang atau gelap perangkat, atau setelan halaman jika halaman
meneruskannya.

Kode sumber di repositori ini berlisensi MIT, kecuali urutan suku kata Hangul dan karakter Han di `src/domain/hangul.ts`
dan `src/domain/han.ts`: urutan-urutan itu dihitung dari treebank tersebut dan, sama seperti treebank-nya, berlisensi
CC BY-SA 4.0 ([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)). Ikon di bagian atas
hanya ditampilkan sebagai gambaran: ikon itu tidak dicakup lisensi MIT, melainkan berlisensi CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), dan tidak disertakan dalam hasil build dari repositori
ini.

## Coba

Perbaiki Teks Rusak dapat digunakan di [hobbyworker.me](https://hobbyworker.me/id/services/mojibake-fixer/), dalam ke-22
bahasa tersebut.

## Persyaratan

- Browser terkini: Chrome atau Edge 111 ke atas, Safari 16.4 ke atas, Firefox 114 ke atas.
- Tidak ada yang dihubungi: alat ini tidak mengirim permintaan apa pun selain memuat file-filenya sendiri — modul,
  chunk-nya, dan worker-nya, semuanya dari folder tempat modul berada. Content Security Policy harus mengizinkan
  file-file itu (`script-src 'self'`, dan `worker-src 'self'` jika kebijakan itu menetapkannya) serta gaya yang
  ditempatkan elemen di shadow root-nya sendiri (`style-src 'unsafe-inline'`).
- Penyalinan memakai clipboard browser, yang hanya tersedia bagi halaman melalui HTTPS (atau di `localhost`). Di tempat
  lain, tombol salin memberi tahu bahwa penyalinan gagal, dan teksnya dapat dipilih lalu disalin secara manual.

## Build

```sh
npm install
npm run dev     # halaman demo di port 5196, dengan pengalih bahasa, tema, dan lebar
npm test        # pengujian unit (Vitest)
npm run build   # dist/mojibake-fixer.js, chunk-nya, worker-nya, dan THIRD_PARTY_LICENSES.txt
```

Build dan pengujian telah diperiksa dengan Node.js 24.

`dist/mojibake-fixer.js` adalah modul ES yang menyertakan Svelte dan mendaftarkan `<mojibake-fixer>` saat dimuat. Di
sampingnya terdapat file-file yang dimuatnya saat diperlukan: worker-nya (`mojibake-fixer-worker-….js`), panduan dalam
bahasa Inggris (`mojibake-fixer-en-….js`), dan untuk tiap bahasa lain teks antarmuka serta panduannya (dua file bernama
`mojibake-fixer-ko-….js`). Simpan semuanya dalam satu folder, dan sertakan `THIRD_PARTY_LICENSES.txt` bersamanya saat
didistribusikan.

Pengujian berjalan di Node, yang `TextDecoder`-nya membaca EUC-KR, Big5, EUC-JP, dan Shift_JIS secara berbeda dari
browser (ribuan karakter yang dimiliki Chrome tidak ada di sana). Karena itu, pengujian membaca dengan decoder yang
dibuat dari apa yang dibaca Chrome untuk setiap byte dan pasangan byte, yang diukur sekali dan disimpan di
`tests/fixtures/chrome.json.gz`.

## Cara menggunakan

1. **Perbaiki teks**, tab pertama: tempel teks rusak ke dalam kotak — baris di atasnya menyebutkan bahwa kotak ini juga
   menerima file. Beberapa contoh dalam bahasa asli tersedia di bawah kotak yang kosong; tekan salah satunya untuk
   mencobanya.
2. Hasil muncul begitu Anda berhenti mengetik, mulai dari yang terbaik. Lima hasil ditampilkan; **Tampilkan N lagi**
   menampilkan sisanya. Setiap hasil menyebutkan bagaimana teks itu rusak — satu kalimat untuk setiap kali teks itu
   rusak — dengan label untuk apa yang dilakukan selama prosesnya: **Rusak 2 kali**, **N karakter hilang**, **N karakter
   tak terlihat dikembalikan**, **Karakter escape yang hilang dikembalikan**, **Huruf disatukan**. **N kombinasi lain
   yang menghasilkan teks yang sama** menampilkan pasangan set karakter lain yang menghasilkan teks itu.
3. Tekan tombol salin pada hasil yang terbaca dengan benar. Jika teksnya panjang, hanya 20.000 karakter pertama yang
   ditampilkan, dan seluruh teks tetap tersalin.
4. **Bahasa asli** di atas kotak menyatakan bahasa teks tersebut. Awalnya bahasa halaman yang dipilih; pilih bahasa
   lain, atau **Bahasa apa pun**, jika teks itu dalam bahasa lain — terutama teks pendek, yang bisa terbaca sebagai kata
   dalam beberapa bahasa.
5. **Pilih set karakter sendiri**, yang terlipat di bawah hasil: pilih **Ditulis dalam** dan **Dibaca sebagai**, dan
   teks dibaca kembali dengan cara itu. Alat ini memberi tahu jika keduanya sama, atau jika teks berisi karakter yang
   tidak ada di set karakter yang dipakai untuk membacanya.
6. Tombol **Buka file…** di samping bahasa asli membuka file di dalam kotak; file yang dilepaskan di atas alat ini atau
   ditempel ke kotak juga dibuka di sana. Kotak itu menjadi kartu file (**Hapus** pada kartu itu mengembalikan kotak
   yang kosong), dan baris di bawahnya menyebutkan apa yang ditemukan — ditulis dalam suatu set karakter, ditandai byte
   order mark, hanya berisi huruf Latin tanpa aksen, angka, dan simbol, kosong, atau bukan file teks.
   **Hasil pembacaan** menampilkan awal file dalam lima set karakter, dan **N set karakter lainnya** dalam set karakter
   sisanya; pilih yang terbaca dengan benar. Pratinjau menampilkan seluruh file dalam set karakter itu, beserta jumlah
   karakter yang tidak dapat dibaca.
7. Pilih **BOM** — **Hanya CSV dan TSV**, **Tambahkan**, atau **Hilangkan** — lalu tekan **Unduh sebagai UTF-8**.
8. **Panduan**, tab kedua, menampilkan daftar topik dan menampilkan topik yang dipilih. **Coba** pada sebuah bentuk
   memasukkannya ke kotak di tab Perbaiki teks dan mencarinya dalam bahasa contoh tersebut.

## Menggunakannya di halaman

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

Elemen ini tidak memiliki atribut sendiri.

- Bahasanya adalah `lang` milik elemen atau milik leluhur terdekatnya — biasanya `<html lang>` — dan ikut berubah
  bersamanya. Bahasa browser hanya dipakai jika tidak ada elemen yang menyatakan bahasa. Bahasa yang tersedia adalah
  `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanyol) `es-419` (Amerika Latin) `fr` `pt` (Portugal) `pt-br` (Brasil)
  `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tag seperti `zh-TW` atau `pt-BR` dipetakan ke bahasa yang
  sesuai. Dalam bahasa Arab, alat ini ditata dari kanan ke kiri, sedangkan nama set karakter, angka, dan kode tetap dari
  kiri ke kanan; teks yang ditempel tetap mengikuti arahnya sendiri.
- Terang atau gelap ditentukan oleh `color-scheme` CSS, yang secara default mengikuti setelan perangkat. Agar mengikuti
  mode gelap halaman, beri elemen itu `color-scheme`: `mojibake-fixer { color-scheme: inherit; }` mengambil milik
  halaman, atau `mojibake-fixer { color-scheme: dark; }` selama halaman dalam mode gelap. Browser tanpa `light-dark()`
  (Chrome dan Edge sebelum 123, Firefox sebelum 120, Safari sebelum 17.5) menampilkan warna terang.
- Elemen ini mengisi lebar yang diberikan wadahnya dan menata ulang dirinya saat lebar itu sempit.
- `localStorage` menyimpan satu item, `mojibake-fixer:preferences`: bahasa asli, BOM, dan tab yang terakhir dipakai.
  Teks yang ditempel, file yang dibuka, namanya, dan hasil pemulihannya tidak pernah disimpan. Bahasa asli atau BOM yang
  dipilih di tab browser lain juga ikut diterapkan di sini.
- Alamat halaman menunjukkan tab mana yang terbuka — `?tab=fix` atau `?tab=explain` — sehingga setiap tab dapat
  ditautkan. Tanpa `tab`, tab yang terakhir dipakai yang terbuka. Elemen ini menulis parameter tersebut dengan
  `history.replaceState` dan membiarkan parameter lain apa adanya. Apa yang ditempel tidak pernah dimasukkan ke alamat.
- Apa yang dilakukan pengguna dikirim keluar sebagai event `mojibake-fixer` yang bubbling dan composed. `detail`-nya
  berisi jenis, set karakter, dan angka, tidak pernah teks yang ditempel, hasil pemulihannya, nama file, atau isi file:

  | `detail.type` | Dikirim                                                                                                                                        | Field lain                                                                                                                                                                                                                                                                          |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `fix`         | saat sebuah teks sudah dicari dan tidak berubah selama 1,5 detik; teks yang sama dalam bahasa yang sama tidak dihitung dua kali berturut-turut | `verdict` (`intact` `sure` `unsure` `lost`), `count` — jumlah hasil, `written` dan `read` — bagaimana hasil pertama mula-mula rusak (ID set karakter seperti `utf-8` dan `windows-1252`, atau `none`), `layers` — berapa kali teks itu rusak, `language` (sebuah bahasa atau `any`) |
  | `copy`        | saat sebuah hasil, atau hasil dari set karakter yang dipilih sendiri, disalin                                                                  | `source` (`candidate` `manual`), `rank` — `1` untuk hasil pertama, `0` untuk set karakter yang dipilih sendiri                                                                                                                                                                      |
  | `manual`      | saat set karakter dipilih sendiri                                                                                                              | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                                                 |
  | `file`        | saat sebuah file dibuka                                                                                                                        | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` — hasil pembacaan pertama, atau `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                                                   |
  | `charset`     | saat set karakter lain dipilih untuk file, bukan yang pertama kali ditemukan                                                                   | `charset`                                                                                                                                                                                                                                                                           |
  | `download`    | saat file disimpan sebagai UTF-8                                                                                                               | `charset` — set karakter yang dipakai untuk membacanya, `bom` (`true` `false`)                                                                                                                                                                                                      |
  | `setting`     | saat bahasa asli atau BOM diubah                                                                                                               | `setting` (`language` `bom`), `value` — sebuah bahasa, `any`, atau `page`; atau `auto` `on` `off`                                                                                                                                                                                   |
  | `tab`         | saat sebuah tab dipilih                                                                                                                        | `tab` (`fix` `explain`)                                                                                                                                                                                                                                                             |
  | `explain`     | saat sebuah topik panduan dibuka                                                                                                               | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                                                     |
  | `example`     | saat sebuah contoh dicoba di tab Perbaiki teks                                                                                                 | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                                          |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft`, serta tipe `FixerEvent` dan `Locale` diekspor.

Build buatan sendiri dapat menambahkan dua bagian ke alat ini. `buttonRowItem()` mengembalikan komponen Svelte yang
digambar di ujung deretan tab (misalnya tombol bulat dengan kelas `icon-button`), dan `footer()` komponen yang digambar
di bagian paling bawah; masing-masing menerima bahasa yang sedang ditampilkan (`{ language }`, tipe `PartProps`) dan
berada di dalam shadow root alat ini, dengan warna-warnanya (custom property `--mf-*`):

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

`src/app/index.ts` tidak mendaftarkan apa pun, sehingga subkelas dapat memakai nama `mojibake-fixer`. Kode sumber
ditulis dengan alias path yang ditetapkan di `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`), dan memuat
worker-nya dengan `new Worker(new URL(…, import.meta.url))`; build yang mengompilasinya memerlukan alias yang sama dan
harus membundel worker tersebut (Vite melakukannya).

## Struktur

```
src/
├── domain/         set karakter, mengubah teks kembali menjadi byte dan membacanya lagi, lapisan kerusakan, apa yang dikembalikan, skor, apa yang hilang, mencari set karakter file, preferensi (tanpa input atau output)
├── data/           decoder browser, IBM437, worker dan apa yang berjalan di dalamnya, localStorage, clipboard, file dan unduhan, alamat dan bahasa halaman
├── presentation/   apa yang digambar antarmuka: perbaikan teks, file, tab, panduan dan contohnya, event, bahasa
├── ui/             antarmuka (Svelte), teksnya dalam 22 bahasa (words/), panduan dalam 22 bahasa (explain/)
└── app/            elemen <mojibake-fixer> — index.ts adalah API publik dan tidak mendaftarkan apa pun, main.ts adalah titik masuk bundle
tests/              Vitest — teks rusak dari eksperimen dan contoh lain, teks yang rusak lebih dari sekali, apa yang dikembalikan dan apa yang hilang, file, preferensi dan alamat, teks antarmuka dan panduan; fixtures/ berisi apa yang dibaca Chrome
scripts/            pemeriksaan bahwa setiap import mengarah ke dalam: ui → presentation → domain ← data
licenses/           lisensi Unicode untuk tabel IBM437, asal urutan suku kata Hangul dan karakter Han, dan CC BY-SA 4.0
docs/               file-file README ini
index.html          halaman demo
```

Hanya `ui` dan `app` yang mengimpor Svelte; `npm run check` memastikannya. Teks antarmuka tiap bahasa memiliki kunci dan
placeholder yang sama dengan bahasa Inggris; pemeriksa tipe dan pengujian juga memastikan hal itu.

## Batasan

- Apa yang sudah hilang tidak dapat kembali: � dan `???` menempati posisi karakter asli yang sudah dibuang sebelum teks
  sampai di sini. Jika file aslinya masih ada, buka file itu saja.
- Hasil diurutkan menurut skor, bukan menurut kepastian: teks pendek — satu atau dua kata — bisa terbaca sebagai kata
  dalam beberapa bahasa, dan hasil yang benar mungkin baru muncul di urutan pertama jika bahasa asli yang tepat dipilih.
- Kerusakan diurai hingga tiga kali.
- Hanya kerusakan set karakter yang diurai. Teks yang di-escape dengan cara lain — entitas HTML, percent-encoding,
  Base64, escape `\u` — tidak didekode.
- UTF-32, UTF-7, dan EBCDIC tidak dibaca, karena browser tidak membacanya; ISO-8859-1 dibaca sebagai Windows-1252 dan
  gb18030 sebagai GBK, seperti yang dilakukan browser.
- File hanya disimpan sebagai UTF-8; penyimpanan dalam set karakter lama tidak disediakan. File yang lebih besar dari 10
  MB tidak dibuka, dan pratinjau menampilkan 20.000 karakter pertama (file unduhan berisi seluruhnya).
- Nama-nama file di dalam file zip diperbaiki jika ditempel sebagai teks; file zip itu sendiri tidak dibuka.

## Lisensi

MIT — lihat [LICENSE](../LICENSE). Urutan suku kata Hangul dan karakter Han di `src/domain/hangul.ts` dan
`src/domain/han.ts`: CC BY-SA 4.0 — lihat [licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt).
Lisensi Svelte, tabel IBM437 dari Unicode, dan urutan-urutan tersebut ada di `THIRD_PARTY_LICENSES.txt`, yang ditulis
oleh proses build. Ikon di bagian atas: CC BY-SA 4.0 — lihat [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
