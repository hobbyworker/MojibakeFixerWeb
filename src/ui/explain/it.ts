import type { Explanation } from "./table";

export const it: Explanation = {
    list: "Argomenti della guida",
    topics: {
        why: {
            title: "Perché il testo diventa illeggibile",
            summary: "Gli stessi byte letti con un'altra regola",
            blocks: [
                {
                    p: "I computer memorizzano il testo come byte, cioè numeri da 0 a 255. La regola che stabilisce quali byte corrispondono a quale carattere è un set di caratteri (una codifica): UTF-8, EUC-KR, Shift_JIS, Windows-1252 e altri.",
                },
                {
                    p: "Quando il programma che apre un testo usa un set di caratteri diverso da quello con cui il testo è stato salvato, gli stessi byte vengono letti come caratteri diversi. Il testo reso illeggibile in questo modo si chiama mojibake, dal giapponese 文字化け.",
                },
                { examples: "Esempio" },
                {
                    p: "Salvata in UTF-8, la é di «café» diventa due byte. Aperti in Windows-1252, che legge un carattere per byte, quei due byte diventano due caratteri: «Ã©».",
                },
                {
                    p: "Di solito il testo illeggibile si può ripristinare: si ricreano i byte con il set di caratteri con cui è stato letto per errore, poi li si legge nel set di caratteri in cui è stato scritto. I byte scartati durante la lettura però non tornano: vedi «Testo che non si può ripristinare».",
                },
            ],
        },
        shapes: {
            title: "Capire la causa dall'aspetto",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "L'aspetto del testo illeggibile fa capire come si è prodotto. Gli esempi qui sotto sono ciò che questo browser legge in questo momento. Premi «Prova» per ripristinarne uno nella scheda «Ripristina testo».",
                },
                { examples: "Aspetti e cause" },
                {
                    p: "Aspetti simili possono avere cause diverse. La scheda «Ripristina testo» prova ogni coppia di set di caratteri, raggruppa le coppie che danno lo stesso testo e mostra come causa quella più comune.",
                },
            ],
        },
        lost: {
            title: "Testo che non si può ripristinare",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD) è il carattere inserito al posto dei byte che non si potevano leggere. In quel momento i byte originali vengono scartati, quindi ciò che c'era non può tornare in nessun modo.",
                },
                { examples: "Esempi" },
                {
                    list: [
                        "Un testo scritto in EUC-KR, Shift_JIS o GBK e letto come UTF-8 diventa quasi tutto �.",
                        "占쏙옙, 锟斤拷 e 鐃緒申 sono testo contenente � salvato in UTF-8 e letto come EUC-KR, GBK o EUC-JP. I caratteri originali erano già persi prima.",
                        "??? — i caratteri che mancavano nel set di caratteri sono diventati punti interrogativi quando il testo è stato salvato. Restano solo i punti interrogativi, quindi non si può sapere quali fossero gli originali.",
                        "Quando solo una parte del testo è diventata �, come con UTF-8 letto come EUC-KR, torna solo il resto.",
                    ],
                },
                {
                    p: "Se hai ancora il file originale, aprilo nella scheda «Ripristina testo». I suoi byte sono intatti, quindi letto con il set di caratteri giusto torna per intero.",
                },
            ],
        },
        prevent: {
            title: "Evitare che il testo diventi illeggibile",
            summary: "Salvare in UTF-8 · CSV in Excel",
            blocks: [
                {
                    list: [
                        "Salva testi e file in UTF-8. Quasi tutti i programmi e le pagine web usati oggi leggono UTF-8 per impostazione predefinita.",
                        "Se un CSV in UTF-8 appare illeggibile in Excel, salvalo con un BOM all'inizio: Excel apre correttamente un CSV in UTF-8 con BOM. Apri il CSV nella scheda «Ripristina testo» e scaricalo, e il BOM viene aggiunto.",
                        'Dichiara il set di caratteri di una pagina web con <meta charset="utf-8">.',
                        "Converti in UTF-8 nella scheda «Ripristina testo» i file salvati in vecchi set di caratteri (EUC-KR, Shift_JIS…), e non diventeranno più illeggibili.",
                        "Un nome di file creato su un Mac che altrove appare come ㅎㅏㄴㄱㅡㄹ non è illeggibile: le sue lettere sono state salvate scomposte. Incollalo nella scheda «Ripristina testo» per ricomporle.",
                    ],
                },
            ],
        },
        how: {
            title: "Cosa fa questo strumento",
            summary: "Legge ogni coppia e ordina per punteggio",
            blocks: [
                {
                    p: "Riporta il testo incollato ai byte di ciascuno dei {read} set di caratteri con cui può essere stato letto, e rilegge quei byte in ciascuno dei {written} set di caratteri in cui possono essere stati scritti: tutti i set di caratteri che i browser leggono, più IBM437, in cui erano scritti i nomi dei file negli archivi zip.",
                },
                {
                    p: "Ogni lettura riceve un punteggio in base a quanto somiglia a un testo vero (se il tipo di lettera cambia all'interno di una parola, se le lettere appartengono alla lingua scelta, se compaiono sequenze di caratteri che si vedono solo nel testo illeggibile, quanti caratteri sono andati persi) e le letture vengono ordinate. I punteggi non vengono mostrati; il primo candidato è chiamato «Più probabile» solo quando è nettamente davanti agli altri.",
                },
                {
                    list: [
                        "Il testo reso illeggibile due o tre volte viene ripristinato un livello alla volta.",
                        "Vengono reinseriti i caratteri invisibili che si perdono quando si copia un testo illeggibile, i caratteri diventati spazi e i caratteri di escape mancanti di ISO-2022-JP.",
                        "Nei set di caratteri in cui più di una sequenza di byte si legge come lo stesso carattere (Shift_JIS, Big5…), si prova ogni sequenza.",
                        "Le lettere salvate scomposte (NFD) vengono ricomposte.",
                        "Un testo che non è illeggibile resta com'è, con il messaggio «Questo testo non sembra avere caratteri illeggibili.»",
                    ],
                },
                {
                    p: "Testo e file vengono elaborati solo su questo dispositivo. Niente viene inviato da nessuna parte né conservato su questo dispositivo. Vengono conservate solo le impostazioni: la lingua originale, il BOM e l'ultima scheda aperta.",
                },
            ],
        },
    },
    shapes: {
        accent: "Ã o Â prima di una lettera latina — lingue europee con accenti",
        korean: "Lettere latine con ì, ë, í e simboli — coreano",
        japanese: "Lettere latine con æ, ã, è e simboli — giapponese o cinese",
        russian: "Ð e Ñ che si alternano — cirillico, come il russo",
        "korean-legacy":
            "Brevi sequenze di lettere latine e simboli (Ç, Ñ, ±, Û) — coreano in un vecchio set di caratteri",
        "japanese-legacy": "Lettere latine con virgolette e simboli — giapponese in un vecchio set di caratteri",
        "russian-legacy": "Solo lettere latine minuscole accentate — russo in un vecchio set di caratteri",
        "japanese-sjis": "Kanji rari come 縺 e 繧 con kana a mezza larghezza — giapponese in UTF-8",
        "chinese-gbk": "Caratteri cinesi e kana senza senso — cinese in UTF-8",
        "korean-euckr": "Hanja e hangul strani misti a � — coreano in UTF-8, recuperabile in parte",
        "lost-utf8": "Quasi tutto � — testo in un vecchio set di caratteri letto come UTF-8",
        "lost-pair": "占쏙옙 — caratteri già persi, salvati di nuovo",
    },
    original: "Originale",
    garbled: "Illeggibile",
    cause: "Causa",
    tryIt: "Prova",
};
