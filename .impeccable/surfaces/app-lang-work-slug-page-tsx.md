---
version: 1
slug: "app-lang-work-slug-page-tsx"
primary_target: "app/[lang]/work/[slug]/page.tsx"
related_targets: []
---

# Página de caso · `/[lang]/work/[slug]`

Primera superficie de la fase 5. Modo **Read**. Camino: código (no hay generación de imágenes). Las tres páginas de caso comparten esta superficie; el caso 1 es el de referencia.

## Lectores y trabajo

- Los dos lectores, en capas. Arriba, el reclutador resuelve en 15 s qué caso es, qué rol tuvo Augusto, qué hizo él y qué no. Debajo, el Product Lead lee la historia completa con calma.
- Éxito: el lector entiende el sistema antes que las pantallas y llega sin buscar al CV (header) o al correo y LinkedIn (footer).
- Se sentiría equivocado como artículo de blog, como documentación técnica o como informe de consultora.

## Contenido y restricciones

- El copy es el de `content/<lang>/cases/*.mdx` y del diccionario de UI; no se toca, y no se agrega texto de interfaz. La estructura del MDX expresa jerarquía, no forma, y el MDX no se reordena.
- Las piezas visuales se diseñan para las reales: varias explican el sistema (diagramas, flujos) y la estructura les reserva su lugar. Mientras falten, la pieza pendiente es un marco vacío con su leyenda (el caption que ya existe) y la proporción mínima actual. No se dibuja nada que no exista; cómo entra la pieza real se decide al producir las piezas.
- Se conservan el contenido, la estructura semántica, la navegación y todas las decisiones de DECISIONS.md.
- **El vocabulario del grabado es interno.** Nunca aparece en el sitio: ni "matriz", ni "plancha", ni "prueba", ni equivalentes, en pies, etiquetas, `aria-*`, metadatos ni textos de interfaz. El visitante siente el efecto; no lee la metáfora.
- El japonismo no es una penalidad. Lo que queda fuera son los motivos: olas, sellos, kanji decorativo y texturas.

## Direction contract

THESIS: La estructura es una matriz de línea que no cambia y el color es una plancha que se cambia encima, la misma lógica de la plantilla del caso 1 (una aplicación, la tinta de cada banco). Rechaza el caso de estudio por defecto: portada a todo el ancho, ficha en rejilla y una columna gris que podría ser de cualquiera.

OWN-WORLD: Dos capas separadas, como en Amano: la línea da la estructura (filetes finos de tinta casi negra `#1F1D1B` sobre papel neutro `#EDEDEA`) y el color da el tono en campos planos sin bordes ni sombras: un azul desplazado hacia el verde `#2A5263` en el campo de apertura y un solo punto cálido, un ocre desplazado hacia el rojizo, `#B0642C` (enlace actual y sección actual). En oscuro es la misma matriz impresa con otra tinta: fondo `#121C20`, texto `#E4E4DF`, el mismo campo `#2A5263` y ocre `#D6844A`. En claro el ocre es una marca y nunca color de texto (3,8:1); en oscuro puede ser texto (6:1). Hanken Grotesk en títulos, ficha y leyendas; Source Serif 4 para leer. Esquinas rectas. Sin texturas de papel, grano, semitonos, desregistro simulado, imitación de tinta ni motivos japoneses. Nunca "teal y naranja" de cine.

STORY: El lector entiende en 15 s qué caso es, qué hizo Augusto y qué no es suyo. Luego cree que diseña la máquina que produce el producto, porque la página misma se construye así, y descarga el CV, escribe o se queda leyendo.

FIRST VIEWPORT: El header no cambia: nombre, "Casos de estudio", "Sobre mí" y "CV"; el correo y LinkedIn viven en el footer y en la bienvenida del inicio. Debajo, un campo de color plano a todo el ancho con el título, el contexto, el año y las etiquetas, en papel sobre el campo. Después, sobre papel, la portada y la ficha de rol (Rol, Cuándo, Equipo, Qué hice yo), y el índice de secciones. Principio fijo: en celular, "Qué hice yo" tiene que verse rápido. La relación entre portada y ficha se resuelve en el QA de diseño, en celular y escritorio.

FORM: Producción de estampas por planchas: una matriz de línea registrada y una plancha por color. Posición 1 de la lista ordenada de la mano 2 (elegida como la primera opción de Impeccable, no la del sorteo). Clave de semilla `5610f89d` (re-roll 1).

Signature interaction: el tema sigue al sistema y cambia la tinta, nunca la estructura: claro y oscuro son la misma página con otra plancha. Lenguaje de movimiento: el color nunca se anima; ninguna entrada animada por sección; los cambios de estado son instantáneos o, como mucho, un fundido corto que explica qué cambió, y con `prefers-reduced-motion` no hay ninguno.

Disciplinas que se conservan de la mano 1: lo suyo acotado y un resumen arriba para los 15 s. Ninguna caja: la jerarquía se hace con peso, espacio y campos de color, no con bordes. El índice marca la sección actual con una marca, no solo con color. Una sola medida de lectura para la prosa (unos 66 caracteres). Antes y Después en el mismo encuadre, alineados.

Sin detalle de segunda mirada por ahora. Las marcas de registro se reconsideran solo si el critique les encuentra una función.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Pendientes del QA de diseño

No se resuelven ahora.

1. **Portada y ficha en la primera pantalla.** Su relación se decide en celular y escritorio, con "Qué hice yo" visible rápido en celular.
2. **"Qué hice yo" en la ficha de rol.** En la muestra de paleta quedó en una columna demasiado angosta (una o dos palabras por línea), y es el texto que más tiene que leerse.
3. **Calidez del papel.** `#EDEDEA` puede sentirse frío; se revisa en pantalla al construir, sin llegar a crema.
