import type { Explanation } from "./table";

export const de: Explanation = {
    list: "Themen der Erklärungen",
    topics: {
        why: {
            title: "Warum Text zu Zeichensalat wird",
            summary: "Dieselben Bytes nach einer anderen Regel gelesen",
            blocks: [
                {
                    p: "Computer speichern Text als Bytes – Zahlen von 0 bis 255. Die Regel, welche Bytes für welches Zeichen stehen, ist ein Zeichensatz (eine Kodierung): UTF-8, EUC-KR, Shift_JIS, Windows-1252 und andere.",
                },
                {
                    p: "Verwendet das Programm, das einen Text öffnet, einen anderen Zeichensatz als das Programm, das ihn gespeichert hat, werden dieselben Bytes als andere Zeichen gelesen. So entstandener Text heißt Zeichensalat oder Mojibake, nach dem japanischen 文字化け.",
                },
                { examples: "Beispiel" },
                {
                    p: "In UTF-8 gespeichert, wird das é von „café“ zu zwei Bytes. In Windows-1252 geöffnet, das ein Zeichen pro Byte liest, werden diese zwei Bytes zu zwei Zeichen: „Ã©“.",
                },
                {
                    p: "Zeichensalat lässt sich meist zurückverwandeln: die Bytes mit dem Zeichensatz zurückgewinnen, mit dem der Text fälschlich gelesen wurde, und sie dann in dem Zeichensatz lesen, in dem er geschrieben wurde. Beim Lesen verworfene Bytes kommen allerdings nicht zurück – siehe „Nicht wiederherstellbarer Text“.",
                },
            ],
        },
        shapes: {
            title: "Die Ursache am Muster erkennen",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "Wie der Zeichensalat aussieht, verrät, wie er entstanden ist. Die Muster unten sind das, was dieser Browser gerade tatsächlich liest. Mit „Ausprobieren“ wird eines davon im Tab „Text reparieren“ zurückverwandelt.",
                },
                { examples: "Muster und Ursachen" },
                {
                    p: "Ähnliche Muster können verschiedene Ursachen haben. Der Tab „Text reparieren“ probiert jedes Paar von Zeichensätzen aus, fasst die Paare zusammen, die denselben Text ergeben, und zeigt das häufigste als Ursache.",
                },
            ],
        },
        lost: {
            title: "Nicht wiederherstellbarer Text",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD) ist das Zeichen, das anstelle nicht lesbarer Bytes eingesetzt wird. Die ursprünglichen Bytes werden dabei verworfen, also kann das, was dort stand, auf keinem Weg zurückkommen.",
                },
                { examples: "Beispiele" },
                {
                    list: [
                        "Text, der in EUC-KR, Shift_JIS oder GBK geschrieben und als UTF-8 gelesen wurde, wird fast vollständig zu �.",
                        "占쏙옙, 锟斤拷 und 鐃緒申 sind Text mit �, der als UTF-8 gespeichert und als EUC-KR, GBK oder EUC-JP gelesen wurde. Die ursprünglichen Zeichen waren schon vorher verloren.",
                        "??? – Zeichen, die es im Zeichensatz nicht gab, wurden beim Speichern zu Fragezeichen. Nur die Fragezeichen sind übrig, das Original lässt sich also nicht mehr ermitteln.",
                        "Wurde nur ein Teil eines Textes zu �, wie bei UTF-8, das als EUC-KR gelesen wurde, kommt nur der Rest zurück.",
                    ],
                },
                {
                    p: "Ist die Originaldatei noch vorhanden, sie im Tab „Text reparieren“ öffnen. Ihre Bytes sind unverändert, im richtigen Zeichensatz gelesen kommt sie also vollständig zurück.",
                },
            ],
        },
        prevent: {
            title: "Zeichensalat vermeiden",
            summary: "Als UTF-8 speichern · CSV in Excel",
            blocks: [
                {
                    list: [
                        "Texte und Dateien als UTF-8 speichern. Fast alle heute verwendeten Programme und Webseiten lesen standardmäßig UTF-8.",
                        "Erscheint eine UTF-8-CSV in Excel als Zeichensalat, sie mit einer BOM am Anfang speichern – Excel öffnet eine UTF-8-CSV mit BOM direkt richtig. Die CSV im Tab „Text reparieren“ öffnen und herunterladen, dann kommt die BOM hinzu.",
                        'Den Zeichensatz einer Webseite mit <meta charset="utf-8"> angeben.',
                        "Dateien in alten Zeichensätzen (EUC-KR, Shift_JIS…) im Tab „Text reparieren“ in UTF-8 umwandeln, dann werden sie nicht wieder zu Zeichensalat.",
                        "Ein auf einem Mac erstellter Dateiname, der anderswo als ㅎㅏㄴㄱㅡㄹ erscheint, ist kein Zeichensalat – seine Buchstaben wurden zerlegt gespeichert. Im Tab „Text reparieren“ eingefügt, werden sie wieder zusammengesetzt.",
                    ],
                },
            ],
        },
        how: {
            title: "Was dieses Tool macht",
            summary: "Jedes Paar lesen, nach Punkten ordnen",
            blocks: [
                {
                    p: "Der eingefügte Text wird in die Bytes zurückverwandelt, die er in jedem der {read} Zeichensätze hat, als die er gelesen worden sein könnte. Diese Bytes werden dann in jedem der {written} Zeichensätze gelesen, in denen sie geschrieben worden sein könnten: alle Zeichensätze, die Browser lesen, und IBM437, in dem die Dateinamen in ZIP-Archiven geschrieben wurden.",
                },
                {
                    p: "Jede Lesart bekommt Punkte dafür, wie sehr sie nach echtem Text aussieht – ob die Art der Buchstaben innerhalb eines Wortes wechselt, ob die Buchstaben zur gewählten Sprache gehören, ob Zeichenfolgen vorkommen, die es nur im Zeichensalat gibt, wie viele Zeichen verloren gingen –, und die Lesarten werden danach geordnet. Die Punkte werden nicht angezeigt; der erste Vorschlag heißt nur dann „Am wahrscheinlichsten“, wenn er deutlich vor den anderen liegt.",
                },
                {
                    list: [
                        "Doppelter oder dreifacher Zeichensalat wird Schicht für Schicht aufgelöst.",
                        "Unsichtbare Zeichen, die beim Kopieren von Zeichensalat wegfallen, zu Leerzeichen gewordene Zeichen und die fehlenden Escape-Zeichen von ISO-2022-JP werden ergänzt.",
                        "In Zeichensätzen, in denen mehr als eine Bytefolge als dasselbe Zeichen gelesen wird (Shift_JIS, Big5…), wird jede Folge ausprobiert.",
                        "Zerlegt gespeicherte Buchstaben (NFD) werden zusammengesetzt.",
                        "Text ohne Zeichensalat bleibt unverändert, mit dem Hinweis „Dieser Text sieht nicht nach Zeichensalat aus.“",
                    ],
                },
                {
                    p: "Text und Dateien werden nur auf diesem Gerät verarbeitet. Nichts wird irgendwohin gesendet oder auf diesem Gerät aufbewahrt. Gespeichert werden nur die Einstellungen: die ursprüngliche Sprache, die BOM und der zuletzt geöffnete Tab.",
                },
            ],
        },
    },
    shapes: {
        accent: "Ã oder Â vor einem lateinischen Buchstaben – europäische Sprachen mit Akzenten oder Umlauten",
        korean: "Lateinische Buchstaben mit ì, ë, í und Symbolen – Koreanisch",
        japanese: "Lateinische Buchstaben mit æ, ã, è und Symbolen – Japanisch oder Chinesisch",
        russian: "Ð und Ñ im Wechsel – Kyrillisch, etwa Russisch",
        "korean-legacy":
            "Kurze Folgen lateinischer Buchstaben und Symbole (Ç, Ñ, ±, Û) – Koreanisch in einem alten Zeichensatz",
        "japanese-legacy":
            "Lateinische Buchstaben mit Anführungszeichen und Symbolen – Japanisch in einem alten Zeichensatz",
        "russian-legacy": "Nur lateinische Kleinbuchstaben mit Akzenten – Russisch in einem alten Zeichensatz",
        "japanese-sjis": "Seltene Kanji wie 縺 und 繧 mit Kana halber Breite – Japanisch in UTF-8",
        "chinese-gbk": "Chinesische Schriftzeichen und Kana ohne Sinn – Chinesisch in UTF-8",
        "korean-euckr": "Fremde Hanja und Hangul gemischt mit � – Koreanisch in UTF-8, teilweise wiederherstellbar",
        "lost-utf8": "Fast nur � – Text in einem alten Zeichensatz, als UTF-8 gelesen",
        "lost-pair": "占쏙옙 – schon verlorene Zeichen, erneut gespeichert",
    },
    original: "Original",
    garbled: "Zeichensalat",
    cause: "Ursache",
    tryIt: "Ausprobieren",
};
