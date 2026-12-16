<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícone do app"></p>

<h1 align="center">Corretor de caracteres estranhos para a web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pt-br/services/mojibake-fixer/">Site</a> · <a href="https://hobbyworker.me/pt-br/projects/mojibake-fixer/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contato</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <b>Português (Brasil)</b> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Um componente web que transforma texto desconfigurado, cheio de caracteres estranhos — o chamado mojibake, como `cafÃ©`,
`ì•ˆë…•` ou `ÇÑ±Û` — de volta no que foi escrito: “café”, “안녕” e “한글”. Cole o texto, e a ferramenta descobre o
conjunto de caracteres em que ele foi escrito e aquele em que foi lido por engano, desfaz textos desconfigurados duas ou
três vezes e avisa quando há caracteres que se perderam de vez. Um arquivo salvo em um conjunto de caracteres antigo
pode ser aberto, lido no conjunto certo e salvo como UTF-8. Tudo acontece no navegador: o texto colado, os arquivos
abertos e o que é recuperado nunca são enviados a lugar nenhum.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="O Corretor de caracteres estranhos na aba Corrigir texto com “Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.” colado: o primeiro candidato, marcado como Mais provável e Desconfigurado 2 vezes, é “Le café est déjà fermé à midi.”, com a causa — escrito em UTF-8, lido como Windows-1252, depois salvo como UTF-8 e lido como Windows-1252 de novo — e um botão de copiar, acima do segundo candidato">
  </picture>
</p>

| Como aparece      | O que era  | O que aconteceu                                        |
| ----------------- | ---------- | ------------------------------------------------------ |
| `cafÃ©`           | café       | UTF-8 lido como Windows-1252                           |
| `ì•ˆë…•`          | 안녕       | Coreano em UTF-8 lido como Windows-1252                |
| `æ—¥æœ¬èªž`       | 日本語     | Japonês em UTF-8 lido como Windows-1252                |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет     | Russo em UTF-8 lido como Windows-1252                  |
| `ÇÑ±Û`            | 한글       | Coreano em EUC-KR lido como Windows-1252               |
| `Ïðèâåò`          | Привет     | Russo em Windows-1251 lido como Windows-1252           |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは | Japonês em UTF-8 lido como Shift_JIS                   |
| `浣犲ソ`          | 你好       | Chinês em UTF-8 lido como GBK                          |
| `cafÃƒÂ©`         | café       | UTF-8 lido como Windows-1252, duas vezes               |
| `�ѱ�`             | 한글       | Coreano em EUC-KR lido como UTF-8 — perdido            |
| `占쏙옙`          | —          | dois � salvos como UTF-8 e lidos como EUC-KR — perdido |

- **Corrigir texto** — cole o texto desconfigurado, e a busca começa assim que você para de digitar. O texto é
  transformado de volta nos bytes de cada um dos 36 conjuntos de caracteres em que ele pode ter sido lido, e esses bytes
  são lidos em cada um dos 37 em que ele pode ter sido escrito: todos os conjuntos de caracteres que os navegadores leem
  e o IBM437, em que eram escritos os nomes de arquivos zip. Cada leitura recebe uma pontuação pelo quanto parece texto
  escrito no idioma escolhido, e os candidatos são listados do melhor para o pior; o primeiro só é chamado de **Mais
  provável** quando está claramente à frente. Cada candidato diz como o texto ficou desconfigurado (“Escrito em UTF-8,
  lido como Windows-1252.”) e quantos outros pares de conjuntos de caracteres dão o mesmo texto, e tem um botão de
  copiar. A pontuação não é mostrada.
- **Desconfigurado mais de uma vez** — texto desconfigurado que foi salvo e se desconfigurou de novo é desfeito uma
  camada por vez, até três, e cada camada ganha uma frase própria (“Depois salvo como UTF-8 e lido como Windows-1252 de
  novo.”).
- **Caracteres repostos** — são repostos os caracteres invisíveis que somem quando se copia texto desconfigurado (bytes
  que o Windows-1252 mostra como nada, um espaço não separável que virou espaço comum) e os caracteres de escape que
  faltam no ISO-2022-JP. Em conjuntos de caracteres em que mais de uma sequência de bytes é lida como o mesmo caractere
  (Shift_JIS, Big5, EUC-JP, GBK), todas as sequências são testadas.
- **O que não tem volta** — � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申` e `???` são reconhecidos, e a ferramenta explica
  por que o que estava ali se perdeu. Quando só parte de um texto se perdeu, o resto volta em torno dela, e os
  caracteres perdidos são contados.
- **Texto que não está desconfigurado** — quando nenhum candidato fica mais legível que o texto como está, a ferramenta
  diz “Este texto não parece desconfigurado.” e deixa os candidatos guardados atrás de **Mostrar candidatos mesmo
  assim**.
- **Idioma original** — o idioma em que o texto estava antes de ficar desconfigurado: o da página, por padrão, um de 20
  — coreano, japonês, chinês (simplificado e tradicional), inglês, espanhol, francês, português, alemão, italiano,
  holandês, sueco, indonésio, polonês, turco, vietnamita, russo, tailandês, árabe e hindi — ou qualquer idioma. Ele diz
  à ferramenta quais letras um texto correto usa e em quais conjuntos de caracteres antigos o texto provavelmente foi
  guardado.
- **Escolher os conjuntos de caracteres manualmente** — quando você sabe em qual conjunto de caracteres o texto foi
  escrito e em qual foi lido, leia-o de volta desse jeito.
- **Letras decompostas** — um nome de arquivo criado num Mac que aparece em outro lugar como `ㅎㅏㄴㄱㅡㄹ` (decomposto,
  NFD) é recomposto.
- **Arquivos** — abra um arquivo de texto na mesma caixa, ou solte-o na ferramenta, até 10 MB: TXT, CSV, SRT, SMI, HTML
  e outros. A caixa vira o cartão do arquivo, e a ferramenta diz em qual conjunto de caracteres ele foi escrito — pela
  marca de ordem de bytes, ou lendo-o em todos os conjuntos de caracteres —, mostra como o início dele fica em cada
  conjunto de caracteres que pode ser escolhido, mostra uma prévia do arquivo inteiro no conjunto escolhido e o salva
  como UTF-8 (`name-utf8.csv`), com uma marca de ordem de bytes em arquivos CSV e TSV — o Excel abre direto um CSV em
  UTF-8 quando ele começa com uma —, ou sempre, ou nunca. As quebras de linha ficam como estão.
- **Guia** — a segunda aba explica por que o texto fica desconfigurado, como descobrir a causa pelo padrão do texto
  desconfigurado (dez padrões, cada um desconfigurado pelo próprio navegador quando a ferramenta abre, com
  **Experimentar** para recuperar um deles), qual texto não tem volta, como evitar caracteres estranhos e o que a
  ferramenta faz.

<p align="center"><img src="../.github/file.png" width="720" alt="A aba Corrigir texto com fruits.csv, de 80 bytes, aberto no lugar do texto: “Escrito em Shift_JIS.”, depois Leituras — Shift_JIS escolhido, lido como uma lista de frutas em japonês, depois EUC-JP com 24 caracteres ilegíveis, Big5 com 13, GBK e UTF-8 com 23 caracteres ilegíveis — e um botão para mais 29 conjuntos de caracteres, uma prévia do arquivo inteiro em Shift_JIS, a opção de BOM “Só CSV e TSV” e Baixar como UTF-8, salvo como fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="A aba Guia aberta em Descobrir a causa pelo padrão: a lista de tópicos à esquerda e, à direita, os padrões — café como cafÃ©, 안녕하세요, 日本語 e Привет em UTF-8 lidos como Windows-1252, e 한글 em EUC-KR lido como Windows-1252 — cada um com o que o identifica e um botão Experimentar"></p>

Todo conjunto de caracteres é lido com os decodificadores do próprio navegador (`TextDecoder`), e a tabela que
transforma caracteres de volta em bytes é montada a partir deles na primeira vez que é necessária — assim, o que é
recuperado é o que aquele navegador lê, e nada precisa ser baixado para isso. O IBM437, que nenhum navegador lê, vem da
tabela do Unicode (`CP437.TXT`). O coreano, o japonês e o chinês são pontuados pela frequência com que cada sílaba
hangul e cada caractere chinês é escrito, contada em treebanks do Universal Dependencies. A busca e a leitura de
arquivos rodam em um Web Worker, para que a página não trave enquanto um texto longo ou um arquivo grande é lido.

A ferramenta está disponível em 22 idiomas — inglês, coreano, japonês, chinês (simplificado e tradicional), alemão,
espanhol (da Espanha e da América Latina), francês, italiano, português (de Portugal e do Brasil), holandês, sueco,
polonês, russo, turco, árabe, hindi, tailandês, indonésio e vietnamita — e segue o idioma da página em que está
inserida. Nos outros idiomas, ela aparece em inglês. As cores seguem a configuração de modo claro ou escuro do
dispositivo, ou a da própria página, quando a página a repassa.

O código-fonte deste repositório está sob a licença MIT, exceto a ordem das sílabas hangul e a dos caracteres chineses
em `src/domain/hangul.ts` e `src/domain/han.ts`: elas foram obtidas por contagem nos treebanks e, assim como eles, estão
sob a licença CC BY-SA 4.0 ([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)). O ícone no
topo é mostrado apenas como referência: ele não está coberto pela licença MIT, mas pela CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e as compilações deste repositório não o incluem.

## Experimente

O Corretor de caracteres estranhos roda em [hobbyworker.me](https://hobbyworker.me/pt-br/services/mojibake-fixer/), em
todos os 22 idiomas.

## Requisitos

- Um navegador atual: Chrome ou Edge 111 ou posterior, Safari 16.4 ou posterior, Firefox 114 ou posterior.
- Nenhum endereço é acessado: a ferramenta não faz requisições além de carregar os próprios arquivos — o módulo, os
  chunks dele e o worker dele, todos da pasta em que o módulo está. Uma Content Security Policy precisa permitir esses
  arquivos (`script-src 'self'`, e `worker-src 'self'` se a política o definir) e os estilos que o elemento coloca na
  própria shadow root (`style-src 'unsafe-inline'`).
- A cópia usa a área de transferência do navegador, que uma página só tem por HTTPS (ou em `localhost`). Fora disso, um
  botão de copiar avisa que não conseguiu copiar, e o texto pode ser selecionado e copiado manualmente.

## Compilação

```sh
npm install
npm run dev     # a página de demonstração na porta 5196, com seletores de idioma, tema e largura
npm test        # testes unitários (Vitest)
npm run build   # dist/mojibake-fixer.js, os chunks dele, o worker dele e THIRD_PARTY_LICENSES.txt
```

A compilação e os testes foram verificados no Node.js 24.

`dist/mojibake-fixer.js` é um módulo ES que inclui o Svelte e registra `<mojibake-fixer>` ao ser carregado. Ao lado dele
ficam os arquivos que ele carrega quando necessário: o worker (`mojibake-fixer-worker-….js`), o guia em inglês
(`mojibake-fixer-en-….js`) e, para cada um dos outros idiomas, os textos e o guia dele (dois arquivos com o nome
`mojibake-fixer-ko-….js`). Mantenha todos na mesma pasta e distribua o `THIRD_PARTY_LICENSES.txt` junto com eles.

Os testes rodam no Node, cujo `TextDecoder` lê EUC-KR, Big5, EUC-JP e Shift_JIS de um jeito diferente dos navegadores
(faltam nele milhares de caracteres que o Chrome tem). Os testes leem com um decodificador montado a partir do que o
Chrome leu para cada byte e cada par de bytes, medido uma única vez e guardado em `tests/fixtures/chrome.json.gz`.

## Como usar

1. **Corrigir texto**, a primeira aba: cole o texto desconfigurado na caixa; a linha acima dela diz que ela também
   aceita um arquivo. Alguns exemplos no idioma original ficam esperando embaixo da caixa vazia; clique em um para
   experimentar.
2. Os candidatos aparecem assim que você para de digitar, do melhor para o pior. Cinco são mostrados; **Mostrar mais N**
   mostra o resto. Cada um diz como o texto ficou desconfigurado — uma frase para cada vez que ele se desconfigurou —
   com etiquetas para o que foi feito no caminho: **Desconfigurado 2 vezes**, **N caracteres perdidos**, **N caracteres
   invisíveis repostos**, **Caracteres de escape que faltavam repostos**, **Letras recompostas**. **Mais N caminhos para
   o mesmo texto** lista os outros pares de conjuntos de caracteres que dão esse texto.
3. Clique no botão de copiar do candidato que estiver legível. Se o texto for longo, só os primeiros 20.000 caracteres
   são mostrados, e a cópia leva o texto inteiro.
4. **Idioma original**, acima da caixa, diz em que idioma o texto estava. No início, vem escolhido o idioma da página;
   escolha outro, ou **Qualquer idioma**, quando o texto estiver em outro idioma — principalmente um texto curto, que
   pode ser lido como uma palavra de vários idiomas.
5. **Escolher os conjuntos de caracteres manualmente**, recolhido abaixo dos candidatos: escolha **Escrito em** e **Lido
   como**, e o texto é lido de volta desse jeito. A ferramenta avisa quando os dois são iguais, ou quando o texto tem
   caracteres que não existem no conjunto de caracteres em que ele foi lido.
6. **Abrir arquivo…**, ao lado do idioma original, abre um arquivo na caixa; um arquivo solto na ferramenta ou colado na
   caixa também abre. A caixa vira o cartão do arquivo (o botão **Limpar** do cartão traz a caixa vazia de volta), e a
   linha abaixo dele diz o que foi encontrado — escrito em um conjunto de caracteres, marcado por uma marca de ordem de
   bytes, só letras sem acento, números e símbolos, vazio, ou não é um arquivo de texto. **Leituras** mostra o início
   dele em cinco conjuntos de caracteres, e **Mais N conjuntos de caracteres** nos demais; escolha o que fica legível. A
   prévia mostra o arquivo inteiro nesse conjunto de caracteres, com quantos caracteres não puderam ser lidos.
7. Escolha a **BOM** — **Só CSV e TSV**, **Adicionar** ou **Omitir** — e clique em **Baixar como UTF-8**.
8. **Guia**, a segunda aba, lista os tópicos e mostra o que for escolhido. **Experimentar** em um padrão coloca esse
   padrão na caixa da aba Corrigir texto e faz a busca no idioma do exemplo.

## Como usar em uma página

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

O elemento não tem atributos próprios.

- O idioma é o do `lang` do elemento ou do ancestral mais próximo — normalmente `<html lang>` — e muda junto com ele. Só
  quando nenhum elemento declara um idioma é que o do navegador é usado. Os idiomas são `en` `ko` `ja` `zh-hans`
  `zh-hant` `id` `es` (Espanha) `es-419` (América Latina) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl` `ru`
  `th` `ar` `nl` `sv` `tr` `hi`; tags como `zh-TW` ou `pt-BR` são mapeadas para o idioma correspondente. Em árabe, a
  ferramenta é disposta da direita para a esquerda, e os nomes dos conjuntos de caracteres, os dígitos e o código
  continuam da esquerda para a direita; um texto colado mantém a própria direção.
- O modo claro ou escuro vem do `color-scheme` do CSS; por padrão, é o do dispositivo. Para seguir o modo escuro da
  página, dê ao elemento um `color-scheme`: `mojibake-fixer { color-scheme: inherit; }` herda o da página, ou use
  `mojibake-fixer { color-scheme: dark; }` enquanto a página estiver escura. Navegadores sem `light-dark()` (Chrome e
  Edge antes da versão 123, Firefox antes da 120, Safari antes da 17.5) mostram as cores claras.
- O elemento ocupa toda a largura que o contêiner lhe dá e se reorganiza quando ela é estreita.
- O `localStorage` guarda um único item, `mojibake-fixer:preferences`: o idioma original, a BOM e a aba usada por
  último. O texto colado, os arquivos abertos, os nomes deles e o que é recuperado nunca são guardados. Se o idioma
  original ou a BOM for alterado em outra aba do navegador, a ferramenta acompanha essa escolha.
- O endereço da página diz qual aba está aberta — `?tab=fix` ou `?tab=explain` — de modo que é possível criar um link
  para cada uma. Sem `tab`, a aba usada por último é aberta. O elemento escreve o parâmetro com `history.replaceState` e
  deixa todos os outros parâmetros como estão. O que é colado nunca é colocado no endereço.
- O que o usuário faz sai como um evento `mojibake-fixer`, composed e com bubbling. O `detail` dele contém tipos,
  conjuntos de caracteres e números, nunca o texto colado, o que é recuperado, o nome de um arquivo ou o conteúdo dele:

  | `detail.type` | Enviado                                                                                                               | Outros campos                                                                                                                                                                                                                                                                                                |
  | ------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `fix`         | quando um texto foi analisado e fica igual por 1,5 s; o mesmo texto no mesmo idioma não é contado duas vezes seguidas | `verdict` (`intact` `sure` `unsure` `lost`), `count` — candidatos, `written` e `read` — como o primeiro candidato se desconfigurou da primeira vez (ids de conjuntos de caracteres como `utf-8` e `windows-1252`, ou `none`), `layers` — quantas vezes ele se desconfigurou, `language` (um idioma ou `any`) |
  | `copy`        | quando um candidato, ou o resultado de conjuntos de caracteres escolhidos manualmente, é copiado                      | `source` (`candidate` `manual`), `rank` — `1` para o primeiro candidato, `0` para conjuntos de caracteres escolhidos manualmente                                                                                                                                                                             |
  | `manual`      | quando conjuntos de caracteres são escolhidos manualmente                                                             | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                                                                          |
  | `file`        | quando um arquivo é aberto                                                                                            | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` — a primeira leitura, ou `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                                                                                   |
  | `charset`     | quando é escolhido para o arquivo um conjunto de caracteres diferente do identificado primeiro                        | `charset`                                                                                                                                                                                                                                                                                                    |
  | `download`    | quando o arquivo é salvo como UTF-8                                                                                   | `charset` — aquele em que ele foi lido, `bom` (`true` `false`)                                                                                                                                                                                                                                               |
  | `setting`     | quando o idioma original ou a BOM é alterado                                                                          | `setting` (`language` `bom`), `value` — um idioma, `any` ou `page`; ou `auto` `on` `off`                                                                                                                                                                                                                     |
  | `tab`         | quando uma aba é escolhida                                                                                            | `tab` (`fix` `explain`)                                                                                                                                                                                                                                                                                      |
  | `explain`     | quando um tópico do guia é aberto                                                                                     | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                                                                              |
  | `example`     | quando um exemplo é testado na aba Corrigir texto                                                                     | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                                                                   |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` e os tipos `FixerEvent` e `Locale` são exportados.

Quem fizer a própria compilação pode acrescentar duas partes à ferramenta. `buttonRowItem()` retorna um componente
Svelte desenhado no fim da linha de abas (por exemplo, um botão redondo com a classe `icon-button`), e `footer()`
retorna um desenhado na parte de baixo; cada um recebe o idioma que está sendo exibido (`{ language }`, o tipo
`PartProps`) e fica dentro da shadow root da ferramenta, com as cores dela (as propriedades personalizadas `--mf-*`):

```ts
import { defineMojibakeFixer, MojibakeFixerElement } from "./src/app/index.ts";
import Footer from "./Footer.svelte";

class MyMojibakeFixer extends MojibakeFixerElement {
  protected footer() {
    return Footer;
  }
}
defineMojibakeFixer("mojibake-fixer", MyMojibakeFixer);
```

`src/app/index.ts` não registra nada, então a subclasse pode ficar com o nome `mojibake-fixer`. O código-fonte foi
escrito com os aliases de caminho definidos em `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) e carrega o
worker com `new Worker(new URL(…, import.meta.url))`; quem for compilá-lo precisa dos mesmos aliases e tem de empacotar
o worker (o Vite faz isso).

## Estrutura

```
src/
├── domain/         os conjuntos de caracteres, a transformação de texto de volta em bytes e a nova leitura deles, as camadas, o que é reposto, a pontuação, o que se perdeu, a identificação do conjunto de caracteres de um arquivo, as preferências (sem entrada nem saída)
├── data/           os decodificadores do navegador, o IBM437, o worker e o que roda nele, o localStorage, a área de transferência, os arquivos e os downloads, o endereço e o idioma da página
├── presentation/   o que a interface desenha: a correção, o arquivo, as abas, o guia e seus exemplos, os eventos, o idioma
├── ui/             a interface (Svelte), seus textos em 22 idiomas (words/), o guia em 22 idiomas (explain/)
└── app/            o elemento <mojibake-fixer> — index.ts é a API pública e não registra nada, main.ts é o ponto de entrada do bundle
tests/              Vitest — os textos desconfigurados do experimento e outras amostras, texto desconfigurado mais de uma vez, o que é reposto e o que se perde, arquivos, as preferências e o endereço, os textos e o guia; fixtures/ guarda o que o Chrome lê
scripts/            a verificação de que todo import aponta para dentro: ui → presentation → domain ← data
licenses/           a licença do Unicode para a tabela IBM437, a origem das ordens das sílabas hangul e dos caracteres chineses, e CC BY-SA 4.0
docs/               estes READMEs
index.html          a página de demonstração
```

Só `ui` e `app` importam o Svelte; `npm run check` garante isso. Os textos de cada idioma têm as mesmas chaves e os
mesmos placeholders que o inglês; o verificador de tipos e os testes também garantem isso.

## Limitações

- O que se perdeu não volta: � e `???` ficam onde os caracteres originais foram descartados, antes de o texto chegar
  aqui. Se o arquivo original ainda existir, abra-o em vez disso.
- Os candidatos são ordenados por uma pontuação, não com certeza: um texto curto — uma ou duas palavras — pode ser lido
  como uma palavra de vários idiomas, e o candidato certo pode só vir em primeiro com o idioma original certo escolhido.
- A desconfiguração é desfeita até três vezes.
- Só conjuntos de caracteres são desfeitos. Texto escapado de outras formas — entidades HTML, codificação percentual,
  Base64, escapes `\u` — não é decodificado.
- UTF-32, UTF-7 e EBCDIC não são lidos, já que os navegadores não os leem; ISO-8859-1 é lido como Windows-1252 e gb18030
  como GBK, como fazem os navegadores.
- Os arquivos só são salvos como UTF-8; salvar em um conjunto de caracteres antigo não é oferecido. Arquivos maiores que
  10 MB não são abertos, e a prévia mostra os primeiros 20.000 caracteres (o arquivo baixado tem tudo).
- Os nomes dentro de um arquivo zip são corrigidos quando colados como texto; os próprios arquivos zip não são abertos.

## Licença

MIT — veja [LICENSE](../LICENSE). A ordem das sílabas hangul e a dos caracteres chineses em `src/domain/hangul.ts` e
`src/domain/han.ts`: CC BY-SA 4.0 — veja [licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt).
As licenças do Svelte, da tabela IBM437 do Unicode e dessas ordens estão em `THIRD_PARTY_LICENSES.txt`, gerado pela
compilação. O ícone no topo: CC BY-SA 4.0 — veja [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
