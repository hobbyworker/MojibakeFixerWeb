import type { Explanation } from "./table";

export const ptBr: Explanation = {
    list: "Tópicos do guia",
    topics: {
        why: {
            title: "Por que o texto fica desconfigurado",
            summary: "Os mesmos bytes lidos por outra regra",
            blocks: [
                {
                    p: "Os computadores guardam texto como bytes — números de 0 a 255. A regra que diz quais bytes representam qual caractere é um conjunto de caracteres (uma codificação): UTF-8, EUC-KR, Shift_JIS, Windows-1252 e outros.",
                },
                {
                    p: "Quando o programa que abre um texto usa um conjunto de caracteres diferente daquele que o salvou, os mesmos bytes são lidos como outros caracteres. O texto que fica desconfigurado assim, cheio de caracteres estranhos, se chama mojibake, do japonês 文字化け.",
                },
                { examples: "Exemplo" },
                {
                    p: "Salvo em UTF-8, o é de “café” vira dois bytes. Abertos em Windows-1252, que lê um caractere por byte, esses dois bytes viram dois caracteres: “Ã©”.",
                },
                {
                    p: "Texto desconfigurado geralmente tem volta: refaça os bytes com o conjunto de caracteres em que ele foi lido por engano e depois leia-os no conjunto em que ele foi escrito. Mas bytes descartados durante a leitura não voltam — veja “Texto que não tem volta”.",
                },
            ],
        },
        shapes: {
            title: "Descobrir a causa pelo padrão",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "O padrão dos caracteres estranhos dá pistas de como o texto se desconfigurou. Os padrões abaixo são o que este navegador lê agora mesmo. Clique em “Experimentar” para recuperar um deles na aba “Corrigir texto”.",
                },
                { examples: "Padrões e causas" },
                {
                    p: "Padrões parecidos podem ter causas diferentes. A aba “Corrigir texto” testa todos os pares de conjuntos de caracteres, agrupa os pares que dão o mesmo texto e mostra o mais comum como causa.",
                },
            ],
        },
        lost: {
            title: "Texto que não tem volta",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD) é o caractere colocado no lugar de bytes que não puderam ser lidos. Nesse momento os bytes originais são descartados, então o que estava ali não volta de jeito nenhum.",
                },
                { examples: "Exemplos" },
                {
                    list: [
                        "Texto escrito em EUC-KR, Shift_JIS ou GBK e lido como UTF-8 vira quase todo �.",
                        "占쏙옙, 锟斤拷 e 鐃緒申 são texto com � que foi salvo como UTF-8 e lido como EUC-KR, GBK ou EUC-JP. Os caracteres originais já tinham se perdido antes disso.",
                        "??? — caracteres que não existiam no conjunto de caracteres viraram pontos de interrogação quando o texto foi salvo. Só restam os pontos de interrogação, então não dá para saber quais eram os originais.",
                        "Quando só parte do texto virou �, como em UTF-8 lido como EUC-KR, só o resto volta.",
                    ],
                },
                {
                    p: "Se você ainda tem o arquivo original, abra-o na aba “Corrigir texto”. Os bytes dele estão intactos, então, lido no conjunto de caracteres certo, ele volta inteiro.",
                },
            ],
        },
        prevent: {
            title: "Como evitar caracteres estranhos",
            summary: "Salvar em UTF-8 · CSV no Excel",
            blocks: [
                {
                    list: [
                        "Salve textos e arquivos em UTF-8. Quase todos os programas e páginas da web usados hoje leem UTF-8 por padrão.",
                        "Se um CSV em UTF-8 aparece com caracteres estranhos no Excel, salve-o com uma BOM no início — o Excel abre direto um CSV em UTF-8 com BOM. Abra o CSV na aba “Corrigir texto” e baixe-o, e a BOM é adicionada.",
                        'Declare o conjunto de caracteres de uma página da web com <meta charset="utf-8">.',
                        "Converta para UTF-8 na aba “Corrigir texto” os arquivos salvos em conjuntos de caracteres antigos (EUC-KR, Shift_JIS…), e eles não vão mais ficar desconfigurados.",
                        "Um nome de arquivo criado num Mac que aparece em outro lugar como ㅎㅏㄴㄱㅡㄹ não está desconfigurado — as letras dele foram salvas decompostas. Cole-o na aba “Corrigir texto” para recompô-las.",
                    ],
                },
            ],
        },
        how: {
            title: "O que esta ferramenta faz",
            summary: "Lê todos os pares e ordena por pontuação",
            blocks: [
                {
                    p: "Ela transforma o texto colado de volta em bytes em cada um dos {read} conjuntos de caracteres em que ele pode ter sido lido e lê esses bytes de novo em cada um dos {written} conjuntos em que eles podem ter sido escritos: todos os conjuntos de caracteres que os navegadores leem e o IBM437, em que eram escritos os nomes dos arquivos compactados em zip.",
                },
                {
                    p: "Cada leitura recebe uma pontuação pelo quanto parece texto de verdade — se o tipo de caractere muda no meio de uma palavra, se as letras são do idioma escolhido, se aparecem sequências de caracteres vistas só em texto desconfigurado, quantos caracteres se perderam — e as leituras são ordenadas. A pontuação não é mostrada; o primeiro candidato só é chamado de “Mais provável” quando está claramente à frente dos outros.",
                },
                {
                    list: [
                        "Texto desconfigurado duas ou três vezes é desfeito uma camada por vez.",
                        "Caracteres invisíveis que somem quando se copia texto desconfigurado, caracteres que viraram espaços e os caracteres de escape que faltam no ISO-2022-JP são repostos.",
                        "Em conjuntos de caracteres em que mais de uma sequência de bytes é lida como o mesmo caractere (Shift_JIS, Big5…), todas as sequências são testadas.",
                        "Letras salvas decompostas (NFD) são recompostas.",
                        "Texto que não está desconfigurado fica como está, com a mensagem “Este texto não parece desconfigurado.”",
                    ],
                },
                {
                    p: "Seu texto e seus arquivos são processados só neste dispositivo. Nada é enviado para lugar nenhum nem guardado neste dispositivo. Só ficam guardadas as suas configurações: o idioma original, a BOM e a última aba.",
                },
            ],
        },
    },
    shapes: {
        accent: "Ã ou Â antes de uma letra latina — idiomas europeus com acentos",
        korean: "Letras latinas com ì, ë, í e símbolos — coreano",
        japanese: "Letras latinas com æ, ã, è e símbolos — japonês ou chinês",
        russian: "Ð e Ñ se alternando — cirílico, como no russo",
        "korean-legacy":
            "Sequências curtas de letras latinas e símbolos (Ç, Ñ, ±, Û) — coreano num conjunto de caracteres antigo",
        "japanese-legacy": "Letras latinas com aspas e símbolos — japonês num conjunto de caracteres antigo",
        "russian-legacy": "Só letras latinas minúsculas com acentos — russo num conjunto de caracteres antigo",
        "japanese-sjis": "Kanjis raros como 縺 e 繧 com kana de meia largura — japonês em UTF-8",
        "chinese-gbk": "Caracteres chineses e kana sem sentido — chinês em UTF-8",
        "korean-euckr": "Hanja e hangul estranhos misturados com � — coreano em UTF-8, recuperável em parte",
        "lost-utf8": "Quase tudo � — texto num conjunto de caracteres antigo lido como UTF-8",
        "lost-pair": "占쏙옙 — caracteres já perdidos, salvos de novo",
    },
    original: "Original",
    garbled: "Desconfigurado",
    cause: "Causa",
    tryIt: "Experimentar",
};
