import type { Explanation } from "./table";

export const id: Explanation = {
    list: "Topik panduan",
    topics: {
        why: {
            title: "Mengapa teks bisa rusak",
            summary: "Byte yang sama dibaca dengan aturan lain",
            blocks: [
                {
                    p: "Komputer menyimpan teks sebagai byte — angka dari 0 sampai 255. Aturan yang menentukan byte mana mewakili karakter apa disebut set karakter (pengodean): UTF-8, EUC-KR, Shift_JIS, Windows-1252, dan lainnya.",
                },
                {
                    p: "Jika program yang membuka teks memakai set karakter yang berbeda dari yang dipakai saat menyimpannya, byte yang sama terbaca sebagai karakter yang berbeda. Teks yang rusak seperti ini disebut mojibake, dari bahasa Jepang 文字化け.",
                },
                { examples: "Contoh" },
                {
                    p: "Jika disimpan dalam UTF-8, huruf é pada “café” menjadi dua byte. Jika dibuka dengan Windows-1252, yang membaca satu karakter per byte, kedua byte itu menjadi dua karakter: “Ã©”.",
                },
                {
                    p: "Teks rusak biasanya dapat dipulihkan: buat ulang byte-nya dengan set karakter yang keliru dipakai untuk membacanya, lalu baca byte itu dengan set karakter yang dipakai untuk menulisnya. Namun, byte yang dibuang saat dibaca tidak dapat kembali — lihat “Teks yang tidak dapat dipulihkan”.",
                },
            ],
        },
        shapes: {
            title: "Menebak penyebab dari bentuknya",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "Bentuk teks rusak memberi petunjuk tentang cara teks itu rusak. Bentuk rusak di bawah ini dibaca langsung oleh browser ini saat ini juga. Tekan “Coba” untuk memulihkannya di tab “Perbaiki teks”.",
                },
                { examples: "Bentuk dan penyebab" },
                {
                    p: "Bentuk yang mirip bisa punya penyebab yang berbeda. Tab “Perbaiki teks” mencoba semua kombinasi set karakter, mengelompokkan kombinasi yang menghasilkan teks yang sama, dan menampilkan yang paling umum sebagai penyebab.",
                },
            ],
        },
        lost: {
            title: "Teks yang tidak dapat dipulihkan",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD) adalah karakter yang dipasang sebagai pengganti byte yang tidak dapat dibaca. Saat itu byte aslinya dibuang, jadi karakter yang semula ada di sana tidak dapat kembali dengan cara apa pun.",
                },
                { examples: "Contoh" },
                {
                    list: [
                        "Teks yang ditulis dalam EUC-KR, Shift_JIS, atau GBK lalu dibaca sebagai UTF-8 hampir seluruhnya berubah menjadi �.",
                        "占쏙옙, 锟斤拷, dan 鐃緒申 adalah teks berisi � yang disimpan sebagai UTF-8 lalu dibaca sebagai EUC-KR, GBK, atau EUC-JP. Karakter aslinya sudah hilang sebelum itu.",
                        "??? — karakter yang tidak ada di set karakter berubah menjadi tanda tanya saat teks disimpan. Yang tersisa hanya tanda tanya, jadi karakter aslinya tidak dapat diketahui.",
                        "Jika hanya sebagian teks yang menjadi �, seperti UTF-8 yang dibaca sebagai EUC-KR, hanya sisanya yang dapat dipulihkan.",
                    ],
                },
                {
                    p: "Jika Anda masih memiliki file aslinya, buka di tab “Perbaiki teks”. Byte-nya masih utuh, jadi jika dibaca dengan set karakter yang benar, teksnya kembali seluruhnya.",
                },
            ],
        },
        prevent: {
            title: "Mencegah teks rusak",
            summary: "Menyimpan sebagai UTF-8 · CSV di Excel",
            blocks: [
                {
                    list: [
                        "Simpan teks dan file sebagai UTF-8. Hampir semua program dan halaman web saat ini membaca UTF-8 secara default.",
                        "Jika CSV UTF-8 tampak rusak di Excel, simpan dengan BOM di awalnya — Excel membuka CSV UTF-8 yang memiliki BOM dengan benar. Buka CSV di tab “Perbaiki teks” lalu unduh, dan BOM akan ditambahkan.",
                        'Nyatakan set karakter halaman web dengan <meta charset="utf-8">.',
                        "Konversikan file yang disimpan dalam set karakter lama (EUC-KR, Shift_JIS…) ke UTF-8 di tab “Perbaiki teks”, dan file itu tidak akan rusak lagi.",
                        "Nama file yang dibuat di Mac lalu tampil di tempat lain sebagai ㅎㅏㄴㄱㅡㄹ tidak rusak — hurufnya disimpan dalam bentuk terurai. Tempel di tab “Perbaiki teks” untuk menyatukannya.",
                    ],
                },
            ],
        },
        how: {
            title: "Cara kerja alat ini",
            summary: "Coba setiap kombinasi, urutkan menurut skor",
            blocks: [
                {
                    p: "Alat ini mengubah teks yang ditempel kembali menjadi byte dari masing-masing {read} set karakter yang mungkin dipakai untuk membacanya, lalu membaca ulang byte itu dengan masing-masing {written} set karakter yang mungkin dipakai untuk menulisnya: semua set karakter yang dibaca browser, ditambah IBM437, yang dulu dipakai untuk nama file zip.",
                },
                {
                    p: "Setiap hasil pembacaan diberi skor menurut seberapa mirip dengan tulisan sungguhan — apakah aksara berganti di tengah kata, apakah hurufnya milik bahasa yang dipilih, apakah ada rangkaian karakter yang hanya muncul di teks rusak, berapa karakter yang hilang — lalu diurutkan. Skor tidak ditampilkan; hasil pertama disebut “Paling mungkin” hanya jika jelas lebih unggul dari yang lain.",
                },
                {
                    list: [
                        "Teks yang rusak dua atau tiga kali diurai lapis demi lapis.",
                        "Karakter tak terlihat yang hilang saat teks rusak disalin, karakter yang berubah menjadi spasi, dan karakter escape ISO-2022-JP yang hilang akan dikembalikan.",
                        "Pada set karakter yang memiliki lebih dari satu urutan byte untuk karakter yang sama (Shift_JIS, Big5…), setiap urutan dicoba.",
                        "Huruf yang disimpan terurai (NFD) disatukan.",
                        "Teks yang tidak rusak dibiarkan apa adanya, dengan pesan “Teks ini tampaknya tidak rusak.”",
                    ],
                },
                {
                    p: "Teks dan file Anda hanya diproses di perangkat ini. Tidak ada yang dikirim ke mana pun atau disimpan di perangkat ini. Yang disimpan hanya pengaturan Anda: bahasa asli, BOM, dan tab terakhir.",
                },
            ],
        },
    },
    shapes: {
        accent: "Ã atau Â di depan huruf Latin — bahasa Eropa yang memakai aksen",
        korean: "Huruf Latin dengan ì, ë, í, dan simbol — bahasa Korea",
        japanese: "Huruf Latin dengan æ, ã, è, dan simbol — bahasa Jepang atau Tionghoa",
        russian: "Ð dan Ñ bergantian — aksara Sirilik, seperti bahasa Rusia",
        "korean-legacy": "Rangkaian pendek huruf Latin dan simbol (Ç, Ñ, ±, Û) — bahasa Korea dalam set karakter lama",
        "japanese-legacy": "Huruf Latin dengan tanda kutip dan simbol — bahasa Jepang dalam set karakter lama",
        "russian-legacy": "Hanya huruf kecil Latin beraksen — bahasa Rusia dalam set karakter lama",
        "japanese-sjis": "Kanji langka seperti 縺 dan 繧 dengan kana setengah lebar — bahasa Jepang dalam UTF-8",
        "chinese-gbk": "Aksara Tionghoa dan kana yang tidak bermakna — bahasa Tionghoa dalam UTF-8",
        "korean-euckr":
            "Hanja dan Hangul aneh bercampur dengan � — bahasa Korea dalam UTF-8, sebagian dapat dipulihkan",
        "lost-utf8": "Hampir semuanya � — teks set karakter lama yang dibaca sebagai UTF-8",
        "lost-pair": "占쏙옙 — karakter yang sudah hilang, disimpan lagi",
    },
    original: "Asli",
    garbled: "Rusak",
    cause: "Penyebab",
    tryIt: "Coba",
};
