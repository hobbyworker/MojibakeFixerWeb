<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícone da aplicação"></p>

<h1 align="center">Reparador de texto mal codificado para a web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pt/services/mojibake-fixer/">Site</a> · <a href="https://hobbyworker.me/pt/projects/mojibake-fixer/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contacto</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <b>Português (Portugal)</b> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Um componente web que transforma texto mal codificado — o chamado mojibake, como `cafÃ©`, `ì•ˆë…•` ou `ÇÑ±Û` — de volta
no que foi escrito: «café», «안녕» e «한글». Cole o texto, e a ferramenta encontra o conjunto de caracteres em que foi
escrito e aquele em que foi lido por engano, desfaz textos mal codificados duas ou três vezes e avisa quando há
caracteres que se perderam de vez. Um ficheiro guardado num conjunto de caracteres antigo pode ser aberto, lido no
conjunto certo e guardado em UTF-8. Tudo acontece no navegador: o texto colado, os ficheiros abertos e o que é
recuperado nunca são enviados para lado nenhum.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="O Reparador de texto mal codificado na secção Reparar texto com «Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.» colado: o primeiro resultado, assinalado como Mais provável e Mal codificado 2 vezes, é «Le café est déjà fermé à midi.», com a sua causa — escrito em UTF-8, lido como Windows-1252, depois guardado em UTF-8 e lido de novo como Windows-1252 — e um botão de copiar, por cima do segundo resultado">
  </picture>
</p>

| Como aparece      | O que era  | O que aconteceu                                         |
| ----------------- | ---------- | ------------------------------------------------------- |
| `cafÃ©`           | café       | UTF-8 lido como Windows-1252                            |
| `ì•ˆë…•`          | 안녕       | Coreano em UTF-8 lido como Windows-1252                 |
| `æ—¥æœ¬èªž`       | 日本語     | Japonês em UTF-8 lido como Windows-1252                 |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет     | Russo em UTF-8 lido como Windows-1252                   |
| `ÇÑ±Û`            | 한글       | Coreano em EUC-KR lido como Windows-1252                |
| `Ïðèâåò`          | Привет     | Russo em Windows-1251 lido como Windows-1252            |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは | Japonês em UTF-8 lido como Shift_JIS                    |
| `浣犲ソ`          | 你好       | Chinês em UTF-8 lido como GBK                           |
| `cafÃƒÂ©`         | café       | UTF-8 lido como Windows-1252, duas vezes                |
| `�ѱ�`             | 한글       | Coreano em EUC-KR lido como UTF-8 — perdido             |
| `占쏙옙`          | —          | dois � guardados em UTF-8 e lidos como EUC-KR — perdido |

- **Reparar texto** — cole o texto mal codificado, e a procura começa assim que parar de escrever. O texto é convertido
  de volta nos bytes de cada um dos 36 conjuntos de caracteres com que pode ter sido lido, e esses bytes são lidos em
  cada um dos 37 em que pode ter sido escrito: todos os que os navegadores leem, e ainda IBM437, em que eram escritos os
  nomes de ficheiros zip. Cada leitura recebe uma pontuação conforme se parece com texto escrito no idioma escolhido, e
  os resultados são listados a começar pelo melhor; o primeiro só é indicado como **Mais provável** quando está
  claramente à frente. Cada resultado diz como o texto se estragou («Escrito em UTF-8, lido como Windows-1252.») e
  quantas outras combinações de conjuntos de caracteres dão o mesmo texto, e tem um botão de copiar. As pontuações não
  são mostradas.
- **Mal codificado mais de uma vez** — um texto mal codificado que foi guardado e voltou a estragar-se é desfeito uma
  camada de cada vez, até três, e cada camada tem a sua própria frase («Depois guardado em UTF-8 e lido de novo como
  Windows-1252.»).
- **Caracteres repostos** — são repostos os caracteres invisíveis que se perdem ao copiar texto mal codificado (bytes
  que o Windows-1252 mostra como nada, um espaço não separável que passou a espaço normal) e os caracteres de escape em
  falta no ISO-2022-JP. Nos conjuntos de caracteres em que mais de uma sequência de bytes é lida como o mesmo carácter
  (Shift_JIS, Big5, EUC-JP, GBK), todas as sequências são experimentadas.
- **O que não pode ser recuperado** — � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申` e `???` são reconhecidos, e a
  ferramenta explica porque é que o que lá estava se perdeu. Quando só uma parte do texto se perdeu, o resto é
  recuperado à volta dela, e os caracteres perdidos são contados.
- **Texto que não está mal codificado** — quando nenhum resultado se lê melhor do que o texto tal como está, a
  ferramenta diz «Este texto não parece mal codificado.» e mantém os resultados por trás de **Mostrar os resultados
  mesmo assim**.
- **Idioma original** — o idioma em que o texto estava antes de se estragar: o da página, por predefinição, um de 20 —
  coreano, japonês, chinês (simplificado e tradicional), inglês, espanhol, francês, português, alemão, italiano,
  neerlandês, sueco, indonésio, polaco, turco, vietnamita, russo, tailandês, árabe e hindi — ou qualquer idioma. Diz à
  ferramenta que letras usa um texto intacto e em que conjuntos de caracteres antigos é provável que tenha sido
  guardado.
- **Escolher os conjuntos de caracteres manualmente** — se souber em que conjunto de caracteres o texto foi escrito e em
  qual foi lido, leia-o de volta dessa forma.
- **Letras decompostas** — um nome de ficheiro criado num Mac que noutro lado aparece como `ㅎㅏㄴㄱㅡㄹ` (decomposto,
  NFD) volta a ser composto.
- **Ficheiros** — abra um ficheiro de texto na mesma caixa, ou largue-o na ferramenta, até 10 MB: TXT, CSV, SRT, SMI,
  HTML e outros. A caixa passa a ser o cartão do ficheiro, e a ferramenta indica em que conjunto de caracteres foi
  escrito — pela marca de ordem de bytes, ou lendo-o em todos os conjuntos de caracteres —, mostra como se lê o início
  em cada conjunto de caracteres que se pode escolher, pré-visualiza o ficheiro inteiro no escolhido e guarda-o em UTF-8
  (`name-utf8.csv`), com uma marca de ordem de bytes nos ficheiros CSV e TSV — o Excel abre corretamente um CSV em UTF-8
  que comece com uma —, ou sempre, ou nunca. Os fins de linha ficam como estão.
- **Guia** — a segunda secção explica porque é que o texto se estraga, como descobrir a causa pelo aspeto do texto mal
  codificado (dez aspetos, cada um mal codificado pelo próprio navegador quando a ferramenta abre, com **Experimentar**
  para recuperar um deles), que texto não pode ser recuperado, como evitar que o texto se estrague e o que a ferramenta
  faz.

<p align="center"><img src="../.github/file.png" width="720" alt="A secção Reparar texto com fruits.csv, de 80 bytes, aberto no lugar do texto: «Escrito em Shift_JIS.», depois Leituras possíveis — Shift_JIS escolhido, a ler-se como uma lista de frutas em japonês, depois EUC-JP com 24 caracteres ilegíveis, Big5 com 13, GBK e UTF-8 com 23 caracteres ilegíveis — e um botão para mais 29 conjuntos de caracteres, uma pré-visualização do ficheiro inteiro em Shift_JIS, a opção de BOM «Só CSV e TSV» e Transferir em UTF-8, guardado como fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="A secção Guia aberta em Descobrir a causa pelo aspeto: a lista de temas à esquerda e, à direita, os aspetos — café como cafÃ©, 안녕하세요, 日本語 e Привет em UTF-8 lidos como Windows-1252, e 한글 em EUC-KR lido como Windows-1252 — cada um com o que o identifica e um botão Experimentar"></p>

Todos os conjuntos de caracteres são lidos com os descodificadores do próprio navegador (`TextDecoder`), e a tabela que
converte caracteres de volta em bytes é construída a partir deles na primeira vez que é necessária — por isso, o que é
recuperado é o que esse navegador lê, e não é preciso transferir nada para isso. O IBM437, que nenhum navegador lê, vem
da tabela do Unicode (`CP437.TXT`). O coreano, o japonês e o chinês são pontuados conforme a frequência com que cada
sílaba hangul e cada carácter chinês é escrito, contada em treebanks do Universal Dependencies. A procura e a leitura de
ficheiros correm num Web Worker, para que a página não pare enquanto um texto longo ou um ficheiro grande é lido.

A ferramenta está disponível em 22 idiomas — inglês, coreano, japonês, chinês (simplificado e tradicional), alemão,
espanhol (de Espanha e da América Latina), francês, italiano, português (de Portugal e do Brasil), neerlandês, sueco,
polaco, russo, turco, árabe, hindi, tailandês, indonésio e vietnamita — e segue o idioma da página em que está inserida.
Nos outros idiomas, aparece em inglês. As cores seguem a definição de modo claro ou escuro do dispositivo, ou a da
própria página, quando esta a transmite.

O código-fonte deste repositório está sob a licença MIT, exceto a ordem das sílabas hangul e a dos caracteres chineses
em `src/domain/hangul.ts` e `src/domain/han.ts`: foram obtidas por contagem nos treebanks e, tal como eles, estão sob a
licença CC BY-SA 4.0 ([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)). O ícone no topo
é mostrado apenas como referência: não está abrangido pela licença MIT, mas pela CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e as compilações deste repositório não o incluem.

## Experimentar

O Reparador de texto mal codificado funciona em [hobbyworker.me](https://hobbyworker.me/pt/services/mojibake-fixer/), em
todos os 22 idiomas.

## Requisitos

- Um navegador atual: Chrome ou Edge 111 ou posterior, Safari 16.4 ou posterior, Firefox 114 ou posterior.
- Não é contactado nenhum endereço: a ferramenta não faz pedidos além do carregamento dos seus próprios ficheiros — o
  módulo, os seus chunks e o seu worker, todos da pasta onde está o módulo. Uma Content Security Policy tem de permitir
  esses ficheiros (`script-src 'self'`, e `worker-src 'self'` se a política o definir) e os estilos que o elemento
  coloca na sua própria shadow root (`style-src 'unsafe-inline'`).
- A cópia usa a área de transferência do navegador, à qual uma página só tem acesso por HTTPS (ou em `localhost`). Nos
  outros casos, um botão de copiar indica que não foi possível copiar, e o texto pode ser selecionado e copiado
  manualmente.

## Compilação

```sh
npm install
npm run dev     # a página de demonstração na porta 5196, com seletores de idioma, tema e largura
npm test        # testes unitários (Vitest)
npm run build   # dist/mojibake-fixer.js, os respetivos chunks, o worker e THIRD_PARTY_LICENSES.txt
```

A compilação e os testes foram verificados com o Node.js 24.

`dist/mojibake-fixer.js` é um módulo ES que inclui o Svelte e regista `<mojibake-fixer>` ao ser carregado. Ao lado dele
ficam os ficheiros que carrega quando são necessários: o seu worker (`mojibake-fixer-worker-….js`), o guia em inglês
(`mojibake-fixer-en-….js`) e, para cada um dos outros idiomas, os seus textos e o seu guia (dois ficheiros com o nome
`mojibake-fixer-ko-….js`). Mantenha-os na mesma pasta e distribua o `THIRD_PARTY_LICENSES.txt` juntamente com eles.

Os testes correm no Node, cujo `TextDecoder` lê EUC-KR, Big5, EUC-JP e Shift_JIS de forma diferente dos navegadores
(faltam-lhe milhares de caracteres que o Chrome tem). Os testes leem com um descodificador construído a partir do que o
Chrome leu em cada byte e em cada par de bytes, medido uma única vez e guardado em `tests/fixtures/chrome.json.gz`.

## Como utilizar

1. **Reparar texto**, a primeira secção: cole o texto mal codificado na caixa; a linha por cima indica que também aceita
   um ficheiro. Por baixo da caixa vazia, há alguns exemplos no idioma original à espera; carregue num deles para o
   experimentar.
2. Os resultados aparecem assim que parar de escrever, a começar pelo melhor. São mostrados cinco; **Mostrar mais N**
   mostra os restantes. Cada um diz como o texto se estragou — uma frase por cada vez que foi mal codificado — com
   etiquetas para o que foi feito pelo caminho: **Mal codificado 2 vezes**, **N caracteres perdidos**, **N caracteres
   invisíveis repostos**, **Caracteres de escape repostos**, **Letras recompostas**. **Mais N combinações que dão o
   mesmo texto** lista os outros pares de conjuntos de caracteres que o dão.
3. Carregue no botão de copiar do resultado que se lê corretamente. Se o texto for longo, só são mostrados os primeiros
   20 000 caracteres, e a cópia inclui o texto todo.
4. **Idioma original**, por cima da caixa, indica em que idioma estava o texto. De início, está escolhido o idioma da
   página; escolha outro, ou **Qualquer idioma**, quando o texto estiver noutro idioma — sobretudo um texto curto, que
   se pode ler como uma palavra de vários idiomas.
5. **Escolher os conjuntos de caracteres manualmente**, recolhido por baixo dos resultados: escolha **Escrito em** e
   **Lido como**, e o texto é lido de volta dessa forma. A ferramenta avisa quando os dois são iguais, ou quando o texto
   tem caracteres que não existem no conjunto de caracteres em que foi lido.
6. **Abrir ficheiro…**, ao lado do idioma original, abre um ficheiro na caixa; um ficheiro largado na ferramenta ou
   colado na caixa também é aberto. A caixa passa a ser o cartão do ficheiro (o botão **Apagar** do cartão volta a
   mostrar a caixa vazia), e a linha por baixo indica o que foi encontrado — escrito num conjunto de caracteres,
   assinalado por uma marca de ordem de bytes, só letras do alfabeto inglês, algarismos e símbolos, vazio, ou não é um
   ficheiro de texto. **Leituras possíveis** mostra o início do ficheiro em cinco conjuntos de caracteres, e
   **Mais N conjuntos de caracteres** nos restantes; escolha o que se lê corretamente. A pré-visualização mostra o
   ficheiro inteiro nesse conjunto de caracteres, com o número de caracteres que não puderam ser lidos.
7. Escolha o **BOM** — **Só CSV e TSV**, **Adicionar** ou **Omitir** — e carregue em **Transferir em UTF-8**.
8. **Guia**, a segunda secção, lista os temas e mostra o que for escolhido. **Experimentar** num aspeto coloca-o na
   caixa da secção Reparar texto e procura-o no idioma do exemplo.

## Como utilizar numa página

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

O elemento não tem atributos próprios.

- O idioma é o do `lang` do elemento ou do ascendente mais próximo — normalmente `<html lang>` — e muda com ele. Só
  quando nenhum elemento declara um idioma é que se usa o do navegador. Os idiomas são `en` `ko` `ja` `zh-hans`
  `zh-hant` `id` `es` (Espanha) `es-419` (América Latina) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl` `ru`
  `th` `ar` `nl` `sv` `tr` `hi`; etiquetas como `zh-TW` ou `pt-BR` são convertidas para o idioma correspondente. Em
  árabe, a ferramenta é disposta da direita para a esquerda, e os nomes dos conjuntos de caracteres, os dígitos e o
  código mantêm-se da esquerda para a direita; um texto colado mantém a sua própria direção.
- O modo claro ou escuro vem do `color-scheme` do CSS; por predefinição, é o do dispositivo. Para seguir o modo escuro
  da página, atribua ao elemento um `color-scheme`: `mojibake-fixer { color-scheme: inherit; }` herda o da página, ou
  use `mojibake-fixer { color-scheme: dark; }` enquanto a página estiver escura. Os navegadores sem `light-dark()`
  (Chrome e Edge antes da versão 123, Firefox antes da 120, Safari antes da 17.5) mostram as cores claras.
- O elemento ocupa toda a largura que o contentor lhe dá e reorganiza-se quando esta é estreita.
- O `localStorage` guarda um único item, `mojibake-fixer:preferences`: o idioma original, o BOM e a secção usada por
  último. O texto colado, os ficheiros abertos, os seus nomes e o que é recuperado nunca são guardados. Se o idioma
  original ou o BOM for alterado noutro separador do navegador, a ferramenta acompanha essa escolha.
- O endereço da página indica a secção que está aberta — `?tab=fix` ou `?tab=explain` — pelo que é possível criar uma
  ligação para cada uma. Sem `tab`, abre-se a secção usada por último. O elemento escreve o parâmetro com
  `history.replaceState` e deixa todos os outros parâmetros como estão. O que é colado nunca é posto no endereço.
- O que o utilizador faz é emitido como um evento `mojibake-fixer`, composed e com bubbling. O respetivo `detail` contém
  tipos, conjuntos de caracteres e números, nunca o texto colado, o que é recuperado, o nome de um ficheiro ou o seu
  conteúdo:

  | `detail.type` | Enviado                                                                                                                        | Outros campos                                                                                                                                                                                                                                                                                                |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `fix`         | quando um texto foi analisado e se mantém igual durante 1,5 s; o mesmo texto no mesmo idioma não é contado duas vezes seguidas | `verdict` (`intact` `sure` `unsure` `lost`), `count` — resultados, `written` e `read` — como o primeiro resultado foi mal codificado da primeira vez (ids de conjuntos de caracteres como `utf-8` e `windows-1252`, ou `none`), `layers` — quantas vezes foi mal codificado, `language` (um idioma ou `any`) |
  | `copy`        | quando é copiado um resultado, ou o que resultou de conjuntos de caracteres escolhidos manualmente                             | `source` (`candidate` `manual`), `rank` — `1` para o primeiro resultado, `0` para conjuntos de caracteres escolhidos manualmente                                                                                                                                                                             |
  | `manual`      | quando são escolhidos conjuntos de caracteres manualmente                                                                      | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                                                                          |
  | `file`        | quando é aberto um ficheiro                                                                                                    | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` — a primeira leitura, ou `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                                                                                   |
  | `charset`     | quando é escolhido para o ficheiro um conjunto de caracteres diferente do que foi encontrado primeiro                          | `charset`                                                                                                                                                                                                                                                                                                    |
  | `download`    | quando o ficheiro é guardado em UTF-8                                                                                          | `charset` — aquele em que foi lido, `bom` (`true` `false`)                                                                                                                                                                                                                                                   |
  | `setting`     | quando o idioma original ou o BOM é alterado                                                                                   | `setting` (`language` `bom`), `value` — um idioma, `any` ou `page`; ou `auto` `on` `off`                                                                                                                                                                                                                     |
  | `tab`         | quando é escolhida uma secção                                                                                                  | `tab` (`fix` `explain`)                                                                                                                                                                                                                                                                                      |
  | `explain`     | quando é aberto um tema do guia                                                                                                | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                                                                              |
  | `example`     | quando é experimentado um exemplo na secção Reparar texto                                                                      | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                                                                   |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` e os tipos `FixerEvent` e `Locale` são exportados.

Quem fizer a sua própria compilação pode acrescentar duas partes à ferramenta. `buttonRowItem()` devolve um componente
Svelte desenhado no fim da linha das secções (por exemplo, um botão redondo com a classe `icon-button`), e `footer()`
devolve um desenhado no fundo; cada um recebe o idioma que está a ser mostrado (`{ language }`, o tipo `PartProps`) e
fica dentro da shadow root da ferramenta, com as cores desta (as propriedades personalizadas `--mf-*`):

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

`src/app/index.ts` não regista nada, pelo que a subclasse pode ficar com o nome `mojibake-fixer`. O código-fonte está
escrito com os aliases de caminho definidos em `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) e carrega o
seu worker com `new Worker(new URL(…, import.meta.url))`; quem o compilar tem de definir os mesmos aliases e de
empacotar o worker (o Vite fá-lo).

## Estrutura

```
src/
├── domain/         os conjuntos de caracteres, a conversão de texto de volta em bytes e a nova leitura desses bytes, as camadas, o que é reposto, a pontuação, o que se perdeu, a deteção do conjunto de caracteres de um ficheiro, as preferências (sem entrada nem saída)
├── data/           os descodificadores do navegador, o IBM437, o worker e o que corre nele, o localStorage, a área de transferência, os ficheiros e as transferências, o endereço e o idioma da página
├── presentation/   o que a interface desenha: a reparação, o ficheiro, as secções, o guia e os seus exemplos, os eventos, o idioma
├── ui/             a interface (Svelte), os seus textos em 22 idiomas (words/), o guia em 22 idiomas (explain/)
└── app/            o elemento <mojibake-fixer> — index.ts é a API pública e não regista nada, main.ts é o ponto de entrada do bundle
tests/              Vitest — os textos mal codificados da experiência e outras amostras, texto mal codificado mais de uma vez, o que é reposto e o que se perde, ficheiros, as preferências e o endereço, os textos e o guia; fixtures/ contém o que o Chrome lê
scripts/            a verificação de que todos os imports apontam para dentro: ui → presentation → domain ← data
licenses/           a licença do Unicode para a tabela IBM437, a origem das ordens das sílabas hangul e dos caracteres chineses, e CC BY-SA 4.0
docs/               estes READMEs
index.html          a página de demonstração
```

Só `ui` e `app` importam o Svelte; `npm run check` garante-o. Os textos de cada idioma têm as mesmas chaves e os mesmos
marcadores de posição que o inglês; o verificador de tipos e os testes também o garantem.

## Limitações

- O que se perdeu não volta: � e `???` estão onde os caracteres originais foram descartados, antes de o texto chegar
  aqui. Se o ficheiro original ainda existir, abra-o em vez disso.
- Os resultados são ordenados por uma pontuação, não com certeza: um texto curto — uma ou duas palavras — pode ler-se
  como uma palavra de vários idiomas, e o resultado certo pode só aparecer em primeiro lugar com o idioma original certo
  escolhido.
- A má codificação é desfeita até três vezes.
- Só são desfeitos conjuntos de caracteres. Texto escapado de outras formas — entidades HTML, codificação por
  percentagem, Base64, escapes `\u` — não é descodificado.
- UTF-32, UTF-7 e EBCDIC não são lidos, porque os navegadores não os leem; ISO-8859-1 é lido como Windows-1252 e gb18030
  como GBK, tal como nos navegadores.
- Os ficheiros só são guardados em UTF-8; não é possível guardá-los num conjunto de caracteres antigo. Os ficheiros com
  mais de 10 MB não são abertos, e a pré-visualização mostra os primeiros 20 000 caracteres (a transferência inclui
  tudo).
- Os nomes dentro de um ficheiro zip são reparados quando colados como texto; os próprios ficheiros zip não são abertos.

## Licença

MIT — consulte [LICENSE](../LICENSE). A ordem das sílabas hangul e a dos caracteres chineses em `src/domain/hangul.ts` e
`src/domain/han.ts`: CC BY-SA 4.0 — consulte
[licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt). As licenças do Svelte, da tabela IBM437
do Unicode e destas ordens estão em `THIRD_PARTY_LICENSES.txt`, gerado pela compilação. O ícone no topo:
CC BY-SA 4.0 — consulte [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
