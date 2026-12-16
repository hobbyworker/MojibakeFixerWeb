import type { Explanation } from "./table";

export const tr: Explanation = {
    list: "Rehber konuları",
    topics: {
        why: {
            title: "Karakterler neden bozulur",
            summary: "Aynı baytlar başka bir kuralla okununca",
            blocks: [
                {
                    p: "Bilgisayarlar metni bayt olarak, yani 0 ile 255 arasındaki sayılar olarak saklar. Hangi baytın hangi karakter olduğunu belirleyen kurala karakter kümesi (kodlama) denir: UTF-8, EUC-KR, Shift_JIS, Windows-1252 ve diğerleri.",
                },
                {
                    p: "Metni açan program, metni kaydedenden farklı bir karakter kümesi kullanırsa aynı baytlar başka karakterler olarak okunur. Bu şekilde bozulan metne, Japonca 文字化け sözcüğünden gelen mojibake adı verilir.",
                },
                { examples: "Örnek" },
                {
                    p: "UTF-8 ile kaydedilen “café” sözcüğündeki é iki bayt olur. Her baytı bir karakter olarak okuyan Windows-1252 ile açılınca bu iki bayt iki karaktere dönüşür: “Ã©”.",
                },
                {
                    p: "Bozuk metin çoğu zaman geri çevrilebilir: baytlar, metnin yanlışlıkla okunduğu karakter kümesiyle yeniden oluşturulur, sonra metnin yazıldığı karakter kümesiyle okunur. Ancak okuma sırasında atılan baytlar geri gelmez — bkz. “Geri getirilemeyen metin”.",
                },
            ],
        },
        shapes: {
            title: "Bozulmanın şeklinden nedeni bulmak",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "Bozuk metnin görünüşü, nasıl bozulduğuna dair ipucu verir. Aşağıdaki bozuk şekiller, bu tarayıcının şu anda okuduğu hâlleridir. Birini “Metni düzelt” sekmesinde geri çevirmek için “Dene” düğmesine basın.",
                },
                { examples: "Şekiller ve nedenleri" },
                {
                    p: "Birbirine benzeyen şekillerin nedenleri farklı olabilir. “Metni düzelt” sekmesi bütün karakter kümesi çiftlerini dener, aynı metni veren çiftleri gruplar ve en yaygın olanı neden olarak gösterir.",
                },
            ],
        },
        lost: {
            title: "Geri getirilemeyen metin",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD), okunamayan baytların yerine konan karakterdir. Bu sırada asıl baytlar atılır; bu yüzden orada ne olduğu hiçbir yolla geri getirilemez.",
                },
                { examples: "Örnekler" },
                {
                    list: [
                        "EUC-KR, Shift_JIS veya GBK ile yazılıp UTF-8 olarak okunan metin neredeyse tamamen � karakterlerinden oluşur.",
                        "占쏙옙, 锟斤拷 ve 鐃緒申, içinde � bulunan metnin UTF-8 olarak kaydedilip EUC-KR, GBK veya EUC-JP olarak okunmuş hâlidir. Asıl karakterler bundan önce kaybolmuştu.",
                        "??? — metin kaydedilirken karakter kümesinde olmayan karakterler soru işaretine dönüşmüştür. Geriye yalnızca soru işaretleri kaldığı için asıllarını bilmek mümkün değildir.",
                        "UTF-8 metnin EUC-KR olarak okunması gibi, metnin yalnızca bir kısmı � olduysa yalnızca geri kalanı geri gelir.",
                    ],
                },
                {
                    p: "Asıl dosya hâlâ elinizdeyse onu “Metni düzelt” sekmesinde açın. Dosyanın baytları bozulmamıştır; doğru karakter kümesiyle okununca eksiksiz geri gelir.",
                },
            ],
        },
        prevent: {
            title: "Metnin bozulmasını önlemek",
            summary: "UTF-8 olarak kaydetmek · Excel'de CSV",
            blocks: [
                {
                    list: [
                        "Metinleri ve dosyaları UTF-8 olarak kaydedin. Bugün kullanılan neredeyse her program ve web sayfası varsayılan olarak UTF-8 okur.",
                        "UTF-8 bir CSV dosyası Excel'de bozuk görünüyorsa başına BOM ekleyerek kaydedin — Excel, BOM içeren UTF-8 CSV dosyasını olduğu gibi açar. CSV dosyasını “Metni düzelt” sekmesinde açıp indirirseniz BOM eklenir.",
                        'Web sayfasının karakter kümesini <meta charset="utf-8"> ile belirtin.',
                        "Eski karakter kümeleriyle (EUC-KR, Shift_JIS…) kaydedilmiş dosyaları “Metni düzelt” sekmesinde UTF-8'e dönüştürün; bir daha bozulmazlar.",
                        "Mac'te oluşturulan bir dosya adı başka bir yerde ㅎㅏㄴㄱㅡㄹ gibi görünüyorsa bozuk değildir — harfleri ayrıştırılmış olarak saklanmıştır. Harfleri birleştirmek için adı “Metni düzelt” sekmesine yapıştırın.",
                    ],
                },
            ],
        },
        how: {
            title: "Bu araç ne yapar",
            summary: "Bütün çiftleri okur, puana göre sıralar",
            blocks: [
                {
                    p: "Yapıştırılan metni, okunmuş olabileceği {read} karakter kümesinin her birinin baytlarına geri çevirir ve bu baytları, yazılmış olabilecekleri {written} karakter kümesinin her biriyle yeniden okur: tarayıcıların okuduğu bütün karakter kümeleri ve zip dosya adlarının yazıldığı IBM437.",
                },
                {
                    p: "Her okuma, gerçek bir yazıya ne kadar benzediğine göre puan alır — bir sözcüğün içinde harf türü değişiyor mu, harfler seçilen dile mi ait, yalnızca bozuk metinde görülen karakter dizileri var mı, kaç karakter kaybolmuş — ve okumalar sıralanır. Puanlar gösterilmez; ilk aday ancak diğerlerinin açıkça önündeyse “En olası” diye işaretlenir.",
                },
                {
                    list: [
                        "İki ya da üç kez bozulmuş metin katman katman çözülür.",
                        "Bozuk metin kopyalanırken düşen görünmez karakterler, boşluğa dönüşen karakterler ve ISO-2022-JP'nin eksik kaçış karakterleri geri eklenir.",
                        "Aynı karaktere birden fazla bayt dizisinin karşılık geldiği karakter kümelerinde (Shift_JIS, Big5…) her dizi denenir.",
                        "Ayrıştırılmış olarak saklanan harfler (NFD) birleştirilir.",
                        "Bozuk olmayan metin olduğu gibi bırakılır ve “Bu metin bozuk görünmüyor.” iletisi gösterilir.",
                    ],
                },
                {
                    p: "Metniniz ve dosyalarınız yalnızca bu cihazda işlenir. Hiçbir şey bir yere gönderilmez veya bu cihazda saklanmaz. Saklanan tek şey ayarlarınızdır: özgün dil, BOM ve son sekme.",
                },
            ],
        },
    },
    shapes: {
        accent: "Latin harfinden önce Ã veya Â — aksanlı Avrupa dilleri",
        korean: "ì, ë, í ve simgelerle karışık Latin harfleri — Korece",
        japanese: "æ, ã, è ve simgelerle karışık Latin harfleri — Japonca veya Çince",
        russian: "Sırayla gelen Ð ve Ñ — Rusça gibi Kiril alfabesi",
        "korean-legacy": "Kısa Latin harf ve simge dizileri (Ç, Ñ, ±, Û) — eski bir karakter kümesinde Korece",
        "japanese-legacy":
            "Tırnak işaretleri ve simgelerle karışık Latin harfleri — eski bir karakter kümesinde Japonca",
        "russian-legacy": "Yalnızca aksanlı küçük Latin harfleri — eski bir karakter kümesinde Rusça",
        "japanese-sjis": "縺 ve 繧 gibi nadir kanjiler ve yarım genişlikte kana — UTF-8 Japonca",
        "chinese-gbk": "Anlamsız Çince karakterler ve kana — UTF-8 Çince",
        "korean-euckr": "� ile karışık tuhaf hanja ve Hangul — UTF-8 Korece, kısmen geri gelir",
        "lost-utf8": "Neredeyse tamamı � — UTF-8 olarak okunan eski karakter kümesi metni",
        "lost-pair": "占쏙옙 — zaten kaybolmuş karakterlerin yeniden kaydedilmesi",
    },
    original: "Asıl metin",
    garbled: "Bozuk hâli",
    cause: "Neden",
    tryIt: "Dene",
};
