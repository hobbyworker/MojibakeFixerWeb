import type { Explanation } from "./table";

export const nl: Explanation = {
    list: "Onderwerpen van de uitleg",
    topics: {
        why: {
            title: "Waarom er vreemde tekens in tekst komen",
            summary: "Dezelfde bytes volgens een andere regel gelezen",
            blocks: [
                {
                    p: "Computers slaan tekst op als bytes — getallen van 0 tot 255. De regel die zegt welke bytes voor welk teken staan, is een tekenset (een codering): UTF-8, EUC-KR, Shift_JIS, Windows-1252 en andere.",
                },
                {
                    p: "Gebruikt het programma dat een tekst opent een andere tekenset dan het programma dat hem heeft opgeslagen, dan worden dezelfde bytes als andere tekens gelezen. Tekst die zo verminkt is, heet mojibake, naar het Japanse 文字化け.",
                },
                { examples: "Voorbeeld" },
                {
                    p: "Opgeslagen in UTF-8 wordt de é van ‘café’ twee bytes. Geopend in Windows-1252, dat één teken per byte leest, worden die twee bytes twee tekens: ‘Ã©’.",
                },
                {
                    p: "Verminkte tekst is meestal te herstellen: maak de bytes opnieuw met de tekenset waarin de tekst ten onrechte is gelezen, en lees ze dan in de tekenset waarin hij is geschreven. Bytes die bij het lezen zijn weggegooid, komen echter niet terug — zie ‘Tekst die niet te herstellen is’.",
                },
            ],
        },
        shapes: {
            title: "De oorzaak herkennen aan het patroon",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "Het patroon van de vreemde tekens verraadt hoe de tekst verminkt is. De patronen hieronder zijn wat deze browser op dit moment leest. Klik op ‘Probeer het’ om er een te herstellen op het tabblad ‘Tekst herstellen’.",
                },
                { examples: "Patronen en oorzaken" },
                {
                    p: "Patronen die op elkaar lijken, kunnen verschillende oorzaken hebben. Het tabblad ‘Tekst herstellen’ probeert elk paar tekensets, voegt de paren die dezelfde tekst opleveren samen en toont het meest voorkomende als oorzaak.",
                },
            ],
        },
        lost: {
            title: "Tekst die niet te herstellen is",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD) is het teken dat wordt ingevoegd op de plaats van bytes die niet gelezen konden worden. De oorspronkelijke bytes worden dan weggegooid, dus wat er stond, komt op geen enkele manier terug.",
                },
                { examples: "Voorbeelden" },
                {
                    list: [
                        "Tekst die in EUC-KR, Shift_JIS of GBK is geschreven en als UTF-8 is gelezen, wordt bijna helemaal �.",
                        "占쏙옙, 锟斤拷 en 鐃緒申 zijn tekst met � die als UTF-8 is opgeslagen en als EUC-KR, GBK of EUC-JP is gelezen. De oorspronkelijke tekens waren daarvoor al verdwenen.",
                        "??? — tekens die niet in de tekenset zaten, werden bij het opslaan vraagtekens. Alleen de vraagtekens zijn over, dus de oorspronkelijke tekens zijn niet te achterhalen.",
                        "Werd maar een deel van een tekst �, zoals bij UTF-8 die als EUC-KR is gelezen, dan komt alleen de rest terug.",
                    ],
                },
                {
                    p: "Heb je het oorspronkelijke bestand nog, open het dan op het tabblad ‘Tekst herstellen’. De bytes zijn onaangeroerd, dus in de juiste tekenset gelezen komt het volledig terug.",
                },
            ],
        },
        prevent: {
            title: "Vreemde tekens voorkomen",
            summary: "Opslaan als UTF-8 · CSV in Excel",
            blocks: [
                {
                    list: [
                        "Sla tekst en bestanden op als UTF-8. Bijna alle programma's en webpagina's van nu lezen standaard UTF-8.",
                        "Toont Excel vreemde tekens in een UTF-8-CSV, sla die dan op met een BOM aan het begin — Excel opent een UTF-8-CSV met BOM meteen goed. Open de CSV op het tabblad ‘Tekst herstellen’ en download hem, dan wordt de BOM toegevoegd.",
                        'Geef de tekenset van een webpagina aan met <meta charset="utf-8">.',
                        "Zet bestanden in oude tekensets (EUC-KR, Shift_JIS…) op het tabblad ‘Tekst herstellen’ om naar UTF-8, dan krijgen ze geen vreemde tekens meer.",
                        "Een bestandsnaam die op een Mac is gemaakt en elders verschijnt als ㅎㅏㄴㄱㅡㄹ, is niet verminkt — de letters zijn uit elkaar gehaald opgeslagen. Plak hem op het tabblad ‘Tekst herstellen’ om ze samen te voegen.",
                    ],
                },
            ],
        },
        how: {
            title: "Wat deze tool doet",
            summary: "Elk paar lezen, op score rangschikken",
            blocks: [
                {
                    p: "De tool zet de geplakte tekst terug naar de bytes van elk van de {read} tekensets waarin hij gelezen kan zijn, en leest die bytes opnieuw in elk van de {written} tekensets waarin ze geschreven kunnen zijn: alle tekensets die browsers lezen, plus IBM437, waarin de namen van bestanden in zip-archieven werden geschreven.",
                },
                {
                    p: "Elke lezing krijgt een score voor hoeveel ze op echte tekst lijkt — of het soort letter binnen een woord wisselt, of de letters bij de gekozen taal horen, of er reeksen tekens in staan die alleen in verminkte tekst voorkomen, hoeveel tekens verloren zijn gegaan — en de lezingen worden gerangschikt. Scores worden niet getoond; het eerste resultaat heet alleen ‘Meest waarschijnlijk’ als het duidelijk voorligt op de andere.",
                },
                {
                    list: [
                        "Tekst die twee of drie keer verminkt is, wordt laag voor laag hersteld.",
                        "Onzichtbare tekens die wegvallen bij het kopiëren van verminkte tekst, tekens die spaties zijn geworden en de ontbrekende escapetekens van ISO-2022-JP worden teruggezet.",
                        "In tekensets waarin meer dan één reeks bytes als hetzelfde teken wordt gelezen (Shift_JIS, Big5…), wordt elke reeks geprobeerd.",
                        "Letters die uit elkaar gehaald zijn opgeslagen (NFD), worden samengevoegd.",
                        "Tekst zonder vreemde tekens blijft zoals hij is, met ‘Deze tekst lijkt geen vreemde tekens te bevatten.’",
                    ],
                },
                {
                    p: "Je tekst en bestanden worden alleen op dit apparaat verwerkt. Er wordt niets verstuurd en niets op dit apparaat bewaard. Alleen je instellingen blijven bewaard: de oorspronkelijke taal, de BOM en het laatste tabblad.",
                },
            ],
        },
    },
    shapes: {
        accent: "Ã of Â vóór een Latijnse letter — Europese talen met accenten",
        korean: "Latijnse letters met ì, ë, í en symbolen — Koreaans",
        japanese: "Latijnse letters met æ, ã, è en symbolen — Japans of Chinees",
        russian: "Afwisselend Ð en Ñ — Cyrillisch, zoals Russisch",
        "korean-legacy": "Korte reeksen Latijnse letters en symbolen (Ç, Ñ, ±, Û) — Koreaans in een oude tekenset",
        "japanese-legacy": "Latijnse letters met aanhalingstekens en symbolen — Japans in een oude tekenset",
        "russian-legacy": "Alleen kleine Latijnse letters met accenten — Russisch in een oude tekenset",
        "japanese-sjis": "Zeldzame kanji zoals 縺 en 繧 met kana van halve breedte — Japans in UTF-8",
        "chinese-gbk": "Chinese tekens en kana zonder betekenis — Chinees in UTF-8",
        "korean-euckr": "Vreemde hanja en Hangul gemengd met � — Koreaans in UTF-8, deels te herstellen",
        "lost-utf8": "Bijna alleen � — tekst in een oude tekenset gelezen als UTF-8",
        "lost-pair": "占쏙옙 — al verloren tekens, opnieuw opgeslagen",
    },
    original: "Origineel",
    garbled: "Verminkt",
    cause: "Oorzaak",
    tryIt: "Probeer het",
};
