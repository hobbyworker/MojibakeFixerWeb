import type { Words } from "./en";

export const de: Words = {
    tabsLabel: "Bereiche",
    tabFix: "Text reparieren",
    tabExplain: "Erklärungen",
    dropHere: "Hier ablegen, um die Datei zu öffnen",

    language: "Ursprüngliche Sprache",
    languageHint:
        "In welcher Sprache der Text war, bevor er zu Zeichensalat wurde. Mit der richtigen Sprache wird das Original eher gefunden.",
    languagePage: "Sprache der Seite ({name})",
    languageAny: "Beliebige Sprache",

    fixIntro:
        "Text mit Zeichensalat einfügen oder eine Datei öffnen, deren Zeichen kaputt aussehen – und den ursprünglichen Text zurückbekommen.",
    input: "Text mit Zeichensalat",
    inputPlaceholder: "Text mit Zeichensalat hier einfügen oder eine Datei ablegen.",
    tryLabel: "Zum Ausprobieren:",
    clearText: "Löschen",
    longText: "Langer Text",
    textLength: "{count} Zeichen",
    working: "Original wird gesucht…",
    failed: "Die Suche für diesen Text ist fehlgeschlagen.",
    retry: "Erneut versuchen",
    privacy: "Text und Dateien bleiben auf diesem Gerät – nichts wird gesendet oder gespeichert.",

    candidates: "Vorschläge",
    likeliest: "Am wahrscheinlichsten",
    unsure: "Kein Vorschlag sticht hervor. Die Vorschläge durchsehen, um den richtigen zu finden.",
    intact: "Dieser Text sieht nicht nach Zeichensalat aus.",
    showAnyway: "Vorschläge trotzdem zeigen ({count})",
    lost: "Einige Zeichen gingen verloren, bevor der Text hier ankam – er lässt sich nicht vollständig wiederherstellen.",
    noCandidates: "Es wurde kein Weg zurück zum Original gefunden.",
    more: "{count} weitere zeigen",
    fewer: "Weniger zeigen",
    copy: "Kopieren",
    copyRank: "Vorschlag {rank} kopieren",
    copied: "Kopiert",
    copyFailed: "Kopieren fehlgeschlagen. Bitte den Text markieren und manuell kopieren.",
    cut: "Angezeigt werden die ersten {count} Zeichen. Beim Kopieren ist alles enthalten.",

    causeFirst: "In {written} geschrieben, als {read} gelesen.",
    causeAgain: "Dann als {written} gespeichert und erneut als {read} gelesen.",
    causeComposed: "Die Buchstaben waren zerlegt gespeichert (NFD) und werden wieder zusammengesetzt.",
    alike: "{count} weitere Wege zum selben Text",
    tagLayers: "{count}-facher Zeichensalat",
    tagLost: "{count} Zeichen verloren",
    tagFilled: "{count} unsichtbare Zeichen ergänzt",
    tagEscapes: "Fehlende Escape-Zeichen ergänzt",
    tagComposed: "Buchstaben zusammengesetzt",

    signPair:
        "„{text}“ sind zwei Zeichen, die schon verloren waren (�), als UTF-8 gespeichert und als {charset} gelesen. Sie lassen sich nicht wiederherstellen.",
    signReplacement:
        "� steht für ein Zeichen, das nicht gelesen werden konnte (hier {count}). Was dort stand, ist verloren – wenn die Originaldatei noch vorhanden ist, stattdessen diese öffnen.",
    signQuestion:
        "Die {count} Fragezeichen sehen nach Zeichen aus, die es im Zeichensatz beim Speichern des Textes nicht gab. Sie lassen sich nicht wiederherstellen.",

    manual: "Zeichensätze selbst wählen",
    manualHint: "Wenn bekannt ist, in welchem Zeichensatz der Text geschrieben und in welchem er gelesen wurde.",
    manualWritten: "Geschrieben in",
    manualRead: "Gelesen als",
    manualWorking: "Wird gelesen…",
    manualSame:
        "Ein Text, der in dem Zeichensatz gelesen wird, in dem er geschrieben wurde, wird nicht zu Zeichensalat.",
    manualForeign:
        "Dieser Text enthält {count} Zeichen, die es in {charset} nicht gibt – er wurde also nicht als {charset} gelesen.",

    fileChoose: "Datei öffnen…",
    fileHint: "Öffnet Textdateien wie TXT, CSV, SRT, SMI und HTML bis {limit}.",
    fileTooLarge: "Dateien über {limit} können nicht geöffnet werden.",
    fileUnreadable: "Die Datei konnte nicht gelesen werden. Bitte erneut auswählen.",
    fileReading: "Datei wird gelesen…",
    fileDetecting: "Zeichensatz wird ermittelt…",
    fileFailed: "Der Zeichensatz konnte nicht ermittelt werden.",
    fileEmpty: "Die Datei ist leer.",
    fileBinary: "Das sieht nicht nach einer Textdatei aus.",
    fileAscii:
        "Die Datei enthält nur Buchstaben ohne Umlaute und Akzente, Ziffern und Symbole. Jeder Zeichensatz liest sie gleich, also ist sie auch so schon UTF-8.",
    fileBom: "Eine {charset}-Datei – das zeigt die Markierung an ihrem Anfang (BOM).",
    fileSure: "Geschrieben in {charset}.",
    fileUnsure:
        "Es ist nicht klar, welcher Zeichensatz das ist. Bitte unten den wählen, mit dem der Text richtig zu lesen ist.",
    fileUnicode:
        "Die Datei ist bereits UTF-8. Beim Herunterladen wird nur die BOM ergänzt oder weggelassen, wie unten eingestellt.",
    readings: "Lesarten",
    readingAlike: "Ebenso in {names}",
    readingLost: "{count} Zeichen unlesbar",
    moreReadings: "{count} weitere Zeichensätze",
    fewerReadings: "Weniger zeigen",
    preview: "Vorschau – {charset}",
    previewLost: "{count} Zeichen konnten in diesem Zeichensatz nicht gelesen werden.",
    previewCut: "Angezeigt werden die ersten {count} Zeichen. Der Download enthält alles.",
    bom: "BOM (Markierung am Anfang)",
    bomHint: "Excel öffnet eine UTF-8-CSV direkt richtig, wenn sie mit einer BOM beginnt.",
    bomAuto: "Nur CSV und TSV",
    bomOn: "Hinzufügen",
    bomOff: "Weglassen",
    save: "Als UTF-8 herunterladen",
    savedName: "Gespeichert als {name}",
    saved: "Heruntergeladen",
    saveFailed: "Die Datei konnte nicht heruntergeladen werden.",
};
