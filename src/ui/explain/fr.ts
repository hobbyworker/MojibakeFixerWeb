import type { Explanation } from "./table";

export const fr: Explanation = {
    list: "Sujets du guide",
    topics: {
        why: {
            title: "Pourquoi le texte s’affiche mal",
            summary: "Les mêmes octets lus selon une autre règle",
            blocks: [
                {
                    p: "Les ordinateurs enregistrent le texte sous forme d’octets — des nombres de 0 à 255. La règle qui indique quels octets représentent quel caractère s’appelle un jeu de caractères (ou encodage) : UTF-8, EUC-KR, Shift_JIS, Windows-1252, etc.",
                },
                {
                    p: "Quand le programme qui ouvre un texte utilise un autre jeu de caractères que celui qui l’a enregistré, les mêmes octets sont lus comme d’autres caractères. Ce texte mal encodé s’appelle « mojibake », d’après le japonais 文字化け.",
                },
                { examples: "Exemple" },
                {
                    p: "Enregistré en UTF-8, le é de « café » devient deux octets. Ouverts en Windows-1252, qui lit un caractère par octet, ces deux octets deviennent deux caractères : « Ã© ».",
                },
                {
                    p: "Un texte mal encodé peut généralement être récupéré : on refait les octets avec le jeu de caractères dans lequel il a été lu à tort, puis on les lit dans celui dans lequel il a été écrit. En revanche, les octets jetés pendant la lecture ne reviennent pas — voir « Texte impossible à récupérer ».",
                },
            ],
        },
        shapes: {
            title: "Trouver la cause d’après l’aspect",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "L’aspect d’un texte mal encodé donne une idée de la façon dont il s’est abîmé. Les exemples ci-dessous sont lus à l’instant par ce navigateur. Appuyez sur « Essayer » pour en récupérer un dans l’onglet « Réparer le texte ».",
                },
                { examples: "Aspects et causes" },
                {
                    p: "Des aspects semblables peuvent avoir des causes différentes. L’onglet « Réparer le texte » essaie toutes les combinaisons de jeux de caractères, regroupe celles qui donnent le même texte et affiche la plus courante comme cause.",
                },
            ],
        },
        lost: {
            title: "Texte impossible à récupérer",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD) est le caractère mis à la place des octets qui n’ont pas pu être lus. Les octets d’origine sont alors jetés : ce qui se trouvait là ne peut revenir par aucun moyen.",
                },
                { examples: "Exemples" },
                {
                    list: [
                        "Un texte écrit en EUC-KR, Shift_JIS ou GBK et lu en UTF-8 se transforme presque entièrement en �.",
                        "占쏙옙, 锟斤拷 et 鐃緒申 sont du texte contenant des �, enregistré en UTF-8 puis lu en EUC-KR, GBK ou EUC-JP. Les caractères d’origine avaient disparu avant cela.",
                        "??? — les caractères absents du jeu de caractères sont devenus des points d’interrogation à l’enregistrement du texte. Il ne reste que les points d’interrogation : impossible de savoir quels étaient les caractères d’origine.",
                        "Quand seule une partie du texte est devenue �, comme pour de l’UTF-8 lu en EUC-KR, seul le reste est récupéré.",
                    ],
                },
                {
                    p: "Si vous avez encore le fichier d’origine, ouvrez-le dans l’onglet « Réparer le texte ». Ses octets sont intacts : lu dans le bon jeu de caractères, il revient en entier.",
                },
            ],
        },
        prevent: {
            title: "Éviter le texte mal encodé",
            summary: "Enregistrer en UTF-8 · CSV dans Excel",
            blocks: [
                {
                    list: [
                        "Enregistrez textes et fichiers en UTF-8. Presque tous les programmes et pages web actuels lisent l’UTF-8 par défaut.",
                        "Si un CSV en UTF-8 paraît mal encodé dans Excel, enregistrez-le avec un BOM au début — Excel ouvre correctement un CSV en UTF-8 qui commence par un BOM. Ouvrez le CSV dans l’onglet « Réparer le texte » et téléchargez-le : le BOM est ajouté.",
                        'Déclarez le jeu de caractères d’une page web avec <meta charset="utf-8">.',
                        "Convertissez en UTF-8 dans l’onglet « Réparer le texte » les fichiers enregistrés dans d’anciens jeux de caractères (EUC-KR, Shift_JIS…) : ils ne s’abîmeront plus.",
                        "Un nom de fichier créé sur Mac qui apparaît ailleurs sous la forme ㅎㅏㄴㄱㅡㄹ n’est pas mal encodé — ses lettres ont été enregistrées décomposées. Collez-le dans l’onglet « Réparer le texte » pour les recomposer.",
                    ],
                },
            ],
        },
        how: {
            title: "Ce que fait cet outil",
            summary: "Essayer chaque combinaison, classer par score",
            blocks: [
                {
                    p: "Il retransforme le texte collé en octets selon chacun des {read} jeux de caractères dans lesquels il a pu être lu, puis relit ces octets dans chacun des {written} jeux de caractères dans lesquels ils ont pu être écrits : tous ceux que lisent les navigateurs, plus IBM437, dans lequel étaient écrits les noms de fichiers des archives zip.",
                },
                {
                    p: "Chaque lecture reçoit un score selon sa ressemblance avec un vrai texte — l’écriture change-t-elle au milieu d’un mot, les lettres sont-elles celles de la langue choisie, contient-elle des suites de caractères qu’on ne voit que dans un texte mal encodé, combien de caractères ont été perdus — puis les lectures sont classées. Les scores ne sont pas affichés ; le premier résultat n’est appelé « Le plus probable » que s’il devance nettement les autres.",
                },
                {
                    list: [
                        "Un texte mal encodé deux ou trois fois est défait couche par couche.",
                        "Les caractères invisibles perdus lors de la copie d’un texte mal encodé, les caractères changés en espaces et les caractères d’échappement manquants d’ISO-2022-JP sont rétablis.",
                        "Dans les jeux de caractères où plusieurs suites d’octets se lisent comme le même caractère (Shift_JIS, Big5…), chaque suite est essayée.",
                        "Les lettres enregistrées décomposées (NFD) sont recomposées.",
                        "Un texte qui n’est pas mal encodé est laissé tel quel, avec le message « Ce texte ne semble pas mal encodé. »",
                    ],
                },
                {
                    p: "Votre texte et vos fichiers sont traités uniquement sur cet appareil. Rien n’est envoyé nulle part ni conservé sur cet appareil. Seuls vos réglages sont conservés : la langue d’origine, le BOM et le dernier onglet.",
                },
            ],
        },
    },
    shapes: {
        accent: "Ã ou Â devant une lettre latine — langues européennes à accents",
        korean: "Lettres latines avec ì, ë, í et des symboles — coréen",
        japanese: "Lettres latines avec æ, ã, è et des symboles — japonais ou chinois",
        russian: "Ð et Ñ en alternance — cyrillique, comme le russe",
        "korean-legacy":
            "Courtes suites de lettres latines et de symboles (Ç, Ñ, ±, Û) — coréen dans un ancien jeu de caractères",
        "japanese-legacy":
            "Lettres latines avec des guillemets et des symboles — japonais dans un ancien jeu de caractères",
        "russian-legacy": "Uniquement des minuscules latines accentuées — russe dans un ancien jeu de caractères",
        "japanese-sjis": "Kanji rares comme 縺 et 繧 avec des kana demi-chasse — japonais en UTF-8",
        "chinese-gbk": "Caractères chinois et kana sans aucun sens — chinois en UTF-8",
        "korean-euckr": "Hanja et hangeul étranges mêlés de � — coréen en UTF-8, en partie récupérable",
        "lost-utf8": "Presque uniquement des � — texte dans un ancien jeu de caractères lu en UTF-8",
        "lost-pair": "占쏙옙 — caractères déjà perdus, enregistrés à nouveau",
    },
    original: "Original",
    garbled: "Mal encodé",
    cause: "Cause",
    tryIt: "Essayer",
};
