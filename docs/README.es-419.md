<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícono de la app"></p>

<h1 align="center">Reparador de texto mal codificado para la web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="WHATWG Encoding Standard" src="https://img.shields.io/badge/WHATWG-Encoding%20Standard-F2742B">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/es-419/services/mojibake-fixer/">Sitio web</a> · <a href="https://hobbyworker.me/es-419/projects/mojibake-fixer/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contacto</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <b>Español (Latinoamérica)</b> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un componente web que devuelve el texto mal codificado —el mojibake, como `cafÃ©`, `ì•ˆë…•` o `ÇÑ±Û`— a lo que se
escribió: “café”, “안녕” y “한글”. Pega el texto y la herramienta encuentra el conjunto de caracteres en que se escribió
y aquel con el que se leyó por error, deshace el texto mal codificado dos o tres veces y avisa cuando hay caracteres que
se perdieron para siempre. También se puede abrir un archivo guardado en un conjunto de caracteres antiguo, leerlo con
el correcto y guardarlo en UTF-8. Todo ocurre en el navegador: el texto pegado, los archivos abiertos y lo que se
recupera no se envían nunca a ningún lugar.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Reparador de texto mal codificado en la pestaña Arreglar texto con “Le cafÃƒÂ© est dÃƒÂ©jÃƒÂ  fermÃƒÂ© ÃƒÂ  midi.” pegado: el primer resultado, marcado como Más probable y Mal codificado 2 veces, es “Le café est déjà fermé à midi.”, con su causa —escrito en UTF-8, leído como Windows-1252; luego guardado en UTF-8 y leído de nuevo como Windows-1252— y un botón de copiar, arriba del segundo resultado">
  </picture>
</p>

| Cómo se ve        | Qué era    | Qué pasó                                                |
| ----------------- | ---------- | ------------------------------------------------------- |
| `cafÃ©`           | café       | UTF-8 leído como Windows-1252                           |
| `ì•ˆë…•`          | 안녕       | Coreano en UTF-8 leído como Windows-1252                |
| `æ—¥æœ¬èªž`       | 日本語     | Japonés en UTF-8 leído como Windows-1252                |
| `ÐŸÑ€Ð¸Ð²ÐµÑ‚`    | Привет     | Ruso en UTF-8 leído como Windows-1252                   |
| `ÇÑ±Û`            | 한글       | Coreano en EUC-KR leído como Windows-1252               |
| `Ïðèâåò`          | Привет     | Ruso en Windows-1251 leído como Windows-1252            |
| `縺薙ｓ縺ｫ縺｡縺ｯ` | こんにちは | Japonés en UTF-8 leído como Shift_JIS                   |
| `浣犲ソ`          | 你好       | Chino en UTF-8 leído como GBK                           |
| `cafÃƒÂ©`         | café       | UTF-8 leído como Windows-1252, dos veces                |
| `�ѱ�`             | 한글       | Coreano en EUC-KR leído como UTF-8 — perdido            |
| `占쏙옙`          | —          | dos � guardados en UTF-8 y leídos como EUC-KR — perdido |

- **Arreglar texto**: pega el texto mal codificado y la búsqueda empieza en cuanto dejas de escribir. El texto se vuelve
  a convertir en los bytes de cada uno de los 36 conjuntos de caracteres con los que pudo leerse, y esos bytes se leen
  con cada uno de los 37 en que pudo escribirse: todos los que leen los navegadores, más IBM437, en el que se escribían
  los nombres de archivo de los zip. Cada lectura recibe una puntuación según cuánto se parece a un texto escrito en el
  idioma seleccionado, y los resultados se ordenan del mejor al peor; el primero solo se marca como **Más probable**
  cuando está claramente por delante. Cada resultado indica cómo se dañó el texto (“Escrito en UTF-8, leído como
  Windows-1252.”) y cuántas otras combinaciones de conjuntos de caracteres dan el mismo texto, y tiene un botón de
  copiar. Las puntuaciones no se muestran.
- **Mal codificado más de una vez**: el texto mal codificado que se guardó y se volvió a dañar se deshace capa por capa,
  hasta tres, y cada capa tiene su propia oración (“Luego guardado en UTF-8 y leído de nuevo como Windows-1252.”).
- **Lo que se restaura**: los caracteres invisibles que se pierden al copiar texto mal codificado (bytes que
  Windows-1252 no muestra, un espacio de no separación que se convirtió en un espacio normal) y los caracteres de escape
  que le faltan a ISO-2022-JP. En los conjuntos de caracteres en los que más de una secuencia de bytes se lee como el
  mismo carácter (Shift_JIS, Big5, EUC-JP, GBK), se prueban todas las secuencias.
- **Lo que no puede volver**: se reconocen � (U+FFFD), `占쏙옙` / `锟斤拷` / `鐃緒申` y `???`, y la herramienta explica
  por qué se perdió lo que había ahí. Cuando solo se perdió una parte del texto, el resto se recupera a su alrededor y
  se cuentan los caracteres perdidos.
- **Texto que no está mal codificado**: cuando ningún resultado se lee mejor que el texto tal como está, la herramienta
  muestra “Este texto no parece mal codificado.” y deja los resultados detrás de **Mostrar los resultados de todas
  formas**.
- **Idioma original**: el idioma en que estaba el texto antes de dañarse. Puede ser el de la página, que es el
  predeterminado; uno de 20 —coreano, japonés, chino (simplificado y tradicional), inglés, español, francés, portugués,
  alemán, italiano, neerlandés, sueco, indonesio, polaco, turco, vietnamita, ruso, tailandés, árabe e hindi—, o
  cualquier idioma. Con él, la herramienta sabe qué letras usa un texto en buen estado y en qué conjuntos de caracteres
  antiguos es probable que se guardara.
- **Elegir los conjuntos de caracteres manualmente**: cuando sabes en qué conjunto de caracteres se escribió el texto y
  con cuál se leyó, puedes leerlo de vuelta de esa forma.
- **Letras separadas**: un nombre de archivo creado en una Mac que en otro lugar aparece como `ㅎㅏㄴㄱㅡㄹ`
  (descompuesto, NFD) se vuelve a componer.
- **Archivos**: abre un archivo de texto en el mismo cuadro, o suéltalo en la herramienta, de hasta 10 MB: TXT, CSV,
  SRT, SMI, HTML y más. El cuadro se convierte en la tarjeta del archivo, y la herramienta indica en qué conjunto de
  caracteres se escribió —por su marca de orden de bytes o leyéndolo con todos los conjuntos de caracteres—, muestra
  cómo se lee su inicio en cada conjunto de caracteres entre los que puedes elegir, muestra una vista previa del archivo
  completo con el seleccionado y lo guarda en UTF-8 (`name-utf8.csv`), con una marca de orden de bytes en los archivos
  CSV y TSV —Excel abre bien un CSV en UTF-8 si empieza con una—, o siempre, o nunca. Los finales de línea se dejan como
  están.
- **Guía**: la segunda pestaña explica por qué se daña el texto, cómo encontrar la causa por el aspecto del texto mal
  codificado (diez aspectos, que el propio navegador daña al abrir la herramienta, cada uno con **Probar** para
  recuperarlo), qué texto no se puede recuperar, cómo evitar que el texto se dañe y qué hace la herramienta.

<p align="center"><img src="../.github/file.png" width="720" alt="La pestaña Arreglar texto con fruits.csv, de 80 bytes, abierto en lugar del texto: “Escrito en Shift_JIS.”; después, Posibles lecturas —Shift_JIS seleccionado, que se lee como una lista de frutas en japonés; después, EUC-JP con 24 caracteres ilegibles, Big5 con 13, GBK y UTF-8 con 23 caracteres ilegibles— y un botón para 29 conjuntos de caracteres más, una vista previa del archivo completo en Shift_JIS, la opción del BOM “Solo CSV y TSV” y Descargar en UTF-8, que lo guarda como fruits-utf8.csv"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="La pestaña Guía abierta en Encontrar la causa por su aspecto: la lista de temas a la izquierda y, a la derecha, los aspectos —café como cafÃ©, 안녕하세요, 日本語 y Привет en UTF-8 leídos como Windows-1252, y 한글 en EUC-KR leído como Windows-1252—, cada uno con lo que lo distingue y un botón Probar"></p>

Todos los conjuntos de caracteres se leen con los decodificadores del propio navegador (`TextDecoder`), y la tabla que
vuelve a convertir los caracteres en bytes se crea a partir de ellos la primera vez que se necesita; así, lo que se
recupera es lo que lee ese navegador, y no hay que descargar nada para ello. IBM437, que ningún navegador lee, proviene
de la tabla de Unicode (`CP437.TXT`). El coreano, el japonés y el chino se puntúan según la frecuencia con la que se
escribe cada sílaba hangul y cada sinograma, contada en treebanks de Universal Dependencies. La búsqueda y la lectura de
archivos se ejecutan en un Web Worker, así que la página no se detiene mientras se lee un texto largo o un archivo
grande.

La herramienta está disponible en 22 idiomas —inglés, coreano, japonés, chino (simplificado y tradicional), alemán,
español (España y Latinoamérica), francés, italiano, portugués (Portugal y Brasil), neerlandés, sueco, polaco, ruso,
turco, árabe, hindi, tailandés, indonesio y vietnamita— y sigue el idioma de la página en la que está. En los demás
idiomas se muestra en inglés. Sus colores siguen la configuración de modo claro u oscuro del dispositivo, o la de la
propia página cuando esta se la pasa.

El código fuente de este repositorio tiene licencia MIT, salvo el orden de las sílabas hangul y el de los sinogramas de
`src/domain/hangul.ts` y `src/domain/han.ts`: se obtuvieron contando en los treebanks y, al igual que ellos, tienen
licencia CC BY-SA 4.0 ([`licenses/universal-dependencies.txt`](../licenses/universal-dependencies.txt)). El ícono de
arriba se muestra solo como referencia: no está cubierto por la licencia MIT, sino por CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), y las compilaciones de este repositorio no lo incluyen.

## Pruébalo

El Reparador de texto mal codificado funciona en
[hobbyworker.me](https://hobbyworker.me/es-419/services/mojibake-fixer/), en los 22 idiomas.

## Requisitos

- Un navegador actual: Chrome o Edge 111 o posterior, Safari 16.4 o posterior, Firefox 114 o posterior.
- No se conecta a ningún lugar: la herramienta no hace ninguna solicitud aparte de cargar sus propios archivos —el
  módulo, sus fragmentos y su worker, todos de la carpeta en la que está el módulo—. Una Content Security Policy tiene
  que permitir esos archivos (`script-src 'self'`, y `worker-src 'self'` si la política lo define) y los estilos que el
  elemento pone en su propio shadow root (`style-src 'unsafe-inline'`).
- Para copiar se usa el portapapeles del navegador, al que una página solo tiene acceso por HTTPS (o en `localhost`). En
  otros casos, el botón de copiar indica que no pudo copiar, y el texto se puede seleccionar y copiar manualmente.

## Compilación

```sh
npm install
npm run dev     # la página de demostración en el puerto 5196, con selectores de idioma, tema y ancho
npm test        # pruebas unitarias (Vitest)
npm run build   # dist/mojibake-fixer.js, sus fragmentos, su worker y THIRD_PARTY_LICENSES.txt
```

La compilación y las pruebas se verificaron con Node.js 24.

`dist/mojibake-fixer.js` es un módulo ES que incluye Svelte y registra `<mojibake-fixer>` al cargarse. Junto a él están
los archivos que carga cuando se necesitan: su worker (`mojibake-fixer-worker-….js`), la guía en inglés
(`mojibake-fixer-en-….js`) y, para cada uno de los demás idiomas, sus textos y su guía (dos archivos llamados
`mojibake-fixer-ko-….js`). Mantenlos en una misma carpeta y distribuye `THIRD_PARTY_LICENSES.txt` con ellos.

Las pruebas se ejecutan en Node, cuyo `TextDecoder` lee EUC-KR, Big5, EUC-JP y Shift_JIS de forma distinta a los
navegadores (le faltan miles de caracteres que Chrome sí tiene). Por eso leen con un decodificador hecho a partir de lo
que Chrome leyó para cada byte y cada par de bytes, medido una sola vez en `tests/fixtures/chrome.json.gz`.

## Uso

1. **Arreglar texto**, la primera pestaña: pega el texto mal codificado en el cuadro; la línea de arriba indica que
   también acepta un archivo. Debajo del cuadro vacío hay algunos ejemplos en el idioma original; presiona uno para
   probarlo.
2. Los resultados aparecen en cuanto dejas de escribir, del mejor al peor. Se muestran cinco; **Mostrar N más** muestra
   el resto. Cada uno indica cómo se dañó el texto —una oración por cada vez que se codificó mal— con etiquetas de lo
   que se hizo en el proceso: **Mal codificado 2 veces**, **N caracteres perdidos**, **N caracteres invisibles
   restaurados**, **Caracteres de escape restaurados**, **Letras recompuestas**. **N combinaciones más que dan el mismo
   texto** enumera las otras combinaciones de conjuntos de caracteres que lo dan.
3. Presiona el botón de copiar del que se lea bien. Si el texto era largo, solo se muestran sus primeros 20,000
   caracteres, y al copiar se copia todo.
4. **Idioma original**, arriba del cuadro, indica en qué idioma estaba el texto. Al principio está seleccionado el
   idioma de la página; selecciona otro, o **Cualquier idioma**, cuando el texto esté en otro, sobre todo si es corto,
   porque puede leerse como una palabra de varios idiomas.
5. **Elegir los conjuntos de caracteres manualmente**, contraído debajo de los resultados: selecciona **Escrito en** y
   **Leído como**, y el texto se lee de vuelta de esa forma. Avisa cuando los dos son iguales o cuando el texto tiene
   caracteres que no existen en el conjunto de caracteres con el que se leyó.
6. **Abrir archivo…**, junto al idioma original, abre un archivo en el cuadro; también se abre un archivo que se suelte
   en la herramienta o se pegue en el cuadro. El cuadro se convierte en la tarjeta del archivo —su botón **Borrar**
   vuelve a dejar el cuadro vacío— y la línea de abajo indica qué se encontró: escrito en un conjunto de caracteres,
   marcado con una marca de orden de bytes, solo letras del alfabeto inglés, números y símbolos, vacío o que no es un
   archivo de texto. **Posibles lecturas** muestra su inicio en cinco conjuntos de caracteres, y
   **N conjuntos de caracteres más**, en el resto; selecciona el que se lea bien. La vista previa muestra el archivo
   completo en ese conjunto de caracteres, con cuántos caracteres no se pudieron leer.
7. Selecciona el **BOM** —**Solo CSV y TSV**, **Agregar** u **Omitir**— y presiona **Descargar en UTF-8**.
8. **Guía**, la segunda pestaña, enumera los temas y muestra el seleccionado. **Probar** en un aspecto lo pone en el
   cuadro de la pestaña Arreglar texto y lo busca en el idioma del ejemplo.

## Uso en una página

```html
<script type="module" src="mojibake-fixer.js"></script>
<mojibake-fixer></mojibake-fixer>
```

El elemento no tiene atributos propios.

- El idioma es el `lang` del elemento o el del ancestro más cercano —normalmente `<html lang>`— y cambia con él. Solo
  cuando ningún elemento declara un idioma se usa el del navegador. Los idiomas son `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (España) `es-419` (Latinoamérica) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl` `ru` `th` `ar`
  `nl` `sv` `tr` `hi`; las etiquetas como `zh-TW` o `pt-BR` se asignan al que corresponde. En árabe, la herramienta se
  dispone de derecha a izquierda, y los nombres de los conjuntos de caracteres, los dígitos y el código se mantienen de
  izquierda a derecha; un texto pegado conserva su propia dirección.
- El modo claro u oscuro viene del `color-scheme` de CSS, que de forma predeterminada es la configuración del
  dispositivo. Para que siga el modo oscuro de la página, asígnale uno al elemento:
  `mojibake-fixer { color-scheme: inherit; }` toma el de la página, o bien `mojibake-fixer { color-scheme: dark; }`
  mientras la página esté en modo oscuro. Los navegadores sin `light-dark()` (Chrome y Edge anteriores a la versión 123,
  Firefox anterior a la 120, Safari anterior a la 17.5) muestran los colores claros.
- El elemento ocupa el ancho que le da su contenedor y se reorganiza cuando este es angosto.
- `localStorage` guarda una sola entrada, `mojibake-fixer:preferences`: el idioma original, el BOM y la última pestaña
  usada. El texto pegado, los archivos abiertos, sus nombres y lo que se recupera no se guardan nunca. Un idioma
  original o un BOM seleccionados en otra pestaña del navegador se aplican también aquí.
- La dirección de la página indica qué pestaña está abierta (`?tab=fix` o `?tab=explain`), de modo que se puede enlazar
  a cada una. Sin `tab`, se abre la última pestaña usada. El elemento escribe el parámetro con `history.replaceState` y
  deja los demás como están. Lo que se pega no se pone nunca en la dirección.
- Lo que hace el usuario se emite como un evento `mojibake-fixer` que burbujea y es composed. Su `detail` contiene
  tipos, conjuntos de caracteres y números, nunca el texto pegado, lo que se recupera, el nombre de un archivo ni su
  contenido:

  | `detail.type` | Se envía                                                                                                                     | Otros campos                                                                                                                                                                                                                                                                                            |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `fix`         | cuando se buscó un texto y lleva 1.5 segundos sin cambiar; el mismo texto en el mismo idioma no se cuenta dos veces seguidas | `verdict` (`intact` `sure` `unsure` `lost`), `count` — el número de resultados, `written` y `read` — cómo se dañó por primera vez el primer resultado (id de conjuntos de caracteres como `utf-8` y `windows-1252`, o `none`), `layers` — cuántas veces se codificó mal, `language` (un idioma o `any`) |
  | `copy`        | cuando se copia un resultado, o lo que dan los conjuntos de caracteres elegidos manualmente                                  | `source` (`candidate` `manual`), `rank` — `1` para el primer resultado, `0` para los conjuntos de caracteres elegidos manualmente                                                                                                                                                                       |
  | `manual`      | cuando se eligen conjuntos de caracteres manualmente                                                                         | `written`, `read`, `result` (`ok` `same` `foreign`)                                                                                                                                                                                                                                                     |
  | `file`        | cuando se abre un archivo                                                                                                    | `result` (`sure` `unsure` `bom` `ascii` `empty` `binary` `too_large` `unreadable`), `charset` — la primera lectura, o `none`, `size` (`under_100kb` `under_1mb` `under_10mb` `over_10mb`)                                                                                                               |
  | `charset`     | cuando se selecciona para el archivo un conjunto de caracteres distinto del que se encontró primero                          | `charset`                                                                                                                                                                                                                                                                                               |
  | `download`    | cuando el archivo se guarda en UTF-8                                                                                         | `charset` — el conjunto de caracteres con el que se leyó, `bom` (`true` `false`)                                                                                                                                                                                                                        |
  | `setting`     | cuando se cambia el idioma original o el BOM                                                                                 | `setting` (`language` `bom`), `value` — un idioma, `any` o `page`; o `auto` `on` `off`                                                                                                                                                                                                                  |
  | `tab`         | cuando se selecciona una pestaña                                                                                             | `tab` (`fix` `explain`)                                                                                                                                                                                                                                                                                 |
  | `explain`     | cuando se abre un tema de la guía                                                                                            | `topic` (`why` `shapes` `lost` `prevent` `how`)                                                                                                                                                                                                                                                         |
  | `example`     | cuando se prueba un ejemplo en la pestaña Arreglar texto                                                                     | `example` (`accent` `korean` `japanese` `russian` `korean-legacy` `japanese-legacy` `russian-legacy` `japanese-sjis` `chinese-gbk` `korean-euckr` `lost-utf8` `lost-pair`)                                                                                                                              |

  `EVENT`, `TAG`, `LOCALES`, `isRightToLeft` y los tipos `FixerEvent` y `Locale` se exportan.

Una compilación propia puede agregar dos partes a la herramienta. `buttonRowItem()` devuelve un componente de Svelte que
se dibuja al final de la fila de pestañas (por ejemplo, un botón redondo con la clase `icon-button`), y `footer()`, uno
que se dibuja en la parte inferior; cada uno recibe el idioma que se está mostrando (`{ language }`, el tipo
`PartProps`) y queda dentro del shadow root de la herramienta, con sus colores (las propiedades personalizadas
`--mf-*`):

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

`src/app/index.ts` no registra nada, así que la subclase puede quedarse con el nombre `mojibake-fixer`. El código fuente
está escrito con los alias de ruta definidos en `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) y carga su
worker con `new Worker(new URL(…, import.meta.url))`; para compilarlo se necesitan los mismos alias, y el worker tiene
que empaquetarse (Vite lo hace).

## Estructura

```
src/
├── domain/         los conjuntos de caracteres, volver a convertir el texto en bytes y leerlos de nuevo, las capas, lo que se restaura, la puntuación, lo que se perdió, encontrar el conjunto de caracteres de un archivo, las preferencias (sin entrada ni salida)
├── data/           los decodificadores del navegador, IBM437, el worker y lo que se ejecuta en él, localStorage, el portapapeles, los archivos y las descargas, la dirección y el idioma de la página
├── presentation/   lo que dibuja la interfaz: la reparación, el archivo, las pestañas, la guía y sus ejemplos, los eventos, el idioma
├── ui/             la interfaz (Svelte), sus textos en 22 idiomas (words/), la guía en 22 idiomas (explain/)
└── app/            el elemento <mojibake-fixer>: index.ts es la API pública y no registra nada, main.ts es el punto de entrada del bundle
tests/              Vitest: los textos mal codificados del experimento y otras muestras, el texto mal codificado más de una vez, lo que se restaura y lo que se pierde, los archivos, las preferencias y la dirección, los textos y la guía; fixtures/ contiene lo que lee Chrome
scripts/            la verificación de que todos los import apuntan hacia adentro: ui → presentation → domain ← data
licenses/           la licencia de Unicode de la tabla de IBM437, de dónde proviene el orden de las sílabas hangul y de los sinogramas, y CC BY-SA 4.0
docs/               estos README
index.html          la página de demostración
```

Solo `ui` y `app` importan Svelte; `npm run check` se asegura de ello. Los textos de cada idioma tienen las mismas
claves y los mismos marcadores de posición que los del inglés; el verificador de tipos y las pruebas se aseguran también
de eso.

## Limitaciones

- Lo que se perdió no vuelve: � y `???` ocupan el lugar de los caracteres originales, que se descartaron antes de que el
  texto llegara aquí. Si todavía tienes el archivo original, ábrelo en su lugar.
- Los resultados se ordenan por una puntuación, no con certeza: un texto corto —una o dos palabras— puede leerse como
  una palabra de varios idiomas, y puede que el correcto solo aparezca primero si se selecciona el idioma original
  correcto.
- Se deshace un texto mal codificado hasta tres veces.
- Solo se deshacen los conjuntos de caracteres. El texto escapado de otras formas —entidades HTML, codificación por
  porcentaje, Base64, escapes `\u`— no se decodifica.
- UTF-32, UTF-7 y EBCDIC no se leen, porque los navegadores no los leen; ISO-8859-1 se lee como Windows-1252 y gb18030
  como GBK, igual que en los navegadores.
- Los archivos solo se guardan en UTF-8; no se ofrece guardarlos en un conjunto de caracteres antiguo. Los archivos de
  más de 10 MB no se abren, y la vista previa muestra los primeros 20,000 caracteres (la descarga lo incluye todo).
- Los nombres de los archivos de un zip se arreglan cuando se pegan como texto; los archivos zip en sí no se abren.

## Licencia

MIT (véase [LICENSE](../LICENSE)). El orden de las sílabas hangul y el de los sinogramas de `src/domain/hangul.ts` y
`src/domain/han.ts`: CC BY-SA 4.0 — consulta
[licenses/universal-dependencies.txt](../licenses/universal-dependencies.txt). Las licencias de Svelte, de la tabla
IBM437 de Unicode y de estos órdenes están en `THIRD_PARTY_LICENSES.txt`, que genera la compilación. El ícono de arriba:
CC BY-SA 4.0 — consulta [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
