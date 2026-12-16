import type { Explanation } from "./table";

export const pt: Explanation = {
    list: "Temas do guia",
    topics: {
        why: {
            title: "Porque é que o texto se estraga",
            summary: "Os mesmos bytes lidos com outra regra",
            blocks: [
                {
                    p: "Os computadores guardam o texto como bytes — números de 0 a 255. A regra que diz que bytes representam cada carácter é um conjunto de caracteres (uma codificação): UTF-8, EUC-KR, Shift_JIS, Windows-1252, entre outros.",
                },
                {
                    p: "Quando o programa que abre um texto usa um conjunto de caracteres diferente daquele com que o texto foi guardado, os mesmos bytes são lidos como caracteres diferentes. O texto mal codificado desta forma chama-se mojibake, do japonês 文字化け.",
                },
                { examples: "Exemplo" },
                {
                    p: "Guardado em UTF-8, o é de «café» passa a ocupar dois bytes. Abertos em Windows-1252, que lê um carácter por byte, esses dois bytes tornam-se dois caracteres: «Ã©».",
                },
                {
                    p: "Normalmente, um texto mal codificado pode ser recuperado: refazem-se os bytes com o conjunto de caracteres com que foi lido por engano e leem-se no conjunto de caracteres em que foi escrito. Mas os bytes descartados durante a leitura não voltam — veja «Texto que não pode ser recuperado».",
                },
            ],
        },
        shapes: {
            title: "Descobrir a causa pelo aspeto",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "O aspeto de um texto mal codificado dá pistas sobre a forma como se estragou. Os exemplos abaixo são lidos agora mesmo por este navegador. Carregue em «Experimentar» para recuperar um deles na secção «Reparar texto».",
                },
                { examples: "Aspetos e causas" },
                {
                    p: "Aspetos parecidos podem ter causas diferentes. A secção «Reparar texto» experimenta todas as combinações de conjuntos de caracteres, agrupa as que dão o mesmo texto e mostra a mais comum como causa.",
                },
            ],
        },
        lost: {
            title: "Texto que não pode ser recuperado",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD) é o carácter colocado no lugar dos bytes que não puderam ser lidos. Os bytes originais são então descartados, por isso o que lá estava não pode voltar de forma nenhuma.",
                },
                { examples: "Exemplos" },
                {
                    list: [
                        "Um texto escrito em EUC-KR, Shift_JIS ou GBK e lido como UTF-8 transforma-se quase todo em �.",
                        "占쏙옙, 锟斤拷 e 鐃緒申 são texto com � que foi guardado em UTF-8 e lido como EUC-KR, GBK ou EUC-JP. Os caracteres originais já tinham desaparecido antes disso.",
                        "??? — os caracteres que não existiam no conjunto de caracteres tornaram-se pontos de interrogação quando o texto foi guardado. Só restam os pontos de interrogação, por isso não é possível saber quais eram os originais.",
                        "Quando só uma parte do texto se tornou �, como em UTF-8 lido como EUC-KR, só o resto é recuperado.",
                    ],
                },
                {
                    p: "Se ainda tiver o ficheiro original, abra-o na secção «Reparar texto». Os seus bytes estão intactos, por isso, lido no conjunto de caracteres certo, é recuperado por inteiro.",
                },
            ],
        },
        prevent: {
            title: "Evitar que o texto se estrague",
            summary: "Guardar em UTF-8 · CSV no Excel",
            blocks: [
                {
                    list: [
                        "Guarde textos e ficheiros em UTF-8. Quase todos os programas e páginas web atuais leem UTF-8 por predefinição.",
                        "Se um CSV em UTF-8 parecer mal codificado no Excel, guarde-o com um BOM no início — o Excel abre corretamente um CSV em UTF-8 com BOM. Abra o CSV na secção «Reparar texto» e transfira-o: o BOM é adicionado.",
                        'Declare o conjunto de caracteres de uma página web com <meta charset="utf-8">.',
                        "Converta para UTF-8, na secção «Reparar texto», os ficheiros guardados em conjuntos de caracteres antigos (EUC-KR, Shift_JIS…), e não voltarão a estragar-se.",
                        "Um nome de ficheiro criado num Mac que noutro lado aparece como ㅎㅏㄴㄱㅡㄹ não está mal codificado — as letras foram guardadas decompostas. Cole-o na secção «Reparar texto» para as recompor.",
                    ],
                },
            ],
        },
        how: {
            title: "O que esta ferramenta faz",
            summary: "Experimentar cada combinação, ordenar por pontuação",
            blocks: [
                {
                    p: "Converte o texto colado nos bytes de cada um dos {read} conjuntos de caracteres com que pode ter sido lido e volta a ler esses bytes em cada um dos {written} conjuntos de caracteres em que podem ter sido escritos: todos os que os navegadores leem, e ainda IBM437, em que eram escritos os nomes de ficheiros zip.",
                },
                {
                    p: "Cada leitura recebe uma pontuação conforme se parece com texto real — se o tipo de escrita muda dentro de uma palavra, se as letras são do idioma escolhido, se tem sequências de caracteres que só aparecem em texto mal codificado, quantos caracteres se perderam — e as leituras são ordenadas. As pontuações não são mostradas; o primeiro resultado só é indicado como «Mais provável» quando está claramente à frente dos outros.",
                },
                {
                    list: [
                        "Um texto mal codificado duas ou três vezes é desfeito uma camada de cada vez.",
                        "São repostos os caracteres invisíveis que se perdem ao copiar texto mal codificado, os caracteres transformados em espaços e os caracteres de escape em falta do ISO-2022-JP.",
                        "Nos conjuntos de caracteres em que mais de uma sequência de bytes é lida como o mesmo carácter (Shift_JIS, Big5…), todas as sequências são experimentadas.",
                        "As letras guardadas decompostas (NFD) são recompostas.",
                        "Um texto que não está mal codificado fica como está, com a mensagem «Este texto não parece mal codificado.»",
                    ],
                },
                {
                    p: "O seu texto e os seus ficheiros são tratados apenas neste dispositivo. Nada é enviado para lado nenhum nem guardado neste dispositivo. Só são guardadas as suas definições: o idioma original, o BOM e a última secção.",
                },
            ],
        },
    },
    shapes: {
        accent: "Ã ou Â antes de uma letra latina — línguas europeias com acentos",
        korean: "Letras latinas com ì, ë, í e símbolos — coreano",
        japanese: "Letras latinas com æ, ã, è e símbolos — japonês ou chinês",
        russian: "Ð e Ñ alternados — cirílico, como o russo",
        "korean-legacy":
            "Grupos curtos de letras latinas e símbolos (Ç, Ñ, ±, Û) — coreano num conjunto de caracteres antigo",
        "japanese-legacy": "Letras latinas com aspas e símbolos — japonês num conjunto de caracteres antigo",
        "russian-legacy": "Só letras latinas minúsculas com acentos — russo num conjunto de caracteres antigo",
        "japanese-sjis": "Kanji raros como 縺 e 繧 com kana de meia largura — japonês em UTF-8",
        "chinese-gbk": "Caracteres chineses e kana sem sentido — chinês em UTF-8",
        "korean-euckr": "Hanja e hangul estranhos misturados com � — coreano em UTF-8, recuperável em parte",
        "lost-utf8": "Quase tudo � — texto num conjunto de caracteres antigo lido como UTF-8",
        "lost-pair": "占쏙옙 — caracteres já perdidos, guardados de novo",
    },
    original: "Original",
    garbled: "Mal codificado",
    cause: "Causa",
    tryIt: "Experimentar",
};
