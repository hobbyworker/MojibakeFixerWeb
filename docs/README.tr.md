<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Uygulama simgesi"></p>

<h1 align="center">Web için Bozuk Karakter Düzeltici</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/tr/services/mojibake-fixer/">Web sitesi</a> · <a href="https://hobbyworker.me/tr/projects/mojibake-fixer/">Blog</a> · <a href="mailto:support@hobbyworker.me">İletişim</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <b>Türkçe</b> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

`cafÃ©`, `ì•ˆë…•` veya `ÇÑ±Û` gibi bozuk metinleri (mojibake) yazıldıkları asıl hâllerine, yani “café”, “안녕” ve “한글”
metinlerine geri çeviren bir web bileşeni. Metni yapıştırın; araç, metnin hangi karakter kümesiyle yazıldığını ve
yanlışlıkla hangisiyle okunduğunu bulur, iki ya da üç kez bozulmuş metni geri çevirir ve karakterler kalıcı olarak
kaybolduysa bunu bildirir. Eski bir karakter kümesiyle kaydedilmiş bir dosya açılıp doğru karakter kümesiyle okunabilir
ve UTF-8 olarak kaydedilebilir. Her şey tarayıcıda gerçekleşir: Yapıştırılan metin, açılan dosyalar ve geri getirilen
sonuç hiçbir yere gönderilmez.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="“Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.” yapıştırılmış “Metni düzelt” sekmesinde Bozuk Karakter Düzeltici: “En olası” ve “2 kez bozulmuş” olarak işaretlenmiş ilk aday “Le café est déjà fermé à midi.”; yanında nedeni (UTF-8 olarak yazılmış, Windows-1252 olarak okunmuş, sonra UTF-8 olarak kaydedilip yeniden Windows-1252 olarak okunmuş) ve bir kopyalama düğmesi, altında da ikinci aday">
  </picture>
</p>

| Görünüşü          | Aslı       | Ne oldu                                                    |
| ----------------- | ---------- | ---------------------------------------------------------- |
| `cafÃ©`           | café       | Windows-1252 olarak okunan UTF-8                           |
| `ì•ˆë…•`          | 안녕       | Windows-1252 olarak okunan UTF-8 Korece                    |
| `æ—¥æœ¬èªž`       | 日本語     | Windows-1252 olarak okunan UTF-8 Japonca                   |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет     | Windows-1252 olarak okunan UTF-8 Rusça                     |
| `ÇÑ±Û`            | 한글       | Windows-1252 olarak okunan EUC-KR Korece                   |
| `Ïðèâåò`          | Привет     | Windows-1252 olarak okunan Windows-1251 Rusça              |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは | Shift_JIS olarak okunan UTF-8 Japonca                      |
| `浣犲ソ`          | 你好       | GBK olarak okunan UTF-8 Çince                              |
| `cafÃƒÂ©`         | café       | iki kez Windows-1252 olarak okunan UTF-8                   |
| `�ѱ�`             | 한글       | UTF-8 olarak okunan EUC-KR Korece — kayıp                  |
| `占쏙옙`          | —          | UTF-8 olarak kaydedilip EUC-KR olarak okunan iki � — kayıp |

- **Metni düzelt** — bozuk metni yapıştırın; yazmayı bıraktığınız anda arama başlar. Metin, okunmuş olabileceği 36
  karakter kümesinin her birinin baytlarına geri çevrilir ve bu baytlar, metnin yazılmış olabileceği 37 karakter
  kümesinin her biriyle okunur: tarayıcıların okuduğu bütün karakter kümeleri ve zip dosya adlarının yazıldığı IBM437.
  Her okuma, seçilen dildeki bir yazıya ne kadar benzediğine göre puanlanır ve adaylar en iyisinden başlayarak
  listelenir; ilk aday ancak açıkça öndeyse **En olası** diye işaretlenir. Her aday metnin nasıl bozulduğunu (“UTF-8
  olarak yazılmış, Windows-1252 olarak okunmuş.”) ve aynı metni veren başka kaç karakter kümesi çifti olduğunu söyler;
  her birinin bir kopyalama düğmesi vardır. Puanlar gösterilmez.
- **Birden fazla kez bozulmuş metin** — kaydedilip yeniden bozulan bozuk metin, en fazla üç katmana kadar katman katman
  geri çevrilir ve her katman kendi cümlesini alır (“Sonra UTF-8 olarak kaydedilip yeniden Windows-1252 olarak
  okunmuş.”).
- **Geri eklenenler** — bozuk metin kopyalanırken düşen görünmez karakterler (Windows-1252'nin hiçbir şey olarak
  gösterdiği baytlar, normal boşluğa dönüşen bölünmez boşluk) ve ISO-2022-JP'de eksik olan kaçış karakterleri geri
  eklenir. Aynı karaktere birden fazla bayt dizisinin karşılık geldiği karakter kümelerinde (Shift_JIS, Big5, EUC-JP,
  GBK) her dizi denenir.
- **Geri getirilemeyenler** — � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申` ve `???` tanınır ve araç, orada olanın neden
  kaybolduğunu açıklar. Metnin yalnızca bir kısmı kaybolduysa geri kalanı onun çevresinde geri gelir ve kaybolan
  karakterler sayılır.
- **Bozuk olmayan metin** — hiçbir aday metnin şimdiki hâlinden daha iyi okunmuyorsa araç “Bu metin bozuk görünmüyor.”
  der ve adayları **Adayları yine de göster** düğmesinin arkasında tutar.
- **Özgün dil** — metnin bozulmadan önceki dili: varsayılan olarak sayfanın dili; 20 dilden biri — Korece, Japonca,
  Çince (Basitleştirilmiş ve Geleneksel), İngilizce, İspanyolca, Fransızca, Portekizce, Almanca, İtalyanca, Felemenkçe,
  İsveççe, Endonezce, Lehçe, Türkçe, Vietnamca, Rusça, Tayca, Arapça ve Hintçe — ya da herhangi bir dil. Bu seçim,
  sağlam bir metnin hangi harfleri kullandığını ve metnin büyük olasılıkla hangi eski karakter kümelerinde saklandığını
  belirler.
- **Karakter kümelerini kendiniz seçin** — metnin hangi karakter kümesiyle yazıldığını ve hangisiyle okunduğunu
  biliyorsanız metni o şekilde geri okuyun.
- **Ayrıştırılmış harfler** — Mac'te oluşturulan ve başka bir yerde `ㅎㅏㄴㄱㅡㄹ` gibi (ayrıştırılmış, NFD) görünen bir
  dosya adının harfleri yeniden birleştirilir.
- **Dosyalar** — aynı kutuda bir metin dosyası açın veya araca bırakın; en fazla 10 MB: TXT, CSV, SRT, SMI, HTML ve daha
  fazlası. Kutu dosyanın kartına dönüşür ve araç, dosyanın hangi karakter kümesiyle yazıldığını söyler (bayt sırası
  işaretinden ya da dosyayı her karakter kümesiyle okuyarak), seçilebilecek her karakter kümesinde dosyanın başının
  nasıl okunduğunu gösterir, dosyanın tamamını seçilen karakter kümesiyle ön izler ve UTF-8 olarak kaydeder
  (`name-utf8.csv`). Bayt sırası işareti CSV ve TSV dosyalarına eklenir — Excel, bu işaretle başlayan UTF-8 CSV
  dosyasını olduğu gibi açar — ya da her zaman eklenir veya hiç eklenmez. Satır sonları olduğu gibi bırakılır.
- **Rehber** — ikinci sekme metnin neden bozulduğunu, bozuk metnin şeklinden nedenin nasıl bulunacağını (her biri araç
  açılırken tarayıcının kendisi tarafından bozulan on şekil ve birini geri çevirmek için **Dene** düğmesi), hangi metnin
  geri getirilemeyeceğini, metnin bozulmasının nasıl önleneceğini ve aracın ne yaptığını açıklar.

<p align="center"><img src="../.github/file.png" width="720" alt="Metnin yerine fruits.csv (80 bayt) açılmış “Metni düzelt” sekmesi: “Shift_JIS olarak yazılmış.”, ardından “Okuma sonuçları” — seçili olan ve Japonca bir meyve listesi olarak okunan Shift_JIS, ardından 24 karakteri okunamayan EUC-JP, 13 karakteri okunamayan Big5, GBK ve 23 karakteri okunamayan UTF-8 — ve 29 karakter kümesi daha için bir düğme, dosyanın tamamının Shift_JIS ile ön izlemesi, “Yalnızca CSV ve TSV” BOM ayarı ve dosyayı fruits-utf8.csv olarak kaydeden “UTF-8 olarak indir”"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="“Bozulmanın şeklinden nedeni bulmak” konusu açık olan “Rehber” sekmesi: solda konuların listesi, sağda şekiller — cafÃ© hâline gelmiş café ile 안녕하세요, 日本語 ve Привет (Windows-1252 olarak okunan UTF-8) ve 한글 (Windows-1252 olarak okunan EUC-KR) — her birinin yanında onu belli eden özellik ve bir “Dene” düğmesi"></p>

Her karakter kümesi tarayıcının kendi kod çözücüleriyle (`TextDecoder`) okunur; karakterleri baytlara geri çeviren tablo
da ilk gerektiğinde bunlardan oluşturulur. Böylece geri çevrilen sonuç, o tarayıcının okuduğuyla aynıdır ve bunun için
hiçbir şey indirilmesi gerekmez. Hiçbir tarayıcının okumadığı IBM437, Unicode'un tablosundan (`CP437.TXT`) gelir.
Korece, Japonca ve Çince, her Hangul hecesinin ve her Çin karakterinin ne kadar sık yazıldığına göre puanlanır; bu
sıklıklar Universal Dependencies'in ağaç bankalarında sayılmıştır. Arama ve dosya okuma bir Web Worker içinde çalışır;
böylece uzun bir metin veya büyük bir dosya okunurken sayfa takılmaz.

Araç 22 dilde kullanılabilir: İngilizce, Korece, Japonca, Çince (Basitleştirilmiş ve Geleneksel), Almanca, İspanyolca
(İspanya ve Latin Amerika), Fransızca, İtalyanca, Portekizce (Portekiz ve Brezilya), Felemenkçe, İsveççe, Lehçe, Rusça,
Türkçe, Arapça, Hintçe, Tayca, Endonezce ve Vietnamca. Araç, içinde bulunduğu sayfanın dilini kullanır; diğer dillerde
İngilizce gösterilir. Renkleri cihazın açık veya koyu tema ayarına, sayfa kendi ayarını aktarıyorsa sayfanınkine uyar.

Bu depodaki kaynak kod MIT lisanslıdır; `src/domain/hangul.ts` ve `src/domain/han.ts` içindeki Hangul hecelerinin ve Çin
karakterlerinin sıraları ise bunun dışındadır: ağaç bankalarındaki sayımdan elde edilmişlerdir ve onlar gibi
CC BY-SA 4.0 ile lisanslanmıştır ([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)). En
üstteki simge tanıtım amacıyla gösterilir: MIT lisansıyla değil CC BY-SA 4.0 ile lisanslanmıştır
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)) ve bu depodan yapılan derlemelerde bulunmaz.

## Deneyin

Bozuk Karakter Düzeltici, [hobbyworker.me](https://hobbyworker.me/tr/services/mojibake-fixer/) adresinde 22 dilin
tümünde kullanılabilir.

## Gereksinimler

- Güncel bir tarayıcı: Chrome veya Edge 111 ve üzeri, Safari 16.4 ve üzeri, Firefox 114 ve üzeri.
- Hiçbir yerle bağlantı kurulmaz: Araç, kendi dosyalarını yüklemek dışında hiçbir istek göndermez — modül, chunk'ları ve
  worker'ı; hepsi modülün bulunduğu klasörden gelir. Content Security Policy; bu dosyalara (`script-src 'self'` ve
  politika bunu ayarlıyorsa `worker-src 'self'`) ve öğenin kendi shadow root'una yerleştirdiği stillere
  (`style-src 'unsafe-inline'`) izin vermelidir.
- Kopyalama tarayıcının panosunu kullanır; bir sayfa panoya yalnızca HTTPS üzerinden (veya `localhost` üzerinde)
  erişebilir. Diğer durumlarda kopyalama düğmesi kopyalayamadığını bildirir; metin seçilip elle kopyalanabilir.

## Derleme

```sh
npm install
npm run dev     # 5196 numaralı portta demo sayfası; dil, tema ve genişlik seçicileriyle
npm test        # birim testleri (Vitest)
npm run build   # dist/mojibake-fixer.js, chunk'ları, worker'ı ve THIRD_PARTY_LICENSES.txt
```

Derleme ve testler Node.js 24 ile doğrulanmıştır.

`dist/mojibake-fixer.js`, Svelte'i içeren ve yüklendiğinde `<mojibake-fixer>` öğesini kaydeden bir ES modülüdür.
Yanında, gerektiğinde yüklediği dosyalar bulunur: worker'ı (`mojibake-fixer-worker-….js`), İngilizce rehber
(`mojibake-fixer-en-….js`) ve diğer her dil için o dilin metinleri ile rehberi (`mojibake-fixer-ko-….js` adlı iki
dosya). Bunları tek bir klasörde tutun ve `THIRD_PARTY_LICENSES.txt` dosyasını da onlarla birlikte dağıtın.

Testler Node'da çalışır; Node'un `TextDecoder`'ı EUC-KR, Big5, EUC-JP ve Shift_JIS'i tarayıcılardan farklı okur
(Chrome'da bulunan binlerce karakter onda yoktur). Testler, Chrome'un her bayt ve bayt çifti için okuduğundan
oluşturulan bir kod çözücüyle okur; bu veri bir kez ölçülüp `tests/fixtures/chrome.json.gz` dosyasına kaydedilmiştir.

## Kullanım

1. İlk sekme olan **Metni düzelt**: Bozuk metni kutuya yapıştırın — kutunun üstündeki satır, kutunun bir dosya da
   aldığını söyler. Boş kutunun altında özgün dilde birkaç örnek bekler; denemek için birine basın.
2. Adaylar, yazmayı bıraktığınız anda en iyisinden başlayarak görünür. Beş aday gösterilir; **N tane daha göster** geri
   kalanını gösterir. Her aday metnin nasıl bozulduğunu söyler — her bozulma için bir cümle — ve yol boyunca yapılanlar
   için etiketler taşır: **2 kez bozulmuş**, **N karakter kayıp**, **N görünmez karakter geri eklendi**, **Eksik kaçış
   karakterleri geri eklendi**, **Harfler birleştirildi**. **Aynı metne giden N başka yol**, aynı metni veren diğer
   karakter kümesi çiftlerini listeler.
3. Doğru okunan adayın kopyalama düğmesine basın. Metin uzunsa yalnızca ilk 20.000 karakteri gösterilir; kopyalayınca
   tamamı alınır.
4. Kutunun üstündeki **Özgün dil**, metnin hangi dilde olduğunu belirtir. Başta sayfanın dili seçilidir; metin başka bir
   dildeyse başka bir dil ya da **Herhangi bir dil** seçin — özellikle kısa bir metinde, çünkü kısa bir metin birkaç
   dilde birer sözcük olarak okunabilir.
5. Adayların altında katlanmış duran **Karakter kümelerini kendiniz seçin**: **Yazıldığı karakter kümesi** ile
   **Okunduğu karakter kümesi** seçin; metin o şekilde geri okunur. İkisi aynıysa ya da metinde, okunduğu karakter
   kümesinde bulunmayan karakterler varsa araç bunu söyler.
6. Özgün dilin yanındaki **Dosya aç…** bir dosyayı kutuda açar; araca bırakılan veya kutuya yapıştırılan bir dosya da
   açılır. Kutu dosyanın kartına dönüşür — karttaki **Temizle** boş kutuyu geri getirir — ve altındaki satır neyin
   bulunduğunu söyler: bir karakter kümesiyle yazılmış, bir bayt sırası işaretiyle belirtilmiş, yalnızca İngilizce
   harfler, rakamlar ve simgeler, boş ya da metin dosyası değil. **Okuma sonuçları**, dosyanın başını beş karakter
   kümesinde, **N karakter kümesi daha** ise geri kalanlarda gösterir; doğru okunanı seçin. Ön izleme, dosyanın tamamını
   o karakter kümesinde, kaç karakterin okunamadığıyla birlikte gösterir.
7. **BOM** ayarını seçin — **Yalnızca CSV ve TSV**, **Ekle** veya **Çıkar** — ve **UTF-8 olarak indir** düğmesine basın.
8. İkinci sekme olan **Rehber**, konuları listeler ve seçilen konuyu gösterir. Bir şekildeki **Dene**, o şekli “Metni
   düzelt” sekmesinin kutusuna koyar ve örneğin dilinde arar.

## Bir sayfada kullanım

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

Öğenin kendine ait bir özniteliği yoktur.

- Dil, öğenin kendi `lang` özniteliğinden veya en yakın üst öğeninkinden (genellikle `<html lang>`) alınır ve onunla
  birlikte değişir. Tarayıcının dili yalnızca hiçbir öğe bir dil belirtmediğinde kullanılır. Diller şunlardır: `en` `ko`
  `ja` `zh-hans` `zh-hant` `id` `es` (İspanya) `es-419` (Latin Amerika) `fr` `pt` (Portekiz) `pt-br` (Brezilya) `vi`
  `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; `zh-TW` veya `pt-BR` gibi etiketler bunlarla eşlenir. Arapçada araç
  sağdan sola düzenlenir; karakter kümesi adları, rakamlar ve kod ise soldan sağa yazılı kalır. Yapıştırılan bir metin
  kendi yönünü korur.
- Açık veya koyu görünüm CSS `color-scheme` özelliğinden gelir; varsayılan olarak cihazın ayarıdır. Öğenin sayfanın koyu
  modunu izlemesi için ona bu özelliği verin: `mojibake-fixer { color-scheme: inherit; }` sayfanınkini alır; sayfa
  koyuyken `mojibake-fixer { color-scheme: dark; }` da kullanılabilir. `light-dark()` desteklemeyen tarayıcılar (123
  öncesi Chrome ve Edge, 120 öncesi Firefox, 17.5 öncesi Safari) açık renkleri gösterir.
- Öğe, kapsayıcısının verdiği genişliği doldurur ve bu genişlik dar olduğunda kendini yeniden düzenler.
- `localStorage` tek bir kayıt tutar: `mojibake-fixer:preferences`. İçinde özgün dil, BOM ve en son kullanılan sekme
  bulunur. Yapıştırılan metin, açılan dosyalar, bu dosyaların adları ve geri getirilen sonuç hiçbir zaman saklanmaz.
  Özgün dil veya BOM tarayıcının başka bir sekmesinde değiştirilirse araç bu seçimi izler.
- Hangi sekmenin açık olduğu sayfanın adresinden anlaşılır: `?tab=fix` veya `?tab=explain`; böylece her birine bağlantı
  verilebilir. `tab` yoksa en son kullanılan sekme açılır. Öğe bu parametreyi `history.replaceState` ile yazar ve diğer
  bütün parametreleri olduğu gibi bırakır. Yapıştırılan içerik hiçbir zaman adrese konmaz.
- Kullanıcının yaptıkları, yukarı doğru yayılan (bubbling) ve composed bir `mojibake-fixer` olayıyla dışarı bildirilir.
  Olayın `detail` alanında türler, karakter kümeleri ve sayılar bulunur; yapıştırılan metin, geri getirilen sonuç, bir
  dosyanın adı veya içeriği asla bulunmaz:

  | `detail.type` | Ne zaman gönderilir                                                                                              | Diğer alanlar                                                                                                                                                                                                                                                          |
  | ------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `fix`         | bir metin arandıktan sonra 1,5 saniye boyunca aynı kaldığında; aynı dildeki aynı metin art arda iki kez sayılmaz | `verdict` (`intact` `sure` `unsure` `lost`), `count` — aday sayısı, `written` ve `read` — ilk adayın ilk olarak nasıl bozulduğu (`utf-8` ve `windows-1252` gibi karakter kümesi kimlikleri veya `none`), `layers` — kaç kez bozulduğu, `language` (bir dil veya `any`) |
  | `copy`        | bir aday ya da elle seçilen karakter kümelerinden çıkan sonuç kopyalandığında                                    | `source` (`candidate` `manual`), `rank` — ilk aday için `1`, elle seçilen karakter kümeleri için `0`                                                                                                                                                                   |
  | `manual`      | karakter kümeleri elle seçildiğinde                                                                              | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                                    |
  | `file`        | bir dosya açıldığında                                                                                            | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` — ilk okuma veya `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                                                     |
  | `charset`     | dosya için ilk bulunandan farklı bir karakter kümesi seçildiğinde                                                | `charset`                                                                                                                                                                                                                                                              |
  | `download`    | dosya UTF-8 olarak kaydedildiğinde                                                                               | `charset` — dosyanın okunduğu karakter kümesi, `bom` (`true` `false`)                                                                                                                                                                                                  |
  | `setting`     | özgün dil veya BOM değiştirildiğinde                                                                             | `setting` (`language` `bom`), `value` — bir dil, `any` veya `page`; ya da `auto` `on` `off`                                                                                                                                                                            |
  | `tab`         | bir sekme seçildiğinde                                                                                           | `tab` (`fix` `explain`)                                                                                                                                                                                                                                                |
  | `explain`     | rehberin bir konusu açıldığında                                                                                  | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                                        |
  | `example`     | “Metni düzelt” sekmesinde bir örnek denendiğinde                                                                 | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                             |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` ile `FixerEvent` ve `Locale` türleri dışa aktarılır.

Kendi derlemesini yapan biri araca iki bölüm ekleyebilir. `buttonRowItem()`, sekme satırının sonuna çizilen bir Svelte
bileşeni (örneğin `icon-button` sınıfını taşıyan yuvarlak bir düğme), `footer()` ise en alta çizilen bir bileşen verir.
Her birine o anda gösterilen dil (`{ language }`, `PartProps` türü) iletilir ve her biri aracın shadow root'unun içinde,
aracın renkleriyle (`--mf-*` özel özellikleri) yer alır:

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

`src/app/index.ts` hiçbir şey kaydetmez; bu yüzden alt sınıf `mojibake-fixer` adını alabilir. Kaynak kod,
`vite.config.ts` içinde tanımlanan yol takma adlarıyla (`$domain`, `$data`, `$presentation`, `$ui`) yazılmıştır ve
worker'ını `new Worker(new URL(…, import.meta.url))` ile yükler; onu derleyen bir derlemede aynı takma adlar tanımlı
olmalı ve worker paketlenmelidir (Vite bunu yapar).

## Yapı

```
src/
├── domain/         karakter kümeleri, metni baytlara geri çevirip yeniden okuma, katmanlar, geri eklenenler, puan, kaybolanlar, bir dosyanın karakter kümesini bulma, tercihler (girdi-çıktı yok)
├── data/           tarayıcının kod çözücüleri, IBM437, worker ve onda çalışanlar, localStorage, pano, dosyalar ve indirmeler, sayfanın adresi ve dili
├── presentation/   arayüzün çizdikleri: düzeltme, dosya, sekmeler, rehber ve örnekleri, olaylar, dil
├── ui/             arayüz (Svelte), 22 dildeki metinleri (words/), 22 dildeki rehber (explain/)
└── app/            <mojibake-fixer> öğesi: index.ts genel API'dir ve hiçbir şey kaydetmez, main.ts bundle'ın giriş noktasıdır
tests/              Vitest: deneydeki bozulmalar ve diğer örnekler, birden fazla kez bozulmuş metin, geri eklenenler ve kaybolanlar, dosyalar, tercihler ve adres, metinler ve rehber; fixtures/ Chrome'un okuduklarını tutar
scripts/            her import'un içe doğru yöneldiğinin denetimi: ui → presentation → domain ← data
licenses/           IBM437 tablosu için Unicode'un lisansı, Hangul hecelerinin ve Çin karakterlerinin sıralarının kaynağı ve CC BY-SA 4.0
docs/               bu README dosyaları
index.html          demo sayfası
```

Yalnızca `ui` ile `app` Svelte'i içe aktarır; `npm run check` bunu denetler. Her dilin metinleri, İngilizcedekilerle
aynı anahtarlara ve yer tutuculara sahiptir; bunu da tür denetleyicisi ile testler denetler.

## Sınırlamalar

- Kaybolan geri gelmez: � ve `???`, metin buraya gelmeden önce asıl karakterlerin atıldığı yerde durur. Asıl dosya hâlâ
  duruyorsa onun yerine o dosyayı açın.
- Adaylar kesin bilgiyle değil, bir puana göre sıralanır: Kısa bir metin — bir iki sözcük — birkaç dilde birer sözcük
  olarak okunabilir ve doğru aday ancak doğru özgün dil seçildiğinde başa gelebilir.
- Bozulma en fazla üç kez geri çevrilir.
- Yalnızca karakter kümeleri geri çevrilir. Başka yollarla kaçış uygulanmış metinler — HTML varlıkları, yüzde kodlaması,
  Base64, `\u` kaçışları — çözülmez.
- Tarayıcılar okumadığı için UTF-32, UTF-7 ve EBCDIC okunmaz; tarayıcıların yaptığı gibi ISO-8859-1, Windows-1252 olarak
  ve gb18030, GBK olarak okunur.
- Dosyalar yalnızca UTF-8 olarak kaydedilir; eski bir karakter kümesiyle kaydetme sunulmaz. 10 MB'tan büyük dosyalar
  açılmaz ve ön izleme ilk 20.000 karakteri gösterir (indirilen dosyada tamamı vardır).
- Bir zip dosyasının içindeki adlar metin olarak yapıştırıldığında düzeltilir; zip dosyalarının kendisi açılmaz.

## Lisans

MIT — bkz. [LICENSE](../LICENSE). `src/domain/hangul.ts` ve `src/domain/han.ts` içindeki Hangul hecelerinin ve Çin
karakterlerinin sıraları: CC BY-SA 4.0 — [licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt)
dosyasına bakın. Derleme sırasında yazılan `THIRD_PARTY_LICENSES.txt` dosyasında Svelte'in, Unicode'un IBM437 tablosunun
ve bu sıraların lisansları yer alır. En üstteki simge: CC BY-SA 4.0 —
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt) dosyasına bakın.
