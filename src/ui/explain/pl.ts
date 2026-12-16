import type { Explanation } from "./table";

export const pl: Explanation = {
    list: "Tematy przewodnika",
    topics: {
        why: {
            title: "Skąd się biorą krzaczki",
            summary: "Te same bajty odczytane według innej reguły",
            blocks: [
                {
                    p: "Komputery zapisują tekst jako bajty — liczby od 0 do 255. Reguła, która mówi, jakie bajty oznaczają jaki znak, to zestaw znaków (kodowanie): UTF-8, EUC-KR, Shift_JIS, Windows-1252 i inne.",
                },
                {
                    p: "Gdy program otwierający tekst używa innego zestawu znaków niż program, który go zapisał, te same bajty zostają odczytane jako inne znaki. Tak zniekształcony tekst nazywa się mojibake, od japońskiego 文字化け, a po polsku potocznie mówi się o „krzaczkach”.",
                },
                { examples: "Przykład" },
                {
                    p: "W UTF-8 litera é ze słowa „café” zajmuje dwa bajty. Po otwarciu w zestawie Windows-1252, który odczytuje jeden znak na bajt, te dwa bajty stają się dwoma znakami: „Ã©”.",
                },
                {
                    p: "Krzaczki zwykle da się odwrócić: trzeba odtworzyć bajty w zestawie znaków, w którym tekst został błędnie odczytany, a potem odczytać je w zestawie, w którym go zapisano. Bajty odrzucone podczas odczytu nie wracają jednak — zobacz „Tekst, którego nie da się odzyskać”.",
                },
            ],
        },
        shapes: {
            title: "Jak rozpoznać przyczynę po wyglądzie",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "Wygląd krzaczków podpowiada, jak powstały. Poniższe przykłady pokazują to, co ta przeglądarka odczytuje właśnie teraz. Naciśnij „Wypróbuj”, aby odwrócić jeden z nich na karcie „Napraw tekst”.",
                },
                { examples: "Wygląd i przyczyny" },
                {
                    p: "Podobny wygląd może mieć różne przyczyny. Karta „Napraw tekst” sprawdza każdą parę zestawów znaków, grupuje pary dające ten sam tekst i jako przyczynę pokazuje najczęstszą.",
                },
            ],
        },
        lost: {
            title: "Tekst, którego nie da się odzyskać",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD) to znak wstawiany w miejsce bajtów, których nie dało się odczytać. Oryginalne bajty zostają wtedy odrzucone, więc tego, co tam było, nie da się odzyskać żadnym sposobem.",
                },
                { examples: "Przykłady" },
                {
                    list: [
                        "Tekst zapisany w EUC-KR, Shift_JIS lub GBK i odczytany jako UTF-8 prawie w całości zamienia się w �.",
                        "占쏙옙, 锟斤拷 i 鐃緒申 to tekst zawierający �, zapisany jako UTF-8 i odczytany jako EUC-KR, GBK lub EUC-JP. Oryginalne znaki zginęły już wcześniej.",
                        "??? — znaki, których nie było w zestawie znaków, przy zapisie tekstu zamieniły się w znaki zapytania. Zostały tylko znaki zapytania, więc oryginału nie da się ustalić.",
                        "Gdy w � zamieniła się tylko część tekstu, jak przy UTF-8 odczytanym jako EUC-KR, odzyskać da się tylko resztę.",
                    ],
                },
                {
                    p: "Jeśli masz jeszcze oryginalny plik, otwórz go na karcie „Napraw tekst”. Jego bajty są nienaruszone, więc odczytany we właściwym zestawie znaków wróci w całości.",
                },
            ],
        },
        prevent: {
            title: "Jak uniknąć krzaczków",
            summary: "Zapis w UTF-8 · CSV w Excelu",
            blocks: [
                {
                    list: [
                        "Zapisuj teksty i pliki w UTF-8. Prawie wszystkie używane dziś programy i strony internetowe domyślnie odczytują UTF-8.",
                        "Jeśli plik CSV w UTF-8 wyświetla się w Excelu z krzaczkami, zapisz go z BOM na początku — Excel poprawnie otwiera CSV w UTF-8 z BOM. Otwórz CSV na karcie „Napraw tekst” i pobierz go, a BOM zostanie dodany.",
                        'Deklaruj zestaw znaków strony internetowej za pomocą <meta charset="utf-8">.',
                        "Pliki zapisane w starych zestawach znaków (EUC-KR, Shift_JIS…) przekonwertuj na UTF-8 na karcie „Napraw tekst”, a krzaczki już się w nich nie pojawią.",
                        "Nazwa pliku utworzona na Macu, która gdzie indziej wygląda jak ㅎㅏㄴㄱㅡㄹ, to nie krzaczki — jej litery zapisano w rozłożonej postaci. Wklej ją na karcie „Napraw tekst”, aby je złożyć.",
                    ],
                },
            ],
        },
        how: {
            title: "Co robi to narzędzie",
            summary: "Odczytuje każdą parę i układa według punktów",
            blocks: [
                {
                    p: "Zamienia wklejony tekst z powrotem na bajty w każdym z {read} zestawów znaków, w których mógł zostać odczytany, i odczytuje te bajty ponownie w każdym z {written} zestawów, w których mogły zostać zapisane: we wszystkich zestawach znaków obsługiwanych przez przeglądarki oraz w IBM437, w którym zapisywano nazwy plików w archiwach zip.",
                },
                {
                    p: "Każdy odczyt dostaje punkty za to, na ile przypomina prawdziwy tekst — czy rodzaj liter zmienia się w środku słowa, czy litery należą do wybranego języka, czy pojawiają się ciągi znaków spotykane tylko w krzaczkach, ile znaków zginęło — i według nich odczyty są układane. Punkty nie są pokazywane; pierwszy wynik jest oznaczony jako „Najbardziej prawdopodobny” tylko wtedy, gdy wyraźnie wyprzedza pozostałe.",
                },
                {
                    list: [
                        "Tekst zniekształcony dwa lub trzy razy jest odwracany warstwa po warstwie.",
                        "Uzupełniane są niewidoczne znaki gubione przy kopiowaniu krzaczków, znaki zamienione w spacje i brakujące znaki ucieczki ISO-2022-JP.",
                        "W zestawach znaków, w których więcej niż jeden ciąg bajtów odczytuje się jako ten sam znak (Shift_JIS, Big5…), sprawdzany jest każdy ciąg.",
                        "Litery zapisane w rozłożonej postaci (NFD) są składane.",
                        "Tekst bez krzaczków zostaje bez zmian, z komunikatem „W tym tekście nie widać krzaczków.”",
                    ],
                },
                {
                    p: "Tekst i pliki są przetwarzane tylko na tym urządzeniu. Nic nie jest nigdzie wysyłane ani przechowywane na tym urządzeniu. Zapisywane są tylko ustawienia: język oryginału, BOM i ostatnia karta.",
                },
            ],
        },
    },
    shapes: {
        accent: "Ã lub Â przed literą łacińską — języki europejskie ze znakami diakrytycznymi",
        korean: "Litery łacińskie z ì, ë, í i symbolami — koreański",
        japanese: "Litery łacińskie z æ, ã, è i symbolami — japoński lub chiński",
        russian: "Na przemian Ð i Ñ — cyrylica, np. rosyjski",
        "korean-legacy": "Krótkie ciągi liter łacińskich i symboli (Ç, Ñ, ±, Û) — koreański w starym zestawie znaków",
        "japanese-legacy": "Litery łacińskie z cudzysłowami i symbolami — japoński w starym zestawie znaków",
        "russian-legacy": "Same małe litery łacińskie ze znakami diakrytycznymi — rosyjski w starym zestawie znaków",
        "japanese-sjis": "Rzadkie kanji, np. 縺 i 繧, z kaną połówkowej szerokości — japoński w UTF-8",
        "chinese-gbk": "Bezsensowne znaki chińskie i kana — chiński w UTF-8",
        "korean-euckr": "Dziwne hanja i hangul wymieszane z � — koreański w UTF-8, częściowo do odzyskania",
        "lost-utf8": "Prawie same � — tekst w starym zestawie znaków odczytany jako UTF-8",
        "lost-pair": "占쏙옙 — znaki utracone już wcześniej, zapisane ponownie",
    },
    original: "Oryginał",
    garbled: "Krzaczki",
    cause: "Przyczyna",
    tryIt: "Wypróbuj",
};
