---
version: 1
slug: "app-lang-work-slug-page-tsx"
primary_target: "app/[lang]/work/[slug]/page.tsx"
related_targets: ["app/[lang]/page.tsx","app/[lang]/about/page.tsx","app/global-not-found.tsx","app/[lang]/layout.tsx"]
---

# Todo el sitio · dirección "Matriz y planchas", versión comprometida

Empezó como la superficie de la página de caso (`/[lang]/work/[slug]`). Desde el 2026-10-10 Augusto fija esta dirección para todas las superficies: inicio, los tres casos, About, 404, header y footer, en claro y oscuro, de 390 a 1440. Modo **Read** en casos y About; el inicio es Read con la bienvenida como primera respuesta. Camino: código (no hay generación de imágenes en esta máquina). Sin rondas de concept-seed ni páginas de decisión: la dirección la fija el usuario.

## Lectores y trabajo

- Los dos lectores, en capas. Arriba, el reclutador resuelve en 15 s quién es Augusto, qué hizo y qué no es suyo. Debajo, el Product Lead lee con calma.
- Éxito: correo, LinkedIn o CV sin buscar. Se sentiría equivocado como artículo de blog, documentación técnica, informe de consultora o plantilla de portafolio.

## Contenido y restricciones

- El copy es el de `content/`; no se toca y no se agrega texto de interfaz. Si falta un texto, hueco marcado y anotado. El MDX no se reordena: el orden visual se resuelve con composición (grid y `order` solo sobre piezas sin nada enfocable).
- Pieza pendiente = estructura esperando su color: el marco de línea con sus marcas de esquina y su leyenda, sin color ni dibujo. Nunca se dibuja lo que no existe.
- **El vocabulario del grabado es interno.** Ni "matriz", ni "plancha", ni "prueba", ni "registro" ni equivalentes en el sitio: pies, etiquetas, `aria-*`, metadatos, textos de interfaz ni nombres de clases. El visitante siente el efecto.
- Japonismo permitido sin motivos (olas, sellos, kanji decorativo). Entra por el oficio: las marcas de esquina de la estampa (kentō) como marcas de alineación con función, y la tercera voz tipográfica de la familia M+.
- Header fijo en contenido: nombre, Casos de estudio, Sobre mí, CV. Correo y LinkedIn en el footer y en la bienvenida. Sin teléfono en ningún lado.
- Primera pantalla de cada página: quién es y qué hizo. En los casos, portada, título, contexto y ficha (con "Qué hice yo") entran completos en 1440×900 y en 390×844.

## Direction contract

THESIS: La estructura es una línea que no cambia y el color se imprime encima, en campos planos que no coinciden exactamente con ella (las páginas abren y cierran en papel; el campo queda como un gesto dentro de la página, y el azul se reserva para darle fuerza a las piezas visuales): la misma lógica de la plantilla del caso 1 (una aplicación, la tinta de cada banco), extendida a todo el sitio. Rechaza el portafolio por defecto: hero centrado, grilla de tarjetas iguales con sombra y una columna gris que podría ser de cualquiera.

OWN-WORLD: Papel neutro y claro `#F4F4F1` (oscuro `#1A1816`, cálido), tinta `#1F1D1B` (oscuro `#EAE4DA`), filetes finos `#D2CEC6` / `#4A453F` y una línea estructural gris `#9E9992` / `#8A847A`. Un campo azul verdoso `#2A5263`, el mismo en los dos temas, impreso a sangre con un desplazamiento fijo respecto de la línea (6 px, 5 px) solo en la lección; nunca en las aperturas, el footer ni las filas, con sobreimpresión (multiply en claro) donde la línea lo cruza. Un grano fino sobre todo el sitio, fijo a la ventana como un vidrio: la página pasa por debajo y el grano queda quieto. Un solo punto cálido, ocre `#B0642C` / `#D6844A`: dónde estás (enlace actual, sección actual, foco). Marcas de esquina en la línea estructural que muestran a qué borde se alinean texto y piezas. Dos voces: Hanken Grotesk (títulos, interfaz, lectura) y M PLUS 1 Code (año, etiquetas, rótulos, metadatos). Esquinas rectas, sin sombras, sin cajas: jerarquía con peso, espacio y campos.

STORY: En 15 s el lector sabe quién es Augusto, qué caso mira, qué hizo él y qué no es suyo. Al recorrer nota que la página está construida como su trabajo (una estructura fija, color encima) y escribe, abre LinkedIn o descarga el CV.

FIRST VIEWPORT: Header sobre papel (nombre a la izquierda; Casos de estudio, Sobre mí, CV a la derecha; el actual con barra ocre) cerrado por un filete a sangre. Debajo, en el inicio y el About, el h1 en tinta sobre el papel, sin campo: en el inicio un rótulo en mono ("Te doy la bienvenida", en tinta tenue), el título al tamaño del de un caso ("Soy Augusto, / Product Designer", en dos líneas parejas), el resumen y el correo y LinkedIn (estos en tinta tenue); el nombre a escala grande ya no está; después, el índice de casos, cada uno con la portada 16:9 arriba y debajo el título, el contexto y año ("Datamart 2025") y las etiquetas en mono, separados solo con aire, sin filetes. Desde 1024 px son dos columnas: la bienvenida quieta a la izquierda, centrada en vertical, y los casos a la derecha, lo único que hace scroll, a 24 px del header; la portada y el título del primer caso entran sin scroll y asoma la portada del segundo. En un caso no hay campo: un solo bloque sobre el papel, igual en todos los anchos: la portada como banda (3:1 desde 768 px, 2:1 en celular), el título, el contexto con el año detrás ("Datamart 2025", el año en `--color-ink-muted`, sin etiquetas) y la ficha (Rol, Equipo y "Qué hice yo", cada rótulo sobre su valor: apilados en celular y en tres columnas desde 768 px). Todo entra a 1440×900 y a 390×844. El índice de secciones solo en escritorio, fijo en un riel a la derecha, sin rótulo visible y alineado arriba con el título; "Resumen" marcado desde que carga. Debajo de Resumen, Resultados y Cómo lo pensé, el índice agrupa el resto en los tres grupos del caso, con los rótulos propios de cada uno: cada rótulo en mono y tinta tenue, sin enlace, sobre sus secciones con sangría.

FORM: Producción de estampas por planchas: una línea registrada y una capa por color. Posición 1 de la lista ordenada de la mano 2 (la primera opción de Impeccable). Clave de semilla `5610f89d` (re-roll 1). Variante de paleta B, con el papel calentado en esta fase.

Signature interaction: al pasar el puntero o el foco por un caso del índice del inicio, la imagen de su portada escala un poco (1.03) desde su centro, en 320 ms, recortada adentro de su recuadro, y el título se subraya como en "otros casos": el recuadro y su marco no cambian, y el foco es el contorno ocre del sitio alrededor de la tarjeta. En "otros casos", sin portada, el título se subraya como cualquier enlace, con el puntero o el foco. Ya no hay fondo de papel hundido ni campo azul. Con `prefers-reduced-motion`, sin escala. El tema sigue al sistema y cambia el papel y la tinta, nunca la estructura ni el campo. Ninguna entrada animada por sección; el color nunca se anima en bucle.

Disciplinas que se conservan: lo suyo acotado y un resumen arriba para los 15 s; ninguna caja; el índice marca la sección actual con una marca, no solo con color; una sola medida de lectura (unos 80 caracteres); Antes y Después en el mismo encuadre, alineados en el margen.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Plan de la fase 5 (rediseño completo)

Un commit por etapa, cada uno con su verificación (lint, typecheck, formato, content:check, build; build de producción en el 3123 a 390, 768, 1024, 1280 y 1440, claro y oscuro):

1. **Tokens y tipografías.** `app/globals.css` por grupos (color en parejas `light-dark()`, tipografía, espacio, radios, bordes, retícula, efectos) con nombres 1:1 para variables de Figma; M PLUS 1 Code como tercera voz y la ツ de M PLUS 1 autoalojada.
2. **Header y footer.** El mismo mundo; skip link visible al foco; enlace actual con barra ocre; footer como cierre en el campo con el correo como acción principal.
3. **Página de caso.** Campo de apertura, ficha y portada (pendientes del QA), índice `<details>` en celular y riel fijo en escritorio, tablas apiladas con sus rótulos, Resultados como rótulo grande y texto, igual en los tres casos, cita, lección, divisor, aviso de procedencia y otros casos.
4. **Inicio.** Bienvenida sobre el papel, quieta a la izquierda desde 1024 px; índice de casos con la portada arriba de cada uno y la interacción insignia. Decide si "Casos de estudio" sigue en el menú.
5. **About.** Lo profesional primero; capturas y galería pendientes como bloques intencionales.
6. **404.** La cara en la línea del mensaje, con CSS; fuentes en `global-not-found.tsx`.
7. **Documentación.** Revisión final (impeccable-finish-reviewer), DESIGN.md y `.impeccable/design.json`, capturas de referencia en `.impeccable/review/`.

/en: interfaz en inglés, cuerpo en español con aviso. El aviso tiene su lugar fijo: una franja en papel con filete, entre el header y el campo, con el enlace a la versión en español.

## Pendientes del QA de diseño (resueltos en esta fase)

1. Portada y ficha en la primera pantalla: ficha primero y portada debajo, en todos los anchos.
2. "Qué hice yo" a todo el ancho de la ficha, en la letra de lectura.
3. Calidez del papel: `#EDEDEA` pasa a `#F4F2ED` (y el oscuro a `#1A1816`).
