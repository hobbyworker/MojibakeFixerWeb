import type { Explanation } from "./table";

export const es419: Explanation = {
    list: "Temas de la guía",
    topics: {
        why: {
            title: "Por qué se daña el texto",
            summary: "Los mismos bytes leídos con otra regla",
            blocks: [
                {
                    p: "Las computadoras guardan el texto como bytes, números del 0 al 255. La regla que indica qué bytes representan cada carácter es un conjunto de caracteres (una codificación): UTF-8, EUC-KR, Shift_JIS, Windows-1252, entre otros.",
                },
                {
                    p: "Cuando el programa que abre un texto usa un conjunto de caracteres distinto del que se usó para guardarlo, los mismos bytes se leen como caracteres distintos. El texto mal codificado de esta forma se llama mojibake, del japonés 文字化け.",
                },
                { examples: "Ejemplo" },
                {
                    p: "Guardada en UTF-8, la é de “café” ocupa dos bytes. Si se abre en Windows-1252, que lee un carácter por byte, esos dos bytes se convierten en dos caracteres: “Ã©”.",
                },
                {
                    p: "Un texto mal codificado normalmente se puede recuperar: se vuelven a obtener los bytes con el conjunto de caracteres con el que se leyó por error y se leen con el conjunto de caracteres en que se escribió. Pero los bytes que se descartaron al leer no vuelven; consulta “Texto que no se puede recuperar”.",
                },
            ],
        },
        shapes: {
            title: "Encontrar la causa por su aspecto",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "El aspecto de un texto mal codificado da pistas de cómo se dañó. Los ejemplos de abajo los lee este navegador en este momento. Presiona “Probar” para recuperar uno en la pestaña “Arreglar texto”.",
                },
                { examples: "Aspectos y causas" },
                {
                    p: "Aspectos parecidos pueden tener causas distintas. La pestaña “Arreglar texto” prueba todas las combinaciones de conjuntos de caracteres, agrupa las que dan el mismo texto y muestra la más común como causa.",
                },
            ],
        },
        lost: {
            title: "Texto que no se puede recuperar",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD) es el carácter que se pone en lugar de los bytes que no se pudieron leer. En ese momento se descartan los bytes originales, así que lo que había ahí no puede volver de ninguna manera.",
                },
                { examples: "Ejemplos" },
                {
                    list: [
                        "Un texto escrito en EUC-KR, Shift_JIS o GBK y leído como UTF-8 se convierte casi por completo en �.",
                        "占쏙옙, 锟斤拷 y 鐃緒申 son texto con � que se guardó en UTF-8 y se leyó como EUC-KR, GBK o EUC-JP. Los caracteres originales ya se habían perdido antes.",
                        "??? — los caracteres que no existían en el conjunto de caracteres se convirtieron en signos de interrogación al guardar el texto. Solo quedan los signos de interrogación, así que no se puede saber cuáles eran los originales.",
                        "Cuando solo una parte del texto se convirtió en �, como con UTF-8 leído como EUC-KR, solo se recupera el resto.",
                    ],
                },
                {
                    p: "Si todavía tienes el archivo original, ábrelo en la pestaña “Arreglar texto”. Sus bytes están intactos, así que, leído con el conjunto de caracteres correcto, se recupera completo.",
                },
            ],
        },
        prevent: {
            title: "Cómo evitar que el texto se dañe",
            summary: "Guardar en UTF-8 · CSV en Excel",
            blocks: [
                {
                    list: [
                        "Guarda los textos y archivos en UTF-8. Casi todos los programas y páginas web actuales leen UTF-8 de forma predeterminada.",
                        "Si un CSV en UTF-8 se ve mal codificado en Excel, guárdalo con un BOM al inicio: Excel abre bien un CSV en UTF-8 con BOM. Abre el CSV en la pestaña “Arreglar texto” y descárgalo, y se agregará el BOM.",
                        'Declara el conjunto de caracteres de una página web con <meta charset="utf-8">.',
                        "Convierte a UTF-8 en la pestaña “Arreglar texto” los archivos guardados en conjuntos de caracteres antiguos (EUC-KR, Shift_JIS…) y no volverán a dañarse.",
                        "Un nombre de archivo creado en una Mac que en otro lugar aparece como ㅎㅏㄴㄱㅡㄹ no está mal codificado: sus letras se guardaron descompuestas. Pégalo en la pestaña “Arreglar texto” para recomponerlas.",
                    ],
                },
            ],
        },
        how: {
            title: "Qué hace esta herramienta",
            summary: "Probar cada combinación y ordenar por puntuación",
            blocks: [
                {
                    p: "Convierte el texto pegado en los bytes de cada uno de los {read} conjuntos de caracteres con los que pudo leerse, y vuelve a leer esos bytes con cada uno de los {written} conjuntos de caracteres en que pudieron escribirse: todos los que leen los navegadores, más IBM437, en el que se escribían los nombres de archivo de los zip.",
                },
                {
                    p: "Cada lectura recibe una puntuación según cuánto se parece a un texto real (si cambia el tipo de escritura dentro de una palabra, si las letras son del idioma elegido, si contiene secuencias de caracteres que solo aparecen en textos mal codificados, cuántos caracteres se perdieron) y se ordenan. Las puntuaciones no se muestran; el primer resultado solo se marca como “Más probable” cuando está claramente por delante de los demás.",
                },
                {
                    list: [
                        "El texto mal codificado dos o tres veces se deshace capa por capa.",
                        "Se restauran los caracteres invisibles que se pierden al copiar texto mal codificado, los caracteres convertidos en espacios y los caracteres de escape que le faltan a ISO-2022-JP.",
                        "En los conjuntos de caracteres en los que más de una secuencia de bytes se lee como el mismo carácter (Shift_JIS, Big5…), se prueban todas las secuencias.",
                        "Las letras guardadas descompuestas (NFD) se recomponen.",
                        "El texto que no está mal codificado se deja tal como está, con el aviso “Este texto no parece mal codificado.”",
                    ],
                },
                {
                    p: "Tu texto y tus archivos se procesan solo en este dispositivo. No se envía nada a ningún lugar ni se guarda nada en este dispositivo. Solo se guarda tu configuración: el idioma original, el BOM y la última pestaña.",
                },
            ],
        },
    },
    shapes: {
        accent: "Ã o Â delante de una letra latina — idiomas europeos con acentos",
        korean: "Letras latinas con ì, ë, í y símbolos — coreano",
        japanese: "Letras latinas con æ, ã, è y símbolos — japonés o chino",
        russian: "Ð y Ñ alternándose — cirílico, como el ruso",
        "korean-legacy":
            "Grupos cortos de letras latinas y símbolos (Ç, Ñ, ±, Û) — coreano en un conjunto de caracteres antiguo",
        "japanese-legacy": "Letras latinas con comillas y símbolos — japonés en un conjunto de caracteres antiguo",
        "russian-legacy": "Solo letras latinas minúsculas con acentos — ruso en un conjunto de caracteres antiguo",
        "japanese-sjis": "Kanji poco comunes como 縺 y 繧 con kana de ancho medio — japonés en UTF-8",
        "chinese-gbk": "Caracteres chinos y kana sin sentido — chino en UTF-8",
        "korean-euckr": "Hanja y hangul extraños mezclados con � — coreano en UTF-8, recuperable en parte",
        "lost-utf8": "Casi todo � — texto en un conjunto de caracteres antiguo leído como UTF-8",
        "lost-pair": "占쏙옙 — caracteres ya perdidos, guardados de nuevo",
    },
    original: "Original",
    garbled: "Mal codificado",
    cause: "Causa",
    tryIt: "Probar",
};
