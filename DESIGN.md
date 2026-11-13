---
name: Portafolio de Augusto Caraballo
description: La estructura es una línea que no cambia y el color se imprime encima, corrido respecto de ella.
colors:
  paper: "light-dark(#f4f4f1, #1a1816)"
  paper-sunk: "light-dark(#eaeae7, #24211e)"
  ink: "light-dark(#1f1d1b, #eae4da)"
  ink-muted: "light-dark(#615d57, #a39d93)"
  rule: "light-dark(#d2cec6, #4a453f)"
  line: "light-dark(#9e9992, #8a847a)"
  field: "light-dark(#2a5263, #2a5263)"
  on-field: "light-dark(#f4f4f1, #eae4da)"
  on-field-muted: "light-dark(#c3d0cf, #bccbcb)"
  mark: "light-dark(#b0642c, #d6844a)"
  danger: "light-dark(#9e2a1f, #e07a6a)"
typography:
  display:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.15rem + 2vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1.1rem + 1.1vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  heading:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  heading-sm:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.3
  lead:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  ui:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.4
  small:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "M PLUS 1 Code, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  none: "0"
spacing:
  unit: "0.25rem"
  inline: "0.75rem"
  stack: "1rem"
  group: "1.5rem"
  module: "2.5rem"
  section: "4rem"
  field-inset: "clamp(2.5rem, 1.6rem + 3.6vw, 4.5rem)"
  content-inset: "clamp(1rem, -10.5035rem + 31.0905vw, 9.375rem)"
  gutter: "clamp(1rem, 0.1rem + 3.75vw, 2.5rem)"
  column: "clamp(1.5rem, 0.5rem + 2vw, 2.5rem)"
components:
  opener:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-field}"
    typography: "{typography.display}"
    rounded: "{rounded.none}"
    padding: "{spacing.field-inset} {spacing.gutter}"
  site-footer:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-field}"
    typography: "{typography.heading}"
    rounded: "{rounded.none}"
    padding: "{spacing.group} {spacing.gutter}"
  site-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    padding: "1.25rem {spacing.gutter}"
  case-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "2rem 0"
  case-row-hover:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-field}"
  piece-pending:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.none}"
  lesson:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-field}"
    rounded: "{rounded.none}"
    padding: "{spacing.group}"
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.ui}"
    rounded: "{rounded.none}"
    padding: "0.625rem 1rem"
  not-found-action:
    backgroundColor: "{colors.on-field}"
    textColor: "{colors.field}"
    typography: "{typography.ui}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.25rem"
  translation-notice:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.small}"
    padding: "0.75rem {spacing.gutter}"
---

# Design System: Portafolio de Augusto Caraballo

Documentado desde el build terminado (fase 5, veredicto de la revisión final: ship). La fuente de verdad es `app/globals.css`: si este archivo y el CSS no coinciden, manda el CSS y este archivo se actualiza. Las razones de cada decisión viven en `DECISIONS.md` (entradas del 2026-10-10); el contrato de dirección, en `.impeccable/surfaces/app-lang-work-slug-page-tsx.md`.

## Overview

**Creative North Star: "La línea fija y el color encima"**

Cada página está construida como el trabajo de Augusto: una estructura que no cambia y una capa de color que se pone encima. La estructura es la línea: filetes a sangre, la retícula de cuatro columnas, las marcas de esquina que muestran dónde empieza cada pieza. El color es un solo campo azul verdoso, plano, que nunca coincide exacto con la línea: siempre queda corrido 6 px a la derecha y 5 px hacia abajo. Ese desajuste mínimo es lo que hace que el sitio se sienta impreso sin decirlo.

Todo lo demás es papel y tinta: neutros en claro, cálidos en oscuro. No hay sombras, ni cajas, ni tarjetas: la jerarquía sale del peso, del espacio y de dónde cae el campo. Las páginas abren y cierran en papel: el h1 en tinta, sin campo (en el caso, con la portada, el título y la ficha como un solo bloque), y el footer bajo una línea a sangre, como el header. El azul ya no se imprime en ninguna página: se reserva para darle fuerza a las piezas visuales. La lección del caso 2 destaca con su marco y su aire, sin color. Un único punto cálido, el ocre, dice "aquí estás": el enlace actual, la sección que se lee y el foco del teclado. Dos voces tipográficas reparten el trabajo: Hanken Grotesk para títulos, interfaz y lectura, y M PLUS 1 Code para los datos.

Es un café de buena marca: legible y sobrio al primer segundo, y la calidad se nota con la segunda mirada (las marcas de esquina, la alineación de cada rótulo en el margen). Rechaza el portafolio por defecto: hero centrado, grilla de tarjetas iguales con sombra y una columna gris que podría ser de cualquiera. Y todo lo que dice "Lo que no es" en `docs/esencia-de-marca.md`.

**Key Characteristics:**
- Una línea estructural fija y un solo campo de color corrido (6 px, 5 px) respecto de ella.
- Cada página abre y cierra en papel, entre la línea del header y la del footer; el campo es un gesto dentro de ella, no un banner.
- Un único acento cálido (ocre) para "dónde estás", el foco, la selección y la confirmación de una acción, nunca como color de texto en claro.
- Dos voces: grotesca (estructura, interfaz y lectura) y mono (datos).
- Esquinas rectas en todo, sin sombras, sin tarjetas.
- Ningún zoom ni escala en las tarjetas: la portada no se mueve al pasar el mouse; la señal de enlace es el título subrayado.
- Claro y oscuro de primera clase; el tema cambia el papel y la tinta, nunca la estructura ni el campo.

**The Internal Vocabulary Rule.** El vocabulario del grabado (matriz, plancha, prueba, registro y sus equivalentes en cualquier idioma) es interno. Nunca aparece en el sitio: ni en pies, etiquetas, `aria-*`, metadatos, textos de interfaz ni nombres de clases. Los nombres públicos del sistema son los de este archivo: papel, tinta, filete, línea, campo, marca. El visitante siente el efecto; nadie se lo explica.

## Colors

Papel y tinta neutros en claro y cálidos en oscuro, un solo campo azul verdoso y un solo punto ocre. Cada color es una pareja claro/oscuro escrita con `light-dark()`; `color-scheme: light dark` en `:root` elige el valor según el sistema, y `data-theme` en `<html>` lo fuerza (solo en desarrollo, para revisión).

| Token | Claro | Oscuro | Rol | Contraste medido |
|---|---|---|---|---|
| `--color-paper` | `#f4f4f1` | `#1a1816` | Fondo de toda página. | (base) |
| `--color-paper-sunk` | `#eaeae7` | `#24211e` | Un paso hacia adentro del papel, para rellenos quietos (1,09:1 contra el papel). Hoy solo lo usan los alias de shadcn; las filas de caso ya no lo usan. | tinta sobre él 13,9:1 / 12,6:1 |
| `--color-ink` | `#1f1d1b` | `#eae4da` | Texto principal. | 15,2:1 / 14:1 sobre papel |
| `--color-ink-muted` | `#615d57` | `#a39d93` | Texto secundario: contexto, pies, rótulos, aviso de procedencia. | 5,9:1 / 6,5:1 sobre papel |
| `--color-rule` | `#d2cec6` | `#4a453f` | Filete suave: entre filas, dentro de tablas, subrayado de enlaces en reposo, scrollbar. Decorativo. | 1,4:1 / 1,8:1 (no lleva información) |
| `--color-line` | `#9e9992` | `#8a847a` | Línea estructural: filetes a sangre, divisor final del caso, marco de pieza pendiente, marcas de esquina, marco corrido del campo. | 2,5:1 / 4,7:1 sobre papel (estructura, no lleva información) |
| `--color-field` | `#2a5263` | `#2a5263` | El campo de color. El mismo en los dos temas: es la misma capa sobre otro papel. | 7,6:1 contra papel claro; 2,0:1 contra papel oscuro (borde, no texto) |
| `--color-on-field` | `#f4f4f1` | `#eae4da` | Texto sobre el campo; foco dentro del campo. | 7,6:1 / 6,6:1 |
| `--color-on-field-muted` | `#c3d0cf` | `#bccbcb` | Texto secundario sobre el campo. Sin uso hoy: la lección solo usa `--color-on-field` (ver ARCHITECTURE §11). | 5,3:1 / 5,0:1 |
| `--color-mark` | `#b0642c` | `#d6844a` | El único punto cálido: enlace actual, sección actual, foco, cursor de texto, fondo de la selección y confirmación de una acción. | 4,0:1 / 6,1:1 sobre papel |
| `--color-danger` | `#9e2a1f` | `#e07a6a` | Reservado para errores. Ninguna superficie del sitio lo usa hoy. | 6,7:1 / 6,0:1 sobre papel |

Los contrastes de tinta, texto secundario, texto sobre el campo y ocre son los de `DECISIONS.md` y los comentarios de `app/globals.css`; los de `paper-sunk`, `rule`, `line`, `field` contra papel y `danger` están calculados con la fórmula WCAG 2 a partir de los mismos hex.

### Primary
- **Campo azul verdoso** (`--color-field`): la capa de color. Ya no abre ni cierra ninguna página ni aparece bajo las filas, y desde el 2026-10-19 tampoco lleva la lección del caso 2: no se imprime en ninguna página y se reserva para las piezas visuales. El token sigue definido (y como alias `--color-primary`), sin uso visible.

### Tertiary
- **Ocre** (`--color-mark`): "aquí estás". La barra de 3 px bajo el enlace actual del header, la barra de 3 px junto a la sección actual del índice, el contorno de foco de 2 px, el cursor de texto, el fondo de la selección de texto, con `--color-paper` encima, y la confirmación de una acción (la burbuja de "¡Email copiado!").

### Neutral
- **Papel** (`--color-paper`, neutro en claro y cálido en oscuro) y **papel hundido** (`--color-paper-sunk`): fondos.
- **Tinta** (`--color-ink`) y **tinta suave** (`--color-ink-muted`): texto.
- **Filete** (`--color-rule`): divisores que no estructuran, solo separan. Ningún h2 ni rótulo lleva línea encima: los separa el aire.
- **Línea** (`--color-line`): la estructura que no cambia. Un gris entre el filete y la tinta: en claro `#9e9992`, en oscuro `#8a847a`, para no competir con el texto.
- **Texto sobre el campo** (`--color-on-field`, `--color-on-field-muted`).

### Alias de shadcn/ui
`@theme inline` define los nombres de shadcn como **alias, no valores**: cada uno apunta a un token de arriba, para que un primitivo copiado de shadcn tome los colores del sitio. `background → paper`, `foreground → ink`, `muted → paper-sunk`, `muted-foreground → ink-muted`, `border → rule`, `input → rule`, `ring → mark`, `primary → field`, `primary-foreground → on-field`, `secondary`/`accent → paper-sunk` (con `ink` encima), `card`/`popover → paper` (con `ink`), `destructive → danger`, `--font-heading → --font-sans`, y todos los `--radius-*` de shadcn (`sm` a `4xl`) → `--radius-none`. Nunca se les asigna un valor propio.

### Named Rules
**The One Warm Point Rule.** El ocre solo marca dónde estás, el foco, la selección y la confirmación de una acción. Nunca decora, nunca es un botón, nunca es texto: en papel claro mide 4,0:1, suficiente para una marca y no para leer.

Excepción: la portada del caso 2 (c2-portada) usa el ocre (mark, #B0642C) como fondo a cuadro completo. Es la única pieza donde el ocre decora. Por qué: cada portada tiene su propio mundo de color (c1 field, c2 mark, c3 on-field-muted) y el caso 2 es el del ocre. Al ser un video, el fondo no cambia con el tema: queda #B0642C también en oscuro.

**The Same Field Rule.** El campo es `#2a5263` en los dos temas. El tema cambia el papel y la tinta; la capa de color no cambia.

**The Mark-Off-The-Field Rule.** Dentro del campo el ocre no llega a 3:1 (1,8:1 / 2,9:1), así que ahí el foco y los contornos pasan a `--color-on-field`.

## Typography

**Display and Body Font:** Hanken Grotesk (con `ui-sans-serif, system-ui, sans-serif`)
**Label/Mono Font:** M PLUS 1 Code (con `ui-monospace, SFMono-Regular, Menlo, monospace`)

**Character:** Una sola grotesca, sobria y legible, para los títulos y para leer, y una mono japonesa para los datos: la firma de quien vive entre diseño y código, con función (etiquetas, rótulos), no como disfraz. La personalidad la da la composición, no la letra.

Las dos se autoalojan en build con `next/font` (`lib/platform/fonts.ts`), subconjunto latino, sin pedir nada a Google en tiempo de ejecución. Sus variables (`--font-hanken`, `--font-hanken-italic`, `--font-m-plus-code`, `--font-kana`) se ponen en `<html>` y alimentan `--font-sans` y `--font-mono`.

**Cursiva:** la de Hanken, real, solo en 400: la única que usa el copy (la cita del caso 1). Una fuente variable de Google admite un solo estilo por llamada, así que la cursiva es una segunda llamada a `Hanken_Grotesk` (`weight: "400"`, `style: "italic"`, `preload: false`) que entra en la misma familia; `em` e `i` la piden por `--font-hanken-italic`. Sin precarga, el navegador solo la descarga (13,9 KB) en una página que tenga cursiva. `font-synthesis: none` en `<html>`: ninguna cursiva ni negrita se finge.

### Roles
- **`--font-sans` (Hanken Grotesk):** títulos (h1, h2, h3), header, footer, navegación, índice de secciones, la ficha (Rol, Equipo, Qué hice yo), Resultados, la lección, pies de figura, aviso de procedencia; y el texto de lectura: párrafos y citas del cuerpo, el resumen de la bienvenida, el About, "Cómo lo pensé" y los valores de las tablas.
- **`--font-mono` (M PLUS 1 Code):** etiquetas, rótulos de tablas y de la ficha, rótulos de los grupos del caso, el rótulo de la bienvenida, rótulos apilados en celular, código en línea (a 0,875 em).

### Hierarchy

Valores a 390 px y a 1440 px para los tokens con `clamp()` (1 rem = 16 px; 1 vw = 3,9 px a 390 y 14,4 px a 1440).

| Token | Tamaño | A 390 px | A 1440 px | Interlineado | Peso | Tracking | Uso |
|---|---|---|---|---|---|---|---|
| `--text-display` | `clamp(2rem, 1.15rem + 2vw, 3.25rem)` | 32 px | 47,2 px (52 px desde 1680 px) | 1 | 600 | `--tracking-display` | El h1 del About, del 404 y de la bienvenida del inicio (máx. 20 ch en openers). |
| `--text-title` | `clamp(1.375rem, 1.1rem + 1.1vw, 2rem)` | 22 px | 32 px | 1.15 | 600 | `--tracking-heading` | El título de un caso en una lista y el h1 de la página de un caso. |
| `--text-heading` | 1.625rem | 26 px | 26 px | 1.2 | 600 | `--tracking-heading` | h2 de sección. |
| `--text-stat` | 2rem | 32 px | 32 px | 1.05 | 600 | `--tracking-display` | Rótulos de Resultados ("1 semana", "Antes"): un solo tamaño en los tres casos. |
| `--text-heading-sm` | 1.1875rem | 19 px | 19 px | 1.3 | 600 | normal | h3. |
| `--text-lead` | 1.25rem | 20 px | 20 px | 1.5 | 400 | normal | Contexto del opener, primer párrafo del About, citas, Resultados. |
| `--text-body` | 1.0625rem | 17 px | 17 px | 1.65 | 400 | normal | Texto de lectura, a la medida de 40 rem (unos 80 caracteres). |
| `--text-ui` | 1rem | 16 px | 16 px | 1.4 | 400 | normal | Navegación e interfaz a tamaño de lectura; valores de la ficha. |
| `--text-small` | 0.875rem | 14 px | 14 px | 1.5 | 400 | normal | Pies de figura, contexto de una fila, índice de secciones, aviso de traducción y de procedencia. |
| `--text-meta` | 0.8125rem | 13 px | 13 px | 1.45 | 400 | normal | La voz técnica: etiquetas, rótulos. Siempre en mono. |

**Pesos:** `--font-weight-regular` 400 (texto, mono), `--font-weight-semibold` 600 (todos los títulos, rótulos de Resultados, nombre del header, sección actual, `<strong>`).

**Tracking:** `--tracking-display` −0,025 em (display, rótulos de Resultados); `--tracking-heading` −0,01 em (h2, títulos de fila, la lección). El resto, sin tracking.

**Detalles de composición:** `text-wrap: balance` en h1–h3, `text-wrap: pretty` en párrafos, cifras tabulares en tablas, kerning activado.

### La ツ del 404

La cara del 404 en español (`¯\_(ツ)_/¯`) lleva el único carácter japonés del sitio. Lo dibuja **M PLUS 1**, la hermana proporcional de M PLUS 1 Code (SIL OFL 1.1), en un recorte de un solo glifo hecho por Google Fonts con `text=ツ`: `lib/platform/fonts/m-plus-1-tsu.woff2`, **1,4 KB**. Se carga con `next/font/local` como `--font-kana`, **autoalojado**, **sin precarga** (`preload: false`), con `unicode-range: U+30C4` y peso variable 100–900, y va **encadenado en `--font-sans` justo después de Hanken**: `var(--font-hanken), var(--font-kana), ui-sans-serif, …`.

Por qué: sin él, la ツ salía de la fuente japonesa que tuviera el sistema del visitante y se veía distinta en cada equipo. Con el `unicode-range` el navegador solo pide el archivo si la página contiene ese carácter, así que nunca pesa en otra página, y no puede dibujar nada más. La familia M+ es la de la voz técnica: el japonismo entra por el oficio, no por un motivo.

### Named Rules
**The Two Voices Rule.** Grotesca para estructura, interfaz y lectura; mono para datos. Un dato (etiqueta, rótulo) va en mono; una frase nunca. La duración es un dato del proyecto: va en la ficha, con su rótulo en mono y su valor en la letra de los demás valores.

**The Heading Is Hierarchy Rule.** El nivel de encabezado del MDX indica jerarquía, no tamaño; el tamaño lo decide el token del rol.

## Layout

**Unidad de espacio:** 4 px (`--spacing: 0.25rem`), con pasos con nombre que usa la composición, siempre en este orden: inline 12 < stack 16 < group 24 < module 40 < section 64.

| Token | Valor | A 390 px | A 1440 px | Uso |
|---|---|---|---|---|
| `--spacing-inline` | 0.75rem | 12 px | 12 px | Entre elementos en línea; lo que la capa de una fila sobresale a cada lado; la sangría de la barra de sección actual. |
| `--spacing-stack` | 1rem | 16 px | 16 px | Entre párrafos; el `scroll-margin-top` de los h2; del filete al rótulo en Resultados. |
| `--spacing-group` | 1.5rem | 24 px | 24 px | Dentro de un grupo: un rótulo y su contenido, un h2 y lo que sigue, entre etiquetas; arriba y abajo en el footer. |
| `--spacing-module` | 2.5rem | 40 px | 40 px | Entre bloques: piezas, tablas, citas y el texto que sigue a una pieza o a la ficha. Sumado a `--spacing-section`, sobre cada rótulo de parte. |
| `--spacing-section` | 4rem | 64 px | 64 px | Del header a la apertura (inicio, About); sobre cada h2 de los casos y del About, venga después de texto, de una pieza, de una tabla o de una cita; sobre cada rótulo de parte, sumado a `--spacing-module`; al cerrar Resultados; sobre el divisor final y sobre "otros casos". |
| `--spacing-field-inset` | `clamp(2.5rem, 1.6rem + 3.6vw, 4.5rem)` | 40 px | 72 px | Arriba y abajo del contenido de un campo. Sin uso desde que las aperturas y el footer pasaron al papel (ver ARCHITECTURE §11). |
| `--spacing-content-inset` | `clamp(1rem, -10.5035rem + 31.0905vw, 9.375rem)` | 16 px | — (150 px a 1023) | Solo por debajo de 1024 px, en los casos y el About: el margen del contenido a la ventana. 16 px hasta 592 px; desde ahí sube en línea recta hasta 150 px en 1023 (70,7 px a 768, 111,8 a 900). El texto nunca se angosta al agrandar la ventana (crece 0,38 px por px); a 1024 entra la retícula y vuelve a 560. El header y el footer siguen con el gutter; la portada del caso va a todo el ancho. |
| `--spacing-gutter` | `clamp(1rem, 0.1rem + 3.75vw, 2.5rem)` | 16 px | 40 px (desde 1024 px) | Margen lateral de la página. |
| `--spacing-column` | `clamp(1.5rem, 0.5rem + 2vw, 2.5rem)` | 24 px | 36,8 px (40 px desde 1600 px) | Entre columnas de la retícula. |

**Nombres que no lleva un `--spacing-*`:** `block`, `flex`, `grid`, `table`, `auto`, `full`, `screen`, `fit`, `min`, `max`, `px`, `none`, `reverse`. Tailwind v4 convierte cada `--spacing-<nombre>` en un valor de sus utilidades de espacio (`p-`, `w-`, `inline-`, `space-x-`…), y con esas palabras forma clases que ya existen con otro sentido: `--spacing-block` hacía que `inline-block` también fijara `inline-size: 2.5rem`; `flex`, `grid` y `table` harían lo mismo con `inline-flex`, `inline-grid` e `inline-table`; los demás chocan con `w-auto`, `w-full`, `w-screen`, `w-fit`, `w-min`, `w-max`, `w-px`, `translate-none` o `space-x-reverse`. Los pasos se nombran por lo que separan, con palabras que no son CSS.

**Marco de página** (`page-frame`): contenido de `--container-frame` 75,5 rem (1208 px), centrado, con `--spacing-gutter` a cada lado; ancho máximo total 1288 px. Es el mínimo que deja la columna `read` en 768 px con el riel, sus dos separaciones y el relleno del caso al máximo (96 + 768 + 224 + 3 × 40). Todas las páginas usan el mismo marco.

**Retícula del inicio** (desde 1024 px): dos columnas con el ancho de `page-frame`, en proporción 2:3 y separadas por `--spacing-column`: la bienvenida a la izquierda (unos 469 px a 1440, 366 a 1024) y el índice de casos a la derecha (unos 703 y 549 px). No usa las líneas de `page-grid`: ninguna de ellas da una proporción cercana a 40/60. La grilla es la del `<body>` (en `@layer utilities`, al final de `app/globals.css`), con filas para el header, el aviso de traducción, el contenido y el footer; `<main>` y `home-layout` toman sus líneas con `subgrid`. Así la columna de la bienvenida llega hasta el final de la página, al lado del footer, y la bienvenida pegada no se suelta nunca. El DOM no cambia: el footer sigue después de `<main>`, como hijo del `<body>` (`contentinfo`), y el orden de lectura es el mismo. El header se extiende hasta el final en la grilla (su fila mide `--header-height`) para seguir pegado. En ventanas bajas (sin `welcome-sticky`) la grilla es la misma: la bienvenida se va con el scroll y su columna queda en papel debajo.

**Retícula** (`page-grid`, desde 1024 px, la del caso y sus "otros casos"): tres columnas con líneas con nombre, separadas por `--spacing-column`, centradas en el marco:

```
[read-start] minmax(0, 48rem) [read-end space-start] minmax(0, 1fr) [space-end rail-start] 14rem [rail-end]
```

- **Relleno a cada lado:** `--spacing-gutter` más la mitad de `--container-margin` (96 px) y una separación: unos 66 px más que el logo y "CV" a 1440. Es el mismo criterio del About: el caso va centrado en el marco, con aire igual a izquierda y derecha. Antes ese espacio era una columna `margin` a la izquierda, sin contenido, que la caja del cover hacía ver como una asimetría (2026-11-05).

- **read** (`--container-column`, 768 px, unos 98 caracteres de Hanken a `--text-body` por línea, de 90 a 106): la única columna del caso, la misma para el texto y las piezas, alineados a los dos lados, como en tablet. Entre 1024 y unos 1268 px no cabe entera y se angosta sola (`minmax(0, …)`: 538,6 px a 1024, unos 68 caracteres), con el espacio a 0; desde ahí mide siempre 768, en cualquier ventana más ancha. Sin scroll horizontal en ningún ancho.
- **space** (flexible, de 0 a unos 19 px: 11 a 1280, 19 a 1288, 10 a 1440, 0 desde 1600): lo que sobra entre la columna y el riel; no lleva contenido. El aire entre texto y riel lo dan las dos separaciones (75 a 78 px).
- **rail** (`--container-rail`, 224 px): el índice de secciones fijo.

La medida de lectura, `--container-measure` (40 rem, 640 px, unos 80 caracteres), queda para los pies de figura. Fuera de la retícula, `--container-welcome` (30 ch, 336 px a `--text-lead`) es el ancho máximo del resumen de la bienvenida desde 1024 px.

Los títulos, los rótulos y las piezas empiezan en la misma línea que el texto (`read-start`). Por debajo de 1024 px, en los casos y el About, todo el contenido (título, contexto, ficha, h2, párrafos, Resultados, "Cómo lo pensé", tablas, citas, la lección, piezas del cuerpo, el divisor y "otros casos") va a todo el ancho, sin medida, entre dos bordes a `--spacing-content-inset` de la ventana; los títulos conservan su límite (20 ch el h1 del About, 28 ch los de "otros casos"; el h1 del caso va a todo el ancho). El header, el footer y la portada del caso siguen en el gutter, como las tarjetas del índice del inicio. El inicio y el 404 no cambian. Desde 1024 px, todo pasa a la columna `read` de la retícula.

**Breakpoints** (los de Tailwind): `sm` 640 px (`40rem`), `md` 768 px (`48rem`), `lg` 1024 px (`64rem`), `xl` 1280 px (`80rem`). Los que cambian la composición son 640 (tablas apiladas debajo; dos piezas lado a lado en el About), 768 y 1024 (la portada del caso pasa a la caja de la retícula, del título al índice; aparecen la retícula, centrada en el marco, y el riel; el inicio pasa a dos columnas).

**Variante de alto `welcome-sticky`** (`@custom-variant` en `globals.css`): `(width >= 64rem) and (height >= 30rem)`. La bienvenida del inicio solo se pega donde cabe entera: pegada, ocupa el alto visible bajo el header y centra su contenido, así que la ventana necesita ese contenido en su punto más alto desde 1024 px (294 px desde 1680, donde el título deja de crecer: el rótulo, el título en dos líneas, el resumen en tres y los contactos), el header (60 px) y `--spacing-group` de aire arriba y abajo (48 px): 402 px. Los 30rem (480 px), fijados para la bienvenida anterior, que era más alta, siguen alcanzando. En una ventana más baja queda en el flujo normal, nunca cortada.

**Orden de la página de caso, igual en todos los anchos:** portada, título, contexto, ficha y el cuerpo desde "Resumen", en el orden del código (sin `order`). Por debajo de 1024 px es una columna y el cuerpo usa `display: contents`; la portada va encima, a todo el ancho y fuera de la retícula; desde 1024 px, título, cuerpo y riel están en la misma retícula: el título en la fila 1, donde empieza el riel.

**Header pegado en todos los anchos; headroom solo en los casos.** Pegado arriba (`position: sticky`) en celular, tablet y desktop. En el inicio y en el About es la navegación principal y se queda siempre a la vista. En las páginas de los casos es headroom: se esconde mientras la página baja y vuelve en cuanto sube; arriba de la página siempre se ve. Lo decide la ruta (`retractsWithin`, el prefijo `/work/`) y lo mueve `Headroom` (`components/layout/headroom.tsx`) con un umbral de 12 px de recorrido en la misma dirección, para que no tiemble con movimientos pequeños; se esconde con `transform: translateY(-100%)`, línea incluida. Si el foco de teclado entra al header, aparece y no se esconde mientras el foco siga dentro, sin mover la página. Desde 1024 px tiene un solo alto fijo, `--header-height` (3,75 rem, 60 px), arriba y con la página desplazada: el área de los enlaces (`--header-link-height`, 32 px) queda con 14 px arriba y abajo. `html` lleva `scroll-padding-top` igual al alto del header, escondido o no (lo mide `Headroom` en `--header-offset`, porque por debajo de 1024 px cambia con el salto de línea), así que las anclas, el skip link y el foco nunca caen debajo de él. El índice lateral de los casos se queda donde está cuando el header se esconde; la bienvenida pegada del inicio queda siempre justo debajo del header, que ahí no se esconde. Sin JavaScript, el header es pegajoso solo desde 1024 px (sin esconderse) y en celular y tablet sigue en el flujo.

`main` lleva `overflow-x: clip` (no `hidden`) para que las marcas de esquina y los campos corridos no generen scroll horizontal sin romper el `position: sticky` del riel.

### Named Rules
**The One Measure Rule.** Todo texto de lectura vive a 35 rem. Nada se lee más ancho.

**The Shared Lines Rule.** Openers, cuerpo, listas de casos y About usan las mismas líneas de la retícula: un título, un rótulo y una pieza empiezan donde empieza el texto.

## Elevation & Depth

Plano. No hay una sola sombra en el sistema. La profundidad sale de dos capas que se superponen: el papel con su línea, y el campo de color encima, corrido. Donde la línea cruza el campo se imprime encima con `mix-blend-mode: multiply` en claro (oscurece el color como lo haría la tinta) y `normal` en oscuro.

### El corrimiento
- **`--field-shift-x`: 6 px, `--field-shift-y`: 5 px.** El campo nunca cae exacto sobre su línea. Hoy ninguna página lleva campo ni corrimiento: la lección perdió los dos el 2026-10-19 y su marco quedó alineado con su caja. Los tokens siguen definidos, sin uso visible. Las utilidades `field-bleed` (campo a sangre que empieza 5 px por debajo de su filete) y `line-frame` quedan sin uso (ver ARCHITECTURE §11).
- El color es el fondo del propio elemento (no un pseudo-elemento), para que el texto sobre el campo se mida contra su fondo real. Lo que se corre es la línea.

### El grano
- **Una capa sobre todo el sitio, fija a la ventana** (`body::after`): header, fotos y piezas incluidos. Queda quieta como un vidrio sobre la ventana: al hacer scroll la página pasa por debajo y el grano no se mueve. Mide `100lvh` de alto (la ventana con la barra del navegador móvil escondida), para que no quede una franja sin grano mientras la barra aparece o se esconde. No recibe clics, selección ni hover, y va por encima de todo (z-index 60).
- **`--color-grain`:** el color y la fuerza del grano en un solo token por tema: tinta al 4 % sobre el papel claro, `#EAE4DA` al 2 % sobre el oscuro. Alfa simple, sin modo de mezcla.
- **`app/grain.png`:** solo la máscara que lo dispersa, un mosaico de 128 × 128 px de ruido en el canal alfa, generado con `scripts/generate-grain.mjs` (semilla fija). Con 64 px se nota el patrón repetido.
- Se apaga con `prefers-contrast: more`, con colores forzados y al imprimir.

### Named Rules
**The No Shadow Rule.** Ninguna superficie lleva sombra. Si algo necesita destacar, va sobre el campo o lleva peso.

**The Offset Rule.** El campo y su línea siempre están corridos 6 px y 5 px. Nunca exactos, nunca otra distancia.

## Shapes

Esquinas rectas en todo: `--radius-none: 0`, y todos los radios de shadcn apuntan a él.

- **Filete** (`--border-hairline`, 1 px): todas las líneas, en `--color-line` (estructura) o `--color-rule` (separación). Enlaces subrayados con 1 px a 0,24 em.
- **Marca** (`--border-mark-width`, 3 px): la barra ocre bajo el enlace actual del header (subrayado de 3 px a 0,45 em) y junto a la sección actual del índice.
- **Marcas de esquina** (`corner-marks`): cuatro pares de trazos de 1 px fuera de cada esquina de una caja, de `--corner-mark-length` 0,625 rem (10 px) de largo, separados `--corner-mark-gap` 0,25 rem (4 px) del borde. Su color es `--color-line` (o `--corner-mark-color` si un estado lo cambia). Tienen función: muestran el borde exacto que ocupa una pieza y que su borde izquierdo es la misma línea donde empieza el texto.
- **Proporciones de pieza:** portadas 19:9 en el índice del inicio y, en la página de caso, el mismo archivo 19:9 en su caja, completo en todos los anchos (ver Apertura del caso); capturas del About con la proporción de su archivo (hoy, 16:9), sin recortes ni zoom; galería del About sin proporción de conjunto: cada foto con la de su archivo, sin recortes ni zoom; una pieza pendiente sin proporción decidida reserva 16:9. La proporción se reserva antes de que llegue el contenido.
- **Iconos dibujados, no glifos:** si hace falta un icono, se dibuja con líneas (trazos, gradientes o SVG), nunca con un carácter.

## Components

### Header
Sobre papel, cerrado por un filete a sangre en `--color-line` (`rule-bleed`). A la izquierda, el logo y el nombre (semibold, nunca marcado como actual), un solo enlace al inicio: el logo de 36 px (`size-9`, nueve unidades base de 4 px), centrado en vertical con el nombre y a `--spacing-inline` (12 px) de su borde. El logo es un SVG en línea, siempre igual (no cambia con el puntero ni con el foco): los trazos (un marco con marcas de esquina que encierra un paisaje, de 1 px sobre su cuadrícula de 32) en la tinta (`--color-ink`, por `currentColor`), y debajo sus rellenos: el cielo en `--color-on-field-muted`, solo en claro (en oscuro los trazos claros se perderían sobre él, 1,3:1); la nieve de las cimas en `--color-on-field`, clara en los dos temas; las montañas en `--color-field` y el sol en `--color-mark`. Todo son tokens, así que un solo dibujo sigue al tema. En oscuro las montañas quedan tenues (field sobre el papel oscuro, 2,1:1): se acepta, porque los trazos en tinta las dibujan y el campo es el mismo en los dos temas (The Same Field Rule). Con puntero se subraya el nombre y el foco es el ocre del sitio, alrededor de los dos. Es decorativo (`aria-hidden`): el nombre da el nombre accesible. La fila centra sus elementos en vertical. A la derecha Casos de estudio, Sobre mí y CV (el CV no es una página: abre el PDF del idioma en una pestaña nueva, en el visor del navegador, que ya trae su botón de descargar; un aviso solo para lectores de pantalla dice que se abre en una pestaña nueva). Enlaces sin subrayado en reposo; con puntero o con foco de teclado, subrayado en `currentColor` (con foco, además, el contorno ocre); el actual, subrayado ocre de 3 px a 0,45 em. Relleno 16/12 px en celular y 20 px desde 640. Separación entre enlaces `--spacing-stack` (16 px) en celular, 28 px desde 640. **Por debajo de 640 px** se ve solo el logo, sin el nombre: el enlace se anuncia "Augusto Caraballo" (texto solo para lectores de pantalla). Sin texto visible en el enlace, WCAG 2.5.3 no pide más: el logo es una marca, no una etiqueta de texto. Va en una fila con los enlaces, separado de ellos por `--spacing-module` (40 px), más del doble que entre enlaces: logo y "Casos de estudio" llevan los dos al inicio, y el espacio los lee como dos grupos, la marca y la navegación. El selector de idioma, cuando se muestre, cierra ahí la fila, alineado a la derecha y a 16 px como mínimo de los enlaces (el logo sigue a 40 px del menú: 16 de gap más 24 de margen); donde no cabe, por debajo de 342 px en español y de 350 en inglés, baja a su propia línea, alineado a la derecha. Usa el mismo patrón que los enlaces (`.site-nav`): el idioma actual, que no es enlace, con el subrayado ocre del actual; el otro, sin subrayado en reposo. Sin separador entre los dos: un gap propio, `--spacing-inline` (12 px), en todos los anchos, y cada uno de al menos 24 px de ancho. **Por debajo de 700 px**, siglas ("EN", "ES") y "Casos" en lugar de "Casos de estudio": la sigla es visible y el nombre completo queda como nombre accesible (2.5.3). Medido con los nombres completos, la fila en español no cabe de 640 a 680 px (desde 640 aparece el nombre junto al logo); 700 deja 18 px de margen. Desde 640 px, logo y nombre completo, todo en una fila. En todos los anchos es headroom (ver Layout): pegado por encima de la página, se esconde al bajar y vuelve al subir. Fondo de papel para que nada se vea debajo y el mismo filete. Desde 1024 px, un solo alto fijo `--header-height` (3,75 rem, 60 px) con el contenido centrado, igual arriba que con la página desplazada: no se compacta. El selector de idioma aparece solo cuando el inglés esté publicado.

### Skip link
Primer elemento enfocable. Invisible hasta recibir foco; entonces aparece fijo a 12 px de la esquina superior izquierda: tinta de fondo, papel de texto, peso 500, relleno 10/16 px, sin subrayado.

### Footer
En tinta sobre `--color-paper`, sin campo, bajo una línea `--color-line` a sangre en su borde superior (`rule-bleed rule-bleed-top`), la misma del header: el header abre la página y el footer la cierra con la misma línea. En un caso, justo encima están las filas de "otros casos", cerradas con `--color-rule`; una línea `--color-rule` se leería como una fila más. Tres enlaces que pesan igual, en una fila centrada (`justify-content: center`), a `--text-ui` y peso 400, en `--color-ink`, con 28 px entre ellos: el botón de copiar "Email", LinkedIn y el código del sitio. Si no caben en una fila, se parten centrados igual. Subrayados en `--color-rule` y `currentColor` con puntero, como todos los enlaces. Relleno `--spacing-group` (24 px) arriba y abajo, simétrico: el footer mide 72 px más su línea. La confirmación del correo (42 px de alto) no cabe encima del botón sin cruzar la línea, así que va a su lado (ver Botón de copiar el correo). Foco: el del sitio, ocre (4,0:1 en claro, 6,1:1 en oscuro sobre el papel). En el inicio, desde 1024 px, el footer va solo debajo de la columna de casos y mide lo mismo que ella: su línea empieza y termina con los bordes de las filas del índice (el marco de la portada y el título), sin sangre, y los enlaces se centran en esa columna. En el resto de páginas, y en el inicio en celular y tablet, va a todo el ancho.

### Opener (apertura del inicio y del About)
El h1 de la página en tinta sobre `--color-paper`, sin campo y sin líneas propias: arriba solo queda la línea del header (y, en /en, la del aviso de traducción). Empieza a `--spacing-section` (64 px) del header (en el inicio desde 1024 px, a `--spacing-module`, 40 px); abajo no lleva relleno: lo que sigue trae su margen (el índice de casos, a `--spacing-module` en celular y `--spacing-section` desde 640 px; el primer párrafo del About, a `--spacing-module`). En el About, solo el título a `--text-display` (máx. 20 ch). En el inicio (la bienvenida), en este orden: el saludo ("¡Encantado de conocerte!") en Hanken 400 a `--text-small` y `--color-ink-muted`: es una frase, no un rótulo, así que no va en mono (dos voces); a `--spacing-inline` (12 px), el título (un solo h1, que el lector de pantalla lee de corrido: "Soy Augusto Caraballo, Product Designer") con la tipografía del título de un caso (`.opener-title`: `--text-display`, máx. 20 ch, `--tracking-display`) y dos pesos: el nombre en 400, que desde 1024 px va en un bloque de máx. 12 ch (`.welcome-name`) y siempre se parte antes del apellido, en los dos idiomas ("Soy Augusto / Caraballo," e "I'm Augusto / Caraballo,", medido de 1024 a 2560 px); por debajo de 1024 px se parte donde haga falta (en una línea de 360 a 1023 px, en dos a 320), y el rol en 600, siempre en su propia línea y sin partirse (`white-space: nowrap`). El rol es la línea que no puede partirse y cabe sin ajustar el tamaño: mide 236 px en una columna de 343 a 390, 287 de 360 a 1024, 324 de 461 a 1280 y 348 de 465 a 1440; el resumen, un solo párrafo a `--text-lead` (20 px, 1,5) a la medida, y desde 1024 px a `--container-welcome` (30 ch, 336 px: tres líneas de unos 31 caracteres, "Cinco años en fintech B2B me / llevaron a diseñar las herramientas / con las que otros construyen."), para que la línea no sea larga y el párrafo no se acerque al índice de casos; correo y LinkedIn a `--text-small`; el correo muestra la dirección completa (augustocaraballo116@gmail.com) y, si la fila no cabe, el correo y LinkedIn se apilan (`flex-wrap`; a 390 caben en una línea). 24 px (`--spacing-group`) del título al resumen y del resumen a los contactos. El título y el resumen en `--color-ink`; el saludo, correo y LinkedIn, lo secundario, en `--color-ink-muted` (5,9:1 en claro, 6,5:1 en oscuro), con el subrayado de los enlaces en `--color-rule`. Todo empieza en el mismo borde. El nombre completo no está en la bienvenida: queda en el header desde 640 px, en el `<title>` del inicio y en el About.
- **Desde 1024 px, la bienvenida es la columna izquierda del inicio** (ver Retícula del inicio) y queda quieta mientras los casos hacen scroll: `position: sticky`, solo con la variante `welcome-sticky`; la grilla la suelta al terminar, antes del footer. Nada de `position: fixed` ni de un contenedor con scroll propio. **Centrada en vertical:** pegada, mide `100dvh` menos el header (`--header-height`) y centra su contenido (rótulo, título, resumen, Email y LinkedIn) con flex, en cualquier alto de ventana. El header no cambia de alto, así que la bienvenida no se mueve nada al desplazar la página. Sin sticky (una ventana demasiado baja), queda arriba, a `--spacing-module` del header, en el flujo.

### Apertura del caso
La portada en su caja y, debajo, un solo bloque sobre `--color-paper`, sin campo y sin filetes a sangre propios: título, contexto y la ficha, en ese orden en todos los anchos. La única línea a sangre que queda arriba es la del header (y, en /en, la del aviso de traducción); la ficha va sin filetes, y "Resumen" cierra el bloque.
- **Espacios:** `--spacing-group` (24 px) de la línea del header a la portada; `--spacing-module` (40 px) de la portada al título; `--spacing-group` (24 px) del contexto a la ficha; `--spacing-inline` (12 px) del título al contexto. "Resumen" sigue a `--spacing-module` (40 px) de la ficha, como todo lo que sigue a una tabla o a una pieza.
- **Portada:** la pinta la página (no el MDX), en una caja que va del borde izquierdo del título al borde derecho del índice de contenidos (de `read` a `rail` en la retícula, desde 1024 px; de 1070 a 1075 px de ancho en escritorio, centrada en el marco con el resto del caso), y entre los márgenes del sitio por debajo de 1024 px, como la tarjeta del índice del inicio. Es el mismo archivo 19:9 que el índice y se ve entero: la caja respeta siempre la proporción del archivo, sin recorte y sin alto máximo, así que no hay área segura. El mismo tratamiento que la tarjeta del inicio, sin marco de esquinas: en c1 y c3 el fondo del archivo se confunde con el papel, con un archivo por tema. En video: el póster primero, el video encima con un fundido, en bucle y sin botón de pausa; con movimiento reducido o sin JavaScript, el still quieto del tema, un cuadro con la pieza (el póster es el fondo vacío donde arranca el video: el papel en c1 y c3, el ocre en c2). Pendiente: un bloque de papel hundido (`--color-paper-sunk`) en la misma caja, sin marco ni marcas de esquina.
- **Título y contexto:** los mismos tamaños de siempre (título a `--text-title`, un paso debajo de los otros openers, a todo el ancho, sin límite de caracteres, con `text-wrap: balance`; contexto a `--text-lead`, a la medida desde 1024 px y a todo el ancho por debajo). Título y contexto en `--color-ink`. A su lado, la duración del caso ("Datamart 4 meses"), como en el índice del inicio: en la misma línea y tamaño, en `--color-ink-muted`, sin barra, separada por un espacio de texto más 4 px (`ms-1`), en un `<time>` con su duración ISO (`P4M`). Sin etiquetas. Desde 1024 px van en la columna `read`.
- **Primera pantalla:** desde 1024 px la caja ocupa buena parte de la primera pantalla (de 507 a 509 px de alto en 19:9), y el título asoma siempre al menos 64 px (`--spacing-section`) en el borde inferior: 169 px a 1280×800, 267 a 1440×900, 323 a 1470×956, 448 a 1920×1080, 808 a 2560×1440 y 67 a 1440×700. Como la caja no cambia de alto con la ventana, se cumple desde unos 697 px de alto. La proporción es 19:9 porque, con la caja de alto fijo por proporción, 16:9 dejaba el título bajo el pliegue en ventanas bajas. En celular, portada, título, contexto y ficha siguen entrando en la primera pantalla a 390×844.

### Ficha (Rol, Equipo, Qué hice yo)
La primera tabla de un caso, compuesta como filas rótulo/valor (con roles ARIA explícitos para que siga siendo tabla: `columnheader` y `cell`), cerca del título y sin filetes. Rótulos en mono `--text-meta` `--color-ink-muted`; los tres valores, "Qué hice yo" incluido, en Hanken `--text-ui` (1,4) y `--color-ink`.
- **En todos los anchos, en filas:** el rótulo a la izquierda, en una columna fija dentro de `read` del ancho de `--container-margin` (96 px; "Qué hice yo" mide 72), y el valor a la derecha, a `--spacing-group` (24 px), en la misma línea base. `--spacing-inline` (12 px) entre filas. En celular las filas también caben (a 390 px el valor tiene 238 px; a 320, 168) y generan menos scroll que apilar rótulo sobre valor: un valor largo se parte en su columna en vez de sumar una línea por cada rótulo (a 390 px, la ficha del caso 1 mide 136 px en filas y 215 apilada).
- **Espacio:** `--spacing-group` (24 px) del contexto a la primera fila.
- **Desde 1024 px:** va en la columna `read`, alineada con el título y el texto.

### Pieza pendiente y portadas
Una pieza que todavía no existe se muestra como la estructura esperando su color: un marco de 1 px en `--color-line` con sus cuatro marcas de esquina, sin relleno, sin dibujo, oculto a lectores de pantalla, con su pie si lo tiene. Nunca se dibuja lo que no existe. Las piezas del caso van en la columna `read`. Una portada del inicio pendiente se muestra igual, en la proporción de su entrada; la caja de la página de caso es un bloque de papel hundido, sin marco ni marcas de esquina (ver Apertura del caso). Pie de figura: 12 px por debajo, `--text-small`, `--color-ink-muted`, a la medida desde 1024 px y a todo el ancho por debajo.

### Índice de secciones
Los h2 del caso como lista de enlaces a `--text-small` (1,4), sin subrayado en reposo. La sección actual (la última cuyo h2 cruzó el 25 % superior del viewport) lleva peso 600 y una barra ocre de 3 px a su izquierda: una marca, no solo un color, y cambia sin animación. Antes de que ningún h2 cruce esa línea, la actual es la primera: "Resumen" está marcado desde que carga la página.
- **Grupos:** cada grupo del caso es un elemento de la lista con su rótulo y una sublista con sus secciones. El rótulo es texto, no enlace, en mono `--text-meta` y `--color-ink-muted`, con el mismo relleno vertical que un enlace, y nunca se marca en ocre. Las secciones del grupo llevan una sangría de `--spacing-inline` (12 px); su barra ocre queda en la misma columna que la de las demás. Con la sangría ningún título pasa a tres líneas (el riel mide 224 px en todos los anchos desde 1024): solo "Lo que no se pudo estandarizar" pasa de una a dos. Los lectores de pantalla anuncian cada sublista nombrada por su rótulo (`aria-labelledby`).
- **"Resumen" lleva a su h2**, como cada enlace del índice lleva al suyo: el h2 "Resumen" tiene su id (`#resumen`) y el `h1` no lleva ninguno. Al saltar, el h2 queda bajo el header (`scroll-padding-top`) más su `scroll-margin-top` (`--spacing-stack`).
- **Debajo de 1024 px:** no hay índice; el caso se lee bajando.
- **Desde 1024 px:** un riel fijo (`position: sticky`, `--rail-offset` (2 rem) debajo del header, alto máximo `100dvh − --header-height − 2 × --rail-offset` con scroll propio) en la columna `rail`, sin rótulo visible: la `<nav>` se nombra con `aria-label` ("En esta página" / "On this page"). El riel empieza alineado arriba con el título del caso; la portada queda encima, a todo el ancho.
- Un solo índice en el HTML; por debajo de 1024 px, `display: none` lo saca también del árbol de accesibilidad. Sin JavaScript es una lista de enlaces; con él, la sección actual lleva `aria-current`.

### Tablas
Rótulos en mono `--text-meta` `--color-ink-muted`; valores en Hanken a `--text-body` (1,55); solo filetes `--color-rule` bajo cada fila y un filete `--color-line` bajo la cabecera. Celdas con 14 px arriba y abajo y 24 px a la derecha. Un `<strong>` dentro de una celda se vuelve el título de la celda (Hanken `--text-ui`, en bloque). La nota que sigue a una tabla va en Hanken `--text-small` `--color-ink-muted`. Todas las tablas llevan sus rótulos arriba (`data-labels="columns"`); no quedan tablas con rótulos en filas.
- **Debajo de 640 px:** cada tabla (salvo la ficha) se apila en pares rótulo/valor: cada fila es un bloque con su filete, y cada celda muestra encima su rótulo en mono desde `data-label`. Con rótulos en columnas, la cabecera se oculta visualmente pero sigue para lectores de pantalla.

### Resultados
La sección Resultados tiene la misma forma en los tres casos (cada bloque dentro de `<Results>` en el MDX lleva `data-section="results"`; el estilo no depende del título ni del idioma): filas con un rótulo grande en un h3 ("Antes", "Después", "Con el tiempo" o una cifra como "1 semana") y su texto (cada par es una `.result-row`, de `remarkResults`). En celular, el texto va debajo del rótulo, a 8 px; desde 640 px van lado a lado dentro de la columna del texto: rótulo a la izquierda (2fr, ~40 %) y texto a la derecha (3fr, ~60 %), separados por `--spacing-column` y alineados arriba. Como el rótulo tiene menos interlineado que el texto, sus letras empezarían 1,8 px más arriba: el texto sube 0,09 em para que el borde de arriba de las letras coincida. Rótulo a `--text-stat` (32 px en todos los anchos), peso 600, interlineado 1,05, `--tracking-display`, cifras tabulares; texto en Hanken a `--text-lead` con `--text-ui--line-height` (1,4), en `--color-ink-muted`. Sin rótulos en el margen. **Ritmo vertical:** el primer rótulo, sin filete, a `--spacing-module` (40 px) del título de la sección, lo mismo que separa una cifra de la siguiente (`--spacing-group`, 24 px, hasta un filete `--color-rule` y `--spacing-stack`, 16 px, del filete al rótulo: 41 px), así que el título encabeza las tres y no se lee como parte de la primera. Lo que sigue a la última cifra ("Cómo lo pensé" en los casos 1 y 3, el rótulo del primer grupo, "Dos días por banco", en el caso 2) queda a `--spacing-section` (64 px) en los tres casos, como cualquier h2.

### Cómo lo pensé (acordeón)
En los casos 1 y 3, después de Resultados: el caso en corto para el Product Lead, antes de la narración. `## Cómo lo pensé` y tres filas (El reto, Qué hice, Qué descubrimos) como acordeón de `<details>` nativos: solo se ven los títulos y "El reto" viene abierto al cargar. Cada fila se abre y se cierra sola y pueden quedar varias abiertas, así que abrir o cerrar una nunca mueve lo que está arriba de ella. Funciona sin JavaScript y el texto está siempre en el HTML. El `##` entra en el índice como tercer enlace.
- **Fila (`<summary>`):** toda la fila es el control, con clic, Enter o Espacio y el foco ocre del sitio. Solo texto, sin `h3` adentro: un título dentro de un `<summary>` se aplana en varios lectores de pantalla, que lo anuncian como botón con su estado. Hanken `--text-heading-sm` (19 px, 1,3), `--font-weight-semibold`, `--color-ink`; `--spacing-stack` (16 px) arriba y abajo, así que mide 57 px. Sin fondo ni color al pasar el puntero, solo el cursor de mano.
- **Indicador:** "+" cerrado y "−" abierto, a la derecha de la fila, en `--color-ink-muted`, oculto para lectores de pantalla (`aria-hidden`).
- **Texto:** Hanken `--text-body` (17 px, 1,65), `--color-ink`, a la medida desde 1024 px y a todo el ancho por debajo; `--spacing-stack` entre párrafos y `--spacing-group` (24 px) hasta el filete siguiente. Sin negritas.
- **Filetes:** 1 px `--color-rule`, solo entre filas: ninguno arriba de la primera, abajo de la última ni a los lados.
- **Espacios:** del `##` a "El reto", `--spacing-group` más el relleno de la fila (40 px), como bajo "## Resultados".
- **Movimiento:** abre al instante, sin animación y sin JavaScript.

### Grupos del caso
Después del resumen (Resumen, Resultados y, en los casos 1 y 3, Cómo lo pensé) empieza el caso de verdad, y cada caso se segmenta en tres grupos, los grandes cortes de su historia. Cada caso escribe sus propios rótulos, para que el índice ya cuente la historia y cada rótulo se lea de corrido con el h2 que tiene debajo (caso 1: "La misma app dos veces", "La plantilla", "Cada producto es distinto"; caso 2: "Dos días por banco", "La skill", "Lo que no hacía sola"; caso 3: "Un Backoffice por producto", "El configurador", "Fuera del MVP"). Cada grupo abre con un rótulo encima del título de su primer h2: **rótulo → título**, sin línea. El rótulo y el espacio marcan el corte: va más lejos de lo anterior que cualquier h2 y pegado a su título, así que se lee como el inicio de lo que sigue. Resumen, Resultados, Cómo lo pensé y el cierre (divisor y procedencia) van fuera de los grupos, sin rótulo.
- **Rótulo:** la voz mono de los rótulos de la ficha (`--font-mono`, `--text-meta`), en `--color-ink-muted`, sin mayúsculas forzadas. Desde 1024 px va en la columna `read`, como el título.
- **Espacios:** el rótulo va a `--spacing-section` + `--spacing-module` (104 px) de lo anterior; del rótulo al título, 8 px (`--spacing` × 2). Los demás h2 del caso van a `--spacing-section` (64 px): el corte de un grupo se lee más grande que el de una sección. En el caso 2 el primer grupo viene después de Resultados: los 104 px son los del rótulo y no se suman a otros.
- **Al saltar** desde el índice al primer h2 de un grupo, su `scroll-margin-top` cuenta el rótulo, así que el rótulo queda bajo el header en el mismo lugar que el título de cualquier h2.
- **Estructura:** cada grupo es una `<section>` nombrada por su rótulo (`aria-labelledby`), con `display: contents`: no ocupa caja y sus bloques siguen siendo celdas de la retícula del cuerpo. Los h2 no cambian de nivel. VoiceOver en Safari anuncia el rótulo seguido de "región", y Chrome expone la sección como región (verificado con los rótulos anteriores; la estructura no cambió).

### Recuerdo y lección
- **Recuerdo (cita):** un filete `--color-line` a la izquierda, 24 px de sangría, `--text-lead`. Nada más.
- **Lección:** una sola frase en negrita, en tinta sobre el papel como el cuerpo (`--color-ink`), sin campo ni ocre: destaca con su marco y su aire, no con color. Marco de 1 px en `--color-line` alineado con su caja, sin corrimiento ni modo de mezcla; relleno 24 px, en la columna `read`, a todo su ancho. Hanken, un escalón por debajo de los títulos para no competir con ellos: `--text-heading-sm` (19 px) en celular y `--text-lead` (20 px) desde 640 px, con su interlineado y `--tracking-heading`. Un solo gesto por caso.

### Divisor y procedencia
El divisor (`---`) cierra el caso: un filete `--color-line` a `--spacing-section` (64 px) de lo anterior, en la columna `read` desde 1024 px, alineado con el texto. Debajo, a 24 px, el aviso de procedencia en Hanken `--text-small` `--color-ink-muted`.

### Filas de caso (interacción insignia)
Un caso en una lista (el índice del inicio y "otros casos") es una fila sobre la retícula, no una tarjeta: toda la fila es el enlace (nombre = el título; descripción = lo demás que se ve: en el inicio, el contexto ("Datamart") y las etiquetas; en "otros casos", el contexto). En "otros casos", filetes `--color-rule` entre filas y relleno vertical `--spacing-group` (24 px); en el índice del inicio, ni filetes ni relleno: los casos se separan solo con aire, `--spacing-module` (40 px) entre las etiquetas de uno y la portada del siguiente, en todos los anchos. El índice del inicio no lleva título visible: la `<section>` lleva el ancla (`#casos-de-estudio` / `#work`) y se nombra con `aria-label` ("Casos de estudio" / "Work"), y el título de cada caso es un `h2`, justo debajo del `h1` de la página. La lista empieza sin línea encima, a `--spacing-module` de la bienvenida en celular, a `--spacing-section` desde 640 px y a `--spacing-group` (24 px) del header desde 1024. En el inicio, en todos los anchos y en este orden: la portada arriba, en su proporción (hoy, 19:9), a todo el ancho de su columna en todos los anchos, y `--spacing-inline` (12 px) debajo; el título a `--text-heading` (26 px, 1,2), a todo el ancho de su columna, con `text-wrap: balance`; a 8 px (`mt-2`, la unidad base), el contexto a `--text-small` ("Datamart"), en `--color-ink`, y a su lado la duración del caso ("4 meses"), en la misma línea y tamaño, en `--color-ink-muted`, sin barra: la separa un espacio de texto más 4 px (`ms-1`), unos 8 px en total, para que se lea como un dato secundario del contexto y el lector de pantalla diga "Datamart 4 meses"; a `--spacing-inline`, las etiquetas en mono, con `--spacing-group` entre ellas y `--spacing` (4 px) entre líneas. La portada nunca va al lado del texto: es lo que invita a leer. Desde 1024 px los casos van uno debajo del otro en la columna derecha del inicio, sin columna de margen. **Primera pantalla:** la portada y el título del caso 1 se ven completos sin scroll. Con los títulos actuales (medido el 2026-11-02), el del caso 1 cabe en una línea desde 1280 px, y la portada del caso 2 empieza en 697 px a 1440×780 (asoma 83 px), en 695 a 1280×700 (asoma 5) y en 642 a 1024×650 (asoma 8). En "otros casos": título (máx. 28 ch) y, debajo, el contexto a `--text-small`, en `--color-ink` como en el inicio. Su h2 va sin línea encima, como los h2 del cuerpo; las filas conservan sus filetes. Desde 1024 px, su h2 y las filas con sus filetes van en la columna `read`: las líneas empiezan donde empieza el texto. Su h2, `--spacing-group` hasta la lista; cada fila, `--spacing-group` arriba y abajo, y `--spacing-inline` entre el título y el contexto.

**Hover y foco en el índice del inicio:** al pasar el puntero (solo con `@media (hover: hover)`) o con el foco de teclado (siempre) sobre la tarjeta, el título se subraya como en "otros casos" (la misma regla, `.case-row-title`: 1 px en `currentColor`, a 0,24 em). La portada no cambia: sin zoom ni escala (quitado el 2026-11-05). Las señales de enlace son ese subrayado, el cursor de mano y el contorno de foco. Toda la tarjeta es un solo enlace y el foco es el contorno `--color-mark` de 2 px del sitio, a 3 px, alrededor de la tarjeta.

**En "otros casos"** (sin portada): con el puntero (`@media (hover: hover)`) o con el foco de teclado, el título se subraya como cualquier enlace (1 px en `currentColor`, a 0,24 em; `.case-row-title`, la misma regla que en el inicio); el foco lleva además el contorno del sitio alrededor de la fila. Sin fondo.

**Movimiento, dos transiciones en el sistema:** el fundido de las portadas (placeholder → póster → video), `opacity` en `--duration-scale` (320 ms) con `ease-out`, y el header headroom de los casos, `transform` en `--duration-shift` (180 ms) con `--ease-shift` (`cubic-bezier(0.16, 1, 0.3, 1)`), que no pasa de su valor final (sin rebote). Las dos solo con `prefers-reduced-motion: no-preference`; con movimiento reducido, la portada aparece sin fundido y el header aparece y se va de golpe.

### About
El título en tinta sobre el papel, como en el caso (ver Opener). El cuerpo en una columna sobre las líneas de la retícula, sin riel ni índice: desde 1024 px usa una columna del mismo ancho que la de los casos, `--container-column` (768 px desde unos 1268; a 1024, 538,6, lo disponible), con el texto, los h2, las capturas y la galería alineados a los dos bordes, pero centrada en la página: el About no tiene índice, así que no reserva el riel y le quedan márgenes iguales a cada lado (256 px a 1280, 336 a 1440). `components/visual/sizes.ts` calcula ese mismo ancho para las fotos. El primer párrafo a `--text-lead`; el resto a `--text-body`. El primer párrafo es solo la presentación ("…y los últimos cinco en fintech B2B."); el que le sigue va aparte, a `--text-body`, a `--spacing-stack` (16 px) del primero, como entre cualquier par de párrafos. Los dos van en la columna del texto, a la derecha del retrato desde 1024 px. **Bloque de presentación y retrato:** el título y los dos primeros párrafos forman un solo bloque. Por debajo de 1024 px, sin foto: título y los dos párrafos a todo el ancho y en ese orden, el primer párrafo a `--spacing-module` del título, como si la foto no existiera (no se muestra ni se descarga). Desde 1024 px, la foto (`about-retrato`), cuadrada (`ratio: "1/1"` en el registro, fija entre anchos), va a la izquierda, en las 4 primeras de las 10 columnas del cuerpo (~40 %), y el bloque en las 6 últimas (~60 %), separados por `--spacing-column`. La foto ocupa el 96 % del ancho de esas cuatro columnas, pegada a su borde izquierdo para seguir en la retícula, sin borde. Es cuadrada para que a 1280 px su alto sea el del bloque de texto en español, desde el borde de arriba del título hasta la última línea del segundo párrafo (274 px). El archivo viene recortado desde abajo a esa proporción: la cabeza y el aire de arriba no se tocan, y quedan la barbilla, el cuello y el escote del buzo. La foto ocupa las cinco filas, el bloque las tres del medio, y las dos filas vacías de los extremos (`1fr`) se reparten por igual lo que sobre: si el bloque es más alto que la foto, la foto se centra en él. Medido: a 1280 px, foto 274 × 274 y bloque de 274 (a la par, arriba y abajo); a 1440, 274 × 274 y 277 (la foto se centra en el bloque, 1,8 px de cada lado); a 1024, 185 × 185 y 385 (el texto se parte en más líneas y la foto queda centrada en el bloque); en inglés a 1280, 274 y 302 (14 px de cada lado). El h1 vive dentro del cuerpo, con el estilo de los openers (`.opener-title`, máx. 20 ch), a `--spacing-section` del header, para compartir filas con la foto. Las dos capturas de juegos van completas, con la proporción de su archivo (las dos 16:9, así que comparten alto), sin recortes, sin zoom y sin pie: apiladas en celular y lado a lado desde 640 px. Desde ese ancho el cuerpo es una grilla de diez columnas separadas por `--spacing-column`: todo ocupa las diez, salvo dos piezas seguidas, que comparten fila con cinco columnas cada una, y, desde 1024 px, el bloque de presentación con el retrato (cuatro de foto y seis de texto); una pieza sola y la galería ocupan las diez. Sin floats, ningún margen se pierde: un h2 que sigue a las piezas queda a `--spacing-section` (64 px) de ellas, con la misma regla que los h2 de los casos, y un párrafo queda a `--spacing-module`. La galería ya no es un bloque 2:1: son columnas apiladas, dos en celular y tres desde 640 px (el ancho donde el cuerpo se vuelve grilla), separadas por `--spacing-column`, con `--spacing-column` también entre una foto y la siguiente. Cada foto ocupa el ancho de su columna y el alto que le da su archivo, completa, sin recortes, sin zoom y sin pie. Son siete fotos, solo con amigos y familia (la foto en solitario es el retrato, arriba, y no se repite). Con proporciones distintas, las columnas no terminan a la misma altura (a 1280 px, 3, 2 y 2 fotos, con 729, 520 y 657 px). El orden va por columnas (de arriba abajo, después la siguiente), y el lector de pantalla las lee en el orden del registro. No son enlaces: sin hover, sin clic y sin lightbox.

### 404
Fuera del layout: sin header ni footer. La página es el mensaje solo, en tinta sobre el papel, centrado en el viewport, sin campo, sin marco y sin líneas; 24 px (40 px desde 640) de relleno lateral, ancho máximo el del marco. La cara y el h1 van en línea, misma familia, tamaño (`--text-display`), peso y color, así que la cara se lee como las primeras palabras del mensaje; la cara es una imagen con nombre (`role="img"`). "Ir al inicio", a `--spacing-module` del mensaje, es un enlace como los del footer: el estilo de enlace del sitio, sin nada propio (mismo tamaño y color, en `--color-ink`; subrayado de 1 px en `--color-rule` a 0,24 em, que pasa a `currentColor` al pasar el puntero). Su foco es el del sitio: contorno ocre de 2 px a 3 px (4,0:1 en claro, 6,1:1 en oscuro sobre el papel).

### Aviso de traducción (/en)
Cuando el cuerpo de una página en inglés cae al español, una franja en papel entre el header y el comienzo de la página (la apertura de la página), cerrada por su propio filete a sangre: `--text-small` en `--color-ink-muted`, con el enlace a la otra versión en `--color-ink`, peso 500, sin cortar. Se lee antes del cuerpo y nunca se confunde con él. También aparece en el inicio en /en cuando algún caso del índice cae al español.

### Botón de copiar el correo y su confirmación
En la bienvenida y en el footer, el correo es un `<button>`. En la bienvenida muestra la dirección completa, con el nombre accesible "Copiar augustocaraballo116@gmail.com"; en el footer, el texto "Email", con el nombre accesible "Copiar email" / "Copy email". Los dos contienen el texto visible (WCAG 2.5.3). Se ve como los enlaces de contacto de su lugar (`.link-button`: mismo subrayado de 1 px, sobre el campo en `--color-on-field-muted`, con puntero en `currentColor`). Al activarlo (clic, Enter o Espacio) copia la dirección y muestra la confirmación: una burbuja fuera del flujo, para que nada se mueva, con fondo `--color-mark`, texto `--color-paper` a `--text-lead` (20 px) en peso 600, relleno 6/12 px, esquinas rectas y sin sombra. Es texto grande, así que el par vale con 4,0:1 en claro (6,1:1 en oscuro). En la bienvenida va 8 px encima del botón, alineada con su inicio. En el footer va a su lado, antes de su inicio, a 8 px y centrada en vertical con la fila (15 px de aire arriba y abajo dentro del footer): ahí no tapa ningún enlace, porque "Email" es el primero, y no cruza la línea. Donde a ese lado no cabe (por debajo de unos 650 px: a 390 hay 62 px libres y la caja mide 161), vuelve encima del botón, centrada sobre él o, si así tampoco cabe, alineada con su inicio o su final; solo ahí cruza la línea del footer. Nunca queda a menos de `--spacing-inline` (12 px) del borde de la pantalla. Lo decide `CopyEmail` antes de pintarla: prueba cada lugar en orden, midiendo la caja, y se queda en el primero que cabe. El texto lleva exclamación: "¡Email copiado!" / "Email copied!". Desaparece sola a los 2 s y se cierra con Escape. Aparece y se va sin transición (las del sistema son solo la de la fila de caso y la del header), así que no depende de `prefers-reduced-motion`. No es un tooltip: es un mensaje de estado en una región `aria-live="polite"`, sin `role="tooltip"` ni `aria-describedby`. Sin JavaScript, o si el portapapeles falla, el correo es un enlace `mailto:` con el mismo texto.

### Controles del video

Los únicos controles sobre una pieza, en los videos de más de 5 s: una fila en la esquina superior derecha del video, a `--spacing-inline` (12 px) del borde superior y del derecho, donde se ven antes y tapan menos alto en los videos chicos. Pausa va en la esquina; reiniciar, a su izquierda, a 8 px. En el código va primero reiniciar, así que Tab los recorre de izquierda a derecha. Cada botón es un cuadrado de papel de 32 × 32 px (pasa los 24 px mínimos de WCAG 2.5.8; no baja de 32), con fondo `--color-paper` al 90 % (`color-mix` con transparente, en claro y en oscuro), para que tape menos la pieza; borde de 1 px en `--color-line`, esquinas rectas y sin sombra. El ícono y el borde no llevan transparencia. En el peor caso el ícono queda a 10,5:1 sobre el fondo (modo oscuro con un cuadro blanco detrás; en claro, con negro detrás, 12,2:1). Los íconos son de líneas, no glifos, de 16 px en `--color-ink` con trazo de 1,5 px: dos trazos verticales para pausar, un triángulo de contorno para reproducir y una flecha circular hacia la izquierda para reiniciar (`RotateCcw`). En reposo no hay ocre: el ocre aparece solo con el foco de teclado, el contorno del sitio (2 px a 3 px). Sin transición: el ícono cambia de golpe. No tienen texto visible; sus nombres accesibles son "Pausar video" mientras se mueve, "Reproducir video" mientras está quieto, y "Reiniciar video". Reiniciar vuelve a 0 y reproduce, aunque estuviera pausado.

**Tocar el video.** En los mismos videos, un clic o un toque en cualquier parte del video hace lo mismo que el botón de pausa (y cambia su ícono y su nombre), con cursor pointer en desktop. Es solo para mouse y dedo: el video no recibe foco, no tiene rol ni se anuncia; con teclado y lector de pantalla mandan los botones. No aplica con movimiento reducido, donde el video muestra el póster.

**Cuándo aparecen.** Los dos botones, en los videos de más de 5 s (WCAG 2.2.2). Con movimiento reducido (donde el video no arranca solo) o si el navegador no deja arrancarlo, aparece al menos el de reproducir, también en los videos cortos. Los videos cortos, con movimiento normal, no llevan controles ni responden al toque.

### Enlaces, foco y selección
Enlaces subrayados con 1 px en `--color-rule` a 0,24 em; con puntero, en `currentColor`. Foco: contorno de 2 px en `--color-mark` a 3 px (en el campo, `--color-on-field`). Selección de texto: fondo `--color-mark` con texto `--color-paper` (4,0:1 en claro, 6,1:1 en oscuro), también dentro del campo, donde un resaltado azul no se vería; lo activa el propio visitante, así que se acepta por debajo de 4,5:1. Cursor de texto en `--color-mark`. La scrollbar usa `--color-rule` sobre `--color-paper`.

## Lista para Figma

Cada token de `app/globals.css` es una variable de Figma con el mismo nombre (sin el `--`). Colecciones:

| Colección | Variables | Modos |
|---|---|---|
| **Color** | `color/paper`, `color/paper-sunk`, `color/ink`, `color/ink-muted`, `color/rule`, `color/line`, `color/field`, `color/on-field`, `color/on-field-muted`, `color/mark`, `color/danger` | **Light** y **Dark**: el primer valor de cada `light-dark()` va en Light y el segundo en Dark. Los alias de shadcn, si hacen falta, son variables que apuntan (alias) a estas, nunca valores. |
| **Typography** | Familias (`font/sans`, `font/mono`), tamaños e interlineados (`text/meta` … `text/display` y su `line-height`), pesos (`font-weight/regular`, `/semibold`), tracking (`tracking/display`, `/heading`) | **Mobile (390)** y **Desktop (1440)** para `text/title` y `text/display`; el resto, igual en los dos modos. |
| **Spacing** | `spacing` (4), `spacing/inline`, `/stack`, `/group`, `/module`, `/section`, `/field-inset`, `/content-inset`, `/gutter`, `/column` | **Mobile (390)** y **Desktop (1440)** para `field-inset`, `gutter` y `column`. `content-inset` solo existe por debajo de 1024 px: 16 a 390 y 150 a 1023 (un modo **Tablet (1023)** o dos variables). |
| **Grid** | `container/frame` (1208), `container/measure` (640), `container/margin` (96), `container/rail` (224), `breakpoint/sm` … `/xl`, `header/height` (60), `header/link-height` (32), `rail/offset` (32) | Un modo. La retícula de 1024 px en adelante es un layout grid de Figma con columnas de 96, 560, flexible y 224, separadas por `spacing/column`. |
| **Radius/Border** | `radius/none` (0), `border/hairline` (1), `border/mark-width` (3), `corner-mark/length` (10), `corner-mark/gap` (4) | Un modo. |
| **Effects** | `field-shift/x` (6), `field-shift/y` (5), `duration/shift` (180 ms), `duration/scale` (320 ms), `ease/shift` | Un modo. |

Lo que Figma no expresa directamente:
- **Tamaños con `clamp()`:** Figma no interpola. Se guardan como dos modos (Mobile 390 / Desktop 1440, con los valores de las tablas de arriba) o como dos variables (`text/display-mobile`, `text/display-desktop`). En el código siguen siendo un solo token fluido.
- **`light-dark()`:** se traduce a los modos Light/Dark de la colección Color.
- **El grano:** no es una variable; es una capa fija sobre el frame, con relleno de imagen en mosaico (`app/grain.png`, 128 × 128 px) teñido con `color/grain` (tinta al 4 % en Light, `#EAE4DA` al 2 % en Dark), en modo de mezcla Normal.
- **Multiply de la línea sobre el campo:** modo de mezcla Multiply en la capa de línea, solo en el modo Light.
- **Marcas de esquina y corrimiento:** se construyen como componentes (cuatro pares de trazos; el marco desplazado 6/5 px), no como variables.
- **Easing y duración:** el fundido de las portadas usa `duration/scale` (320 ms, `ease-out`) y el header headroom `duration/shift` (180 ms) con `ease/shift`, `cubic-bezier(0.16, 1, 0.3, 1)`.

## Do's and Don'ts

### Do:
- **Do** usar solo los tokens de `app/globals.css`; un valor nuevo se agrega primero como token, con su pareja claro/oscuro si es color.
- **Do** correr siempre el campo 6 px y 5 px respecto de su línea (`--field-shift-x`, `--field-shift-y`).
- **Do** abrir cada página en papel, con el h1 en tinta (en el caso, su bloque de portada, título y ficha), y cerrarla con el footer en papel, bajo su línea a sangre.
- **Do** marcar "aquí estás" con el ocre y con algo más que el color (la barra de 3 px, el peso).
- **Do** pasar el foco a `--color-on-field` dentro del campo.
- **Do** mostrar una pieza pendiente como su marco de línea con marcas de esquina, sin dibujar lo que no existe.
- **Do** alinear títulos, texto y piezas en `read-start` desde 1024 px.
- **Do** mantener el texto de lectura a 35 rem y en Hanken.
- **Do** respetar `prefers-reduced-motion`: el fondo de la fila aparece sin fundido.

### Don't:
- **Don't** usar en el sitio el vocabulario del grabado (matriz, plancha, prueba, registro ni equivalentes): ni en copy, etiquetas, `aria-*`, metadatos, interfaz ni nombres de clases.
- **Don't** poner sombras, esquinas redondeadas ni tarjetas.
- **Don't** usar el ocre como color de texto sobre papel claro (4,0:1) ni como decoración o botón (salvo el fondo de c2-portada: ver The One Warm Point Rule).
- **Don't** cambiar el campo entre temas ni animarlo en bucle; no hay entradas animadas por sección.
- **Don't** agregar una tercera transición: las únicas son la de la fila de caso y la del header headroom.
- **Don't** dibujar iconos con glifos; se dibujan con líneas.
- **Don't** usar la mono para frases: es la voz de los datos.
- **Don't** usar motivos japoneses decorativos (olas, sellos, kanji); el japonismo entra por el oficio (las marcas de esquina, la familia M+).
- **Don't** esconder el header en el inicio ni en el About: ahí es la navegación principal y va siempre a mano. El headroom (se esconde al leer hacia abajo y vuelve al subir) es solo de los casos, que son largos y necesitan la pantalla para leer.
