import type { Explanation } from "./table";

export const sv: Explanation = {
    list: "Ämnen i guiden",
    topics: {
        why: {
            title: "Varför det blir konstiga tecken",
            summary: "Samma byte lästa med en annan regel",
            blocks: [
                {
                    p: "Datorer lagrar text som byte — tal från 0 till 255. Regeln för vilka byte som står för vilket tecken kallas teckenuppsättning (teckenkodning): UTF-8, EUC-KR, Shift_JIS, Windows-1252 med flera.",
                },
                {
                    p: "När programmet som öppnar en text använder en annan teckenuppsättning än det som sparade den, läses samma byte som andra tecken. Det kallas mojibake, efter japanskans 文字化け — på svenska oftast bara konstiga tecken.",
                },
                { examples: "Exempel" },
                {
                    p: "Sparat i UTF-8 blir é i ”café” två byte. Öppnat i Windows-1252, som läser ett tecken per byte, blir de två bytena två tecken: ”Ã©”.",
                },
                {
                    p: "Konstiga tecken går oftast att återställa: gör om texten till byte igen med teckenuppsättningen den felaktigt lästes som, och läs sedan bytena i den teckenuppsättning den skrevs i. Byte som kastas bort vid läsningen kommer dock inte tillbaka — se ”Text som inte går att få tillbaka”.",
                },
            ],
        },
        shapes: {
            title: "Hitta orsaken utifrån utseendet",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "Hur de konstiga tecknen ser ut ger en ledtråd om vad som hände. Tecknen nedan är det som den här webbläsaren läser just nu. Tryck på ”Prova” för att återställa ett exempel på fliken ”Fixa text”.",
                },
                { examples: "Utseenden och orsaker" },
                {
                    p: "Tecken som ser likadana ut kan ha olika orsaker. Fliken ”Fixa text” prövar varje par av teckenuppsättningar, grupperar de par som ger samma text och visar det vanligaste som orsak.",
                },
            ],
        },
        lost: {
            title: "Text som inte går att få tillbaka",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD) är tecknet som sätts in i stället för byte som inte kunde läsas. De ursprungliga bytena kastas då bort, så det som stod där kan inte återställas på något sätt.",
                },
                { examples: "Exempel" },
                {
                    list: [
                        "Text skriven i EUC-KR, Shift_JIS eller GBK och läst som UTF-8 blir nästan helt och hållet �.",
                        "占쏙옙, 锟斤拷 och 鐃緒申 är text med � som har sparats som UTF-8 och lästs som EUC-KR, GBK eller EUC-JP. De ursprungliga tecknen var borta redan innan dess.",
                        "??? — tecken som teckenuppsättningen saknade blev frågetecken när texten sparades. Bara frågetecknen finns kvar, så det går inte att veta vad som stod där.",
                        "När bara en del av en text blev �, som när UTF-8 läses som EUC-KR, kommer bara resten tillbaka.",
                    ],
                },
                {
                    p: "Om du fortfarande har originalfilen kan du öppna den på fliken ”Fixa text”. Dess byte är orörda, så läst i rätt teckenuppsättning kommer den tillbaka helt.",
                },
            ],
        },
        prevent: {
            title: "Så slipper du konstiga tecken",
            summary: "Spara som UTF-8 · CSV i Excel",
            blocks: [
                {
                    list: [
                        "Spara text och filer som UTF-8. Nästan alla program och webbsidor som används i dag läser UTF-8 som standard.",
                        "Om en UTF-8-CSV får konstiga tecken i Excel, spara den med en BOM i början — Excel öppnar en UTF-8-CSV med BOM som den är. Öppna CSV-filen på fliken ”Fixa text” och ladda ned den, så läggs BOM till.",
                        'Ange en webbsidas teckenuppsättning med <meta charset="utf-8">.',
                        "Konvertera filer som sparats i gamla teckenuppsättningar (EUC-KR, Shift_JIS…) till UTF-8 på fliken ”Fixa text”, så får de inte konstiga tecken igen.",
                        "Ett filnamn som skapats på en Mac och visas som ㅎㅏㄴㄱㅡㄹ någon annanstans har inga konstiga tecken — bokstäverna har bara lagrats isärtagna. Klistra in det på fliken ”Fixa text” så sätts de ihop.",
                    ],
                },
            ],
        },
        how: {
            title: "Vad verktyget gör",
            summary: "Läser varje par, rangordnar efter poäng",
            blocks: [
                {
                    p: "Den inklistrade texten görs om till byte i var och en av de {read} teckenuppsättningar den kan ha lästs som, och bytena läses igen i var och en av de {written} teckenuppsättningar de kan ha skrivits i: alla teckenuppsättningar som webbläsare läser, plus IBM437, som filnamn i zip-filer skrevs i.",
                },
                {
                    p: "Varje tolkning får poäng efter hur mycket den liknar riktig text — om sortens bokstäver byts mitt i ett ord, om bokstäverna hör till det valda språket, om det finns teckenföljder som bara förekommer bland konstiga tecken, hur många tecken som gått förlorade — och tolkningarna rangordnas. Poängen visas inte; det första förslaget kallas ”Mest sannolik” bara när det ligger klart före de andra.",
                },
                {
                    list: [
                        "Text som förvanskats två eller tre gånger återställs ett lager i taget.",
                        "Osynliga tecken som faller bort när konstiga tecken kopieras, tecken som blivit mellanslag och de escape-tecken som saknas i ISO-2022-JP sätts tillbaka.",
                        "I teckenuppsättningar där mer än en bytesekvens läses som samma tecken (Shift_JIS, Big5…) prövas varje sekvens.",
                        "Bokstäver som lagrats isärtagna (NFD) sätts ihop.",
                        "Text utan konstiga tecken lämnas som den är, med ”Den här texten verkar inte ha konstiga tecken.”",
                    ],
                },
                {
                    p: "Din text och dina filer hanteras bara på den här enheten. Inget skickas någonstans eller sparas på enheten. Det enda som sparas är dina inställningar: ursprungligt språk, BOM och senaste flik.",
                },
            ],
        },
    },
    shapes: {
        accent: "Ã eller Â före en latinsk bokstav — europeiska språk med accenter",
        korean: "Latinska bokstäver med ì, ë, í och symboler — koreanska",
        japanese: "Latinska bokstäver med æ, ã, è och symboler — japanska eller kinesiska",
        russian: "Ð och Ñ omväxlande — kyrilliska, som ryska",
        "korean-legacy":
            "Korta följder av latinska bokstäver och symboler (Ç, Ñ, ±, Û) — koreanska i en gammal teckenuppsättning",
        "japanese-legacy": "Latinska bokstäver med citattecken och symboler — japanska i en gammal teckenuppsättning",
        "russian-legacy": "Bara små latinska bokstäver med accenter — ryska i en gammal teckenuppsättning",
        "japanese-sjis": "Ovanliga kanji som 縺 och 繧 med halvbreda kana — japanska i UTF-8",
        "chinese-gbk": "Kinesiska tecken och kana utan mening — kinesiska i UTF-8",
        "korean-euckr": "Främmande hanja och hangul blandat med � — koreanska i UTF-8, kommer delvis tillbaka",
        "lost-utf8": "Nästan bara � — text i en gammal teckenuppsättning läst som UTF-8",
        "lost-pair": "占쏙옙 — tecken som redan gått förlorade, sparade igen",
    },
    original: "Original",
    garbled: "Konstiga tecken",
    cause: "Orsak",
    tryIt: "Prova",
};
