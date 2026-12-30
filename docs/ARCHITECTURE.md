# Arquitectura del portafolio

Plan técnico del sitio. Define estructura, contratos y orden de trabajo. No define
colores, tipografías, espaciados ni tokens: eso sale de Impeccable en `DESIGN.md`.

Este documento es el plan y se ajusta a dos órdenes de fuentes. Para marca, voz y copy
mandan `docs/esencia-de-marca.md` y, después, `PRODUCT.md`. Para lo técnico manda
`DECISIONS.md` (y dentro de él, la entrada más reciente); si este plan la contradice, se
corrige el plan. `content/` es el copy y solo cambia cuando Augusto lo pide. `CLAUDE.md`
define cómo trabajamos. Las decisiones que salen de aquí se registran en `DECISIONS.md`.

**Vocabulario.** "Inicio" es la página principal (`/es`). "Portada" es solo la pieza
que encabeza cada caso; también aparece en su tarjeta del índice de casos.

---

## 1. Stack

| Pieza | Para qué |
| --- | --- |
| Next.js 16 (App Router) | Rutas, generación estática y metadata. |
| React 19 | Componentes. Por defecto, componentes de servidor. |
| TypeScript estricto | Ya activo en `tsconfig.json`. Los contratos de contenido y de piezas visuales se expresan en tipos. |
| Tailwind CSS v4 | Estilos. Los tokens vienen de `DESIGN.md`. |
| shadcn/ui | Primitivas accesibles (botón, separador, etc.). Se copian al repo y se adaptan; no es una dependencia que se actualice sola. |
| MDX | Copy de About y de los casos, con componentes semánticos. |
| Vercel | Despliegue. |

### Librería de MDX: `@mdx-js/mdx` directo, con un cargador propio

El cargador lee el archivo, separa el frontmatter, lo valida y compila el MDX con
`evaluate()` dentro de un componente de servidor. Como todas las páginas se generan
estáticamente, eso ocurre una sola vez, en el build.

Por qué esta y no las otras:

- **`@next/mdx`** (la oficial de Next) no lee frontmatter sin plugins extra. Además ata
  el contenido al bundler de Next, y con Turbopack solo acepta plugins con opciones
  serializables, lo que bloquea nuestros plugins propios. Es la opción menos portable.
- **Velite o Content Collections** validan colecciones con buenos tipos, pero agregan
  una capa con su propio ciclo de build y su propia configuración para resolver algo que
  aquí son tres casos y un About.
- **`@mdx-js/mdx`** es el compilador oficial del proyecto MDX, sobre el que están
  construidas todas las demás. Funciona igual en Next, en Astro o en un script de Node.
  El costo es escribir unas 60 líneas de cargador, y ese cargador es un buen ejercicio.

Plugins: `remark-gfm` (las tablas de Markdown), `remark-frontmatter` + `yaml` (leer
el frontmatter) y dos plugins propios: `remarkVisuals` y `rehypeSectionIndex` (ver
secciones 4 y 5). `rehypeSectionIndex` también pone los ids de los encabezados, sin
acentos ni diacríticos (`#donde-estaba-el-trabajo-de-verdad`), en vez de `rehype-slug`,
que los conserva. Ver `DECISIONS.md`.

### i18n: sin librería, con el patrón que documenta Next

Diccionarios por idioma, una función `getDictionary()` y el idioma leído con
`next/root-params`. Son unas 40 líneas.

`next/root-params` es estable desde Next 16.3.0 y no requiere ninguna opción
experimental (verificado en la documentación y en el código de la 16.3.7 instalada). Es
reciente, por eso vive detrás del adaptador `lib/platform/locale.ts`.

Por qué no `next-intl`: resuelve plurales, formatos de fecha, traducciones en
componentes de cliente y negociación de idioma. Aquí hay dos idiomas, un puñado de
textos de interfaz y ningún plural. Además mete un proxy y un provider propios de Next,
justo lo que la sección 6 quiere aislar. Si algún día hace falta, se cambia detrás del
mismo `getDictionary()`.

### Dependencias nuevas

Ninguna se instala sin aprobación, fase por fase.

| Paquete | Tipo | Para qué |
| --- | --- | --- |
| `@mdx-js/mdx` | runtime (build) | Compilar el MDX. |
| `remark-gfm`, `remark-frontmatter`, `yaml` | runtime (build) | Tablas y frontmatter. |
| `unist-util-visit` | runtime (build) | Recorrer el árbol en los plugins propios. |
| `@types/hast` | dev | Tipos del árbol HTML que recorren los plugins de rehype. |
| `@types/mdast`, `mdast-util-mdx-jsx` | dev | Tipos del árbol Markdown y de los nodos JSX de MDX que recorre `remarkVisuals`. Solo tipos. |
| `tsx` | dev | Ejecutar `scripts/content-check.ts` con los `paths` de `tsconfig.json` (`@/…`). Solo en `content:check`. |
| `zod` | runtime (build) | Validar frontmatter y propiedades de componentes MDX. |
| `prettier`, `prettier-plugin-tailwindcss` | dev | Formato uniforme y clases de Tailwind ordenadas. |
| `@playwright/test`, `@axe-core/playwright` | dev | Prueba de humo y accesibilidad por página. |
| `@lhci/cli` | dev | Lighthouse en CI con umbral de 90. |

**`cn`, revisado en la fase 0.** El paquete `cn` de npm es la utilidad actual de shadcn:
lo publica la cuenta `shadcn`, su repositorio es `github.com/shadcn-ui/cn` y la
instalación manual de shadcn/ui genera `export { cn } from "cn"` en `lib/utils.ts`.
Reemplaza a `clsx` + `tailwind-merge` sin dependencias y resuelve conflictos:
`cn("p-2", "p-4")` devuelve `"p-4"`. Se queda. Los componentes lo importan desde
`@/lib/utils`, así un cambio de paquete toca un solo archivo.

---

## 2. Mapa del sitio y rutas

```
/                         → redirección al idioma de entrada (hoy /es; /en al publicar el inglés)
/es                       inicio
/es/about                 About
/es/work/plantillas       caso 1  (id interno: case-1)
/es/work/skill-de-marca   caso 2  (id interno: case-2)
/es/work/backoffice-configurable   caso 3  (id interno: case-3)
/es/cv                    → redirección al PDF en español

/en                       inicio
/en/about
/en/work/templates
/en/work/brand-skill
/en/work/configurable-backoffice
/en/cv                    → redirección al PDF en inglés

/sitemap.xml, /robots.txt
```

Estructura de `app/`:

```
app/
  global-not-found.tsx    404 de todo el sitio, en el idioma de entrada
  [lang]/
    layout.tsx            <html lang>, header, footer, skip link, analítica
    page.tsx              inicio
    about/page.tsx
    work/[slug]/page.tsx
  sitemap.ts
  robots.ts
```

- `generateStaticParams` en `[lang]/layout.tsx` devuelve `es` y `en`; en
  `work/[slug]` devuelve los seis pares idioma–slug. `dynamicParams = false` en ambos:
  cualquier otra ruta da 404 sin llegar a renderizar. *Por qué: todo el sitio queda
  como HTML estático en el CDN, y una URL mal escrita no ejecuta código.*
- El segmento `work` es igual en los dos idiomas. Traducirlo (`/es/casos/...`) exigiría
  reescrituras en un proxy. Se puede hacer después sin tocar componentes.
- `/` → idioma de entrada y `/[lang]/cv` → PDF se declaran en `redirects()` de
  `next.config.ts`, no en un proxy. *Por qué: una redirección fija no necesita código que
  corra en cada petición, y Vercel la sirve desde el borde.* Son 307 (temporales), porque
  el idioma de entrada y el nombre del PDF pueden cambiar.
- **Idioma de entrada.** `/` redirige a `/en`, sin detectar el idioma del navegador
  (`Accept-Language`); quien prefiera español usa el toggle del header. Mientras la
  versión en inglés no esté publicada, `/` redirige a `/es`, y el cambio a `/en` se hace
  el día que se publique. Una URL con idioma nunca se redirige a otro idioma. Ver
  `DECISIONS.md`. Lo que tiene que estar listo ese día está en
  [`docs/publicar-en-ingles.md`](publicar-en-ingles.md).
- **404: `app/global-not-found.tsx`, en el idioma de entrada.** Un mensaje y un enlace
  que lleva a `/`, con el estilo de los enlaces del footer. Los textos salen del diccionario de `entryLocale` y `<html lang>` lo
  sigue, así que el 404 cambia de idioma solo cuando cambia la entrada. Requiere
  `experimental: { globalNotFound: true }` en `next.config.ts`.
  *Por qué no un 404 por idioma: con el layout raíz en `app/[lang]`, Next decide el 404
  de una URL desconocida antes de llegar a ese layout. Probado en el build de la fase 1:
  `app/[lang]/not-found.tsx`, solo o con una ruta comodín `app/[lang]/[...rest]` (con y
  sin `dynamicParams`), nunca se usó; siempre salió el 404 genérico de Next, en inglés y
  sin `lang`. Quitar `dynamicParams = false` del layout además hacía que `/fr`
  respondiera 200. `global-not-found` sí cubre toda URL desconocida y queda estático,
  pero no recibe la URL, así que no puede saber el idioma de quien llega.*
  Riesgo: es experimental y puede cambiar en una versión futura de Next; vive en un solo
  archivo. Como no pasa por el layout, carga `globals.css` por su cuenta y, en la fase
  3, también tendrá que aplicar el override de tema (`data-theme`).

---

## 3. Internacionalización

### Qué se resuelve por idioma

| Qué | Dónde vive | Cómo se resuelve |
| --- | --- | --- |
| Copy de páginas | `content/<lang>/about.mdx`, `content/<lang>/cases/*.mdx` | Cargador de contenido, con respaldo al español. |
| Textos de interfaz (nav, skip link, etiquetas) | `content/<lang>/ui.ts` | `getDictionary()`. El inglés **debe** estar completo: falla al compilar si falta una clave. |
| Datos del sitio (nombre, rol, contactos) | `content/site.ts` | Igual en los dos idiomas. Ver "Datos del sitio" en la sección 4. |
| Slugs | `content/routes.ts` | Mapa `id → { es, en }`. |
| Assets con texto | `visuals/registry.ts` | Una fuente por idioma opcional, con respaldo al español. |
| PDF del CV | `public/cv/` | `content/site.ts` declara el archivo de cada idioma; si el inglés volviera a `null`, se usa el español. |

Nada se traduce automáticamente. Si falta algo en inglés, se usa el original en español
y se marca, nunca se rellena.

### Cuando falta la versión en inglés

Un archivo en `content/en/` que no existe, o que está vacío como hoy, cuenta como
faltante. En ese caso:

1. La ruta `/en/...` existe igual y la interfaz (header, footer, etiquetas) está en
   inglés.
2. El cuerpo se carga desde `content/es/` y su contenedor lleva `lang="es"`, para que
   los lectores de pantalla lo pronuncien bien.
3. Arriba del cuerpo, un aviso breve **en inglés** dice que la traducción está
   pendiente y enlaza a la versión en español de esa página. El texto vive en
   `content/en/ui.ts` y lo escribe Augusto. Se implementa con la página de caso.
4. `<link rel="canonical">` apunta a la versión en español. La página no entra en el
   sitemap en inglés ni en el `hreflang`.
5. `/en/cv` entrega el PDF en inglés (desde el 2026-12-23). Si `cv.en` volviera a `null`,
   entregaría el de español.

*Por qué: el sitio en inglés sigue siendo navegable y nunca muestra una página rota ni
una traducción automática. Para los buscadores no hay contenido duplicado, porque la
versión original queda declarada como canónica.*

### Toggle de idioma

- **Qué muestra.** Los dos idiomas, en orden fijo: "English · Español", igual en `/es`
  y en `/en`, escritos en su propio idioma y sin banderas. Nombres completos desde
  700 px; por debajo, siglas ("EN", "ES"), porque los nombres completos no caben en la
  fila del header (medido: en español no caben de 640 a 680 px). Los nombres, las siglas
  y el orden viven en `languageNames` de `content/locales.ts`.
- **Siglas accesibles** (`ShortLabel`, `components/layout/short-label.tsx`): la sigla es
  un `<span aria-hidden="true">` y el nombre completo sigue en el HTML, oculto solo a la
  vista por debajo de 700 px (`.short-label` / `.full-label` en `globals.css`). El nombre
  accesible es siempre "English" o "Español", con su `lang`. Como la sigla es el inicio
  del nombre, cumple 2.5.3 Label in Name. El mismo componente acorta "Casos de estudio" a
  "Casos" en el menú (`navWorkShort` en `ui.ts`; en inglés, "Work" no cambia).
- **El actual** no es enlace: es texto con `aria-current="true"`. **El otro** es un
  enlace a la misma página en ese idioma, en la misma pestaña, con `hreflang` y `lang`.
  Cada nombre lleva su `lang` (`"en"` o `"es"`), para que el lector de pantalla lo
  pronuncie bien.
- **Se ve como la navegación principal**, con la misma clase `.site-nav` (`globals.css`).
  El actual lleva la barra ocre del ítem activo (`--color-mark`, `--border-mark-width`,
  a 0,45 em del texto). El otro va sin subrayado en reposo y con el subrayado en
  `currentColor` con puntero o con foco de teclado, además del contorno ocre del foco.
  Sin separador: los separa un gap propio, `--spacing-inline` (12 px), más corto que el
  del menú y el mismo en todos los anchos. Cada uno mide al menos 24 px de ancho
  (2.5.8). Por debajo de 640 px cierra la fila del header, a la derecha y a 16 px como
  mínimo del menú; donde no cabe (por debajo de 342 px en español y de 350 en inglés)
  baja a su propia línea, alineado a la derecha.
- **Contenedor.** Un `<nav>` con nombre accesible ("Idioma" / "Language", clave
  `languageLabel` de `ui.ts`), con una lista (`<ul class="site-nav">`) de dos ítems. Va
  en el `<header>`, después de la navegación principal.
- **Destino.** Se calcula con `content/routes.ts` y la ruta actual. En un caso,
  `/es/work/plantillas` ↔ `/en/work/templates`. Como el respaldo al español garantiza que
  la página equivalente siempre existe, el toggle nunca lleva a un 404. Si una ruta no
  estuviera en el mapa, lleva al inicio del otro idioma.
- Es un componente de cliente pequeño, porque necesita `usePathname()`. El header le
  pasa como prop el mapa de rutas ya resuelto (`lib/i18n/paths.ts`), que son unas diez
  entradas. Las páginas se prerenderizan con su ruta, así que el `href` ya está en el
  HTML estático.
- **Cuándo se muestra.** Solo cuando `entryLocale` es `"en"`, es decir, el día que se
  publique el inglés. Mientras sea `"es"`, no se renderiza, y el inglés se publica con
  un solo cambio. *Por qué: mientras el inglés no esté traducido, el toggle llevaría a
  páginas con el cuerpo en español.*
- **Override para revisar**, en `content/site.ts`: `showLanguageToggle: false`. Con
  `true`, el toggle aparece en `npm run dev` aunque `entryLocale` sea `"es"`, para
  diseñarlo en la fase 5. Tiene los mismos dos candados que `theme` (sección 8):
  cualquier build lo ignora y manda `entryLocale`, y `content:check` falla en CI si
  queda en `true`.

---

## 4. Modelo de contenido

### Frontmatter

Se valida con `zod` al cargar. Un campo inválido rompe el build con el nombre del
archivo y del campo.

Los ids válidos no se escriben a mano en el esquema: salen de `content/routes.ts`. Para
agregar un caso basta con agregarlo ahí y escribir su MDX.

```ts
// content/routes.ts — única lista de páginas con contenido
export const routes = {
  about: { es: "about", en: "about" },
  cases: {
    "case-1": { es: "plantillas", en: "templates" },
    "case-2": { es: "skill-de-marca", en: "brand-skill" },
    "case-3": { es: "backoffice-configurable", en: "configurable-backoffice" },
  },
} as const;

export type CaseId = keyof typeof routes.cases;
export const caseIds = Object.keys(routes.cases) as [CaseId, ...CaseId[]];
```

```ts
// lib/content/schemas.ts
const description = z.string().min(1).optional(); // hueco marcado, ver abajo

const caseFrontmatter = z.strictObject({
  id: z.enum(caseIds),
  order: z.number().int().positive(),
  title: z.string().min(1),
  context: z.string().min(1),
  duration: z.string().regex(/^\d+\s\S/), // "4 meses": en meses, con cifras; <time dateTime="P4M">
  tags: z.array(z.string().min(1)).min(1),
  description,
  coverAlt: z.string().trim().min(1).optional(), // ver Portadas, sección 5
}).superRefine(/* coverAlt obligatorio si la portada del caso tiene source */);

const aboutFrontmatter = z.strictObject({
  id: z.literal("about"),
  title: z.string().min(1),
}); // sin description: el About no la lleva (sección 9, SEO)
```

`z.strictObject` rechaza los campos que no conoce. *Por qué: un campo mal escrito
(`titel:`) falla en el build en vez de ignorarse en silencio.*

**Cambio en los MDX, aprobado para la fase 2:** el campo `slug: case-1` pasa a llamarse
`id: case-1`, y `slug: about` pasa a `id: about`. Los slugs públicos viven en
`content/routes.ts` porque tienen que conocerse incluso cuando el archivo en inglés está
vacío. *Por qué: el id no cambia nunca y enlaza los idiomas. El slug es parte de la URL y
cambia por idioma.* No toca copy.

### Validación entre rutas y contenido

El cargador cruza `content/routes.ts` con los archivos de `content/` antes de compilar
nada. Si algo no coincide, el build falla con un mensaje que dice qué archivo, qué id y
qué hacer:

| Regla | Ejemplo de mensaje |
| --- | --- |
| Cada id de un MDX existe en `routes.ts`. | `content/es/cases/case-4.mdx: el id "case-4" no está en content/routes.ts. Agrégalo ahí con sus slugs.` |
| Cada id de `routes.ts` tiene su MDX en español. | `content/routes.ts: "case-3" no tiene content/es/cases/case-3.mdx.` |
| El nombre del archivo coincide con su `id`. | `content/es/cases/case-2.mdx declara id "case-1".` |
| Los slugs no se repiten dentro de un idioma. | `content/routes.ts: el slug "plantillas" está repetido en es.` |

Un MDX en inglés que falta o está vacío no es un error: activa el respaldo de la
sección 3. Corre en el build y en `npm run content:check`. En el build corre en el
cargador, antes de leer cualquier página, una vez por proceso y no una por página, y
lista todos los problemas a la vez.

**`description`.** La descripción para buscadores y Open Graph vive en el frontmatter.
Las de los tres casos en español están escritas. El esquema la acepta como opcional
(`description: z.string().min(1).optional()`); si falta, la metadata sale sin
`description`, y nunca se genera ni se rellena con el primer párrafo. `content:check`
avisa, sin fallar, cuando a un caso le falta. No avisa por el About, que no lleva por
decisión (sección 9, SEO), ni por el inicio mientras no exista la bienvenida: así el
aviso no queda encendido para siempre.

La `description` del inicio es copy, una por idioma, y vive en `content/<lang>/` como el
resto del copy (no en `content/site.ts`, que guarda datos iguales en los dos idiomas). El
archivo es `content/<lang>/home.ts`, que ya guarda el resumen de la bienvenida; su tipo
(`Home`, en `content/home.ts`) hace fallar el typecheck si a un idioma le falta un campo.

### Datos del sitio

`content/site.ts` es la única fuente de nombre, rol, contactos y del override de tema. El inicio y el footer los
leen de ahí.

```ts
// content/site.ts
export const site: Site = {
  name: "Augusto Caraballo",
  role: "Product Designer",
  email: "augustocaraballo116@gmail.com", // se copia con el botón "Email"; mailto: de respaldo
  linkedin: "https://www.linkedin.com/in/augustocaraballo",
  cv: {
    es: "/cv/Augusto-Caraballo-Product-Designer-CV-ES.pdf",
    en: "/cv/Augusto-Caraballo-Product-Designer-CV-EN.pdf",
  },
  theme: "system", // "system" | "light" | "dark"; ver sección 8
  showLanguageToggle: false, // solo en desarrollo; ver sección 3
};
```

`site` lleva un tipo explícito (`Site`) en vez de `as const`. *Por qué: con `as const`,
TypeScript fijaría `theme` al literal `"system"` y el layout no podría compararlo con
`"light"` o `"dark"`; lo mismo con `cv.en`, que puede ser un texto o `null`. El tipo
explícito admite esos valores y sigue fallando si un campo falta o está mal escrito.*

### Carga

```ts
// lib/content/load.ts — API pública
getCase(lang, id)      → { frontmatter, Content, sections, contentLang }
getCases(lang)         → [{ frontmatter, contentLang }] de los tres, ordenados por `order`
getAbout(lang)         → { frontmatter, Content, contentLang }
```

- `contentLang` dice de qué idioma salió de verdad el contenido. Si es distinto de
  `lang`, la página aplica las reglas de respaldo de la sección 3.
- `getCases` devuelve el `contentLang` de cada caso, no solo su frontmatter. *Por qué: el
  índice del inicio marca con `lang="es"` un título que cae al español.*
- `sections` es la lista de `##` del caso (texto e id, y el grupo `<Part>` al que
  pertenece, si pertenece a uno) que arma `rehypeSectionIndex`. Es la fuente del índice
  de secciones. El plugin les pone id a todos los encabezados: en
  minúsculas, sin acentos ni diacríticos y con guiones; si se repite, sigue con `-1`,
  `-2`, como en GitHub. Cada `##` conserva su id, también el primero (`#resumen`); el
  `h1`, que pinta la página, no lleva ninguno.
- El cargador no importa nada de Next. Lee archivos con `node:fs` y se puede probar con
  un script.
- Nunca se usa `#` en el MDX: el `<h1>` de la página sale de `title` en el frontmatter.

### Componentes semánticos para las tablas

Hoy la ficha de rol y el resumen son tablas de Markdown. Abajo está la propuesta de
firma. **La conversión de los MDX ocurre solo cuando Augusto apruebe el diseño de estos
componentes, y sin cambiar una palabra del copy.**

**Ficha de rol** (los tres casos; la tabla `Rol | Equipo | Qué hice yo`):

```mdx
<CaseFacts
  role="Product Designer"
  team="Dos diseñadores y el equipo de desarrollo"
  ownership="Diseño de la funcionalidad. Las variables en Figma no son mías"
/>
```

- Las tres propiedades son obligatorias y son copy literal del caso.
- Las etiquetas visibles ("Rol", "Equipo", "Qué hice yo") salen del
  diccionario de interfaz, copiadas tal cual.
- Semánticamente es una lista de definiciones (`<dl>`), no una tabla: son tres pares
  etiqueta–valor de una sola fila. La duración no va en la ficha (2026-11-06): la página
  la pone junto al contexto, desde el frontmatter, con su `<time>`.
- `ownership` incluye lo que no es suyo. Ese límite es parte del dato y nunca se recorta.

**Cómo lo pensé** (casos 1 y 3; el caso 2 no lo tiene y no se le agrega): el caso en
corto para el Product Lead, antes de la narración, como acordeón.

```mdx
<Reasoning>
  <ReasoningItem kind="challenge">La dirección de tecnología propuso construir un editor de temas…</ReasoningItem>
  <ReasoningItem kind="approach">…</ReasoningItem>
  <ReasoningItem kind="insight">…</ReasoningItem>
</Reasoning>
```

- `kind` ∈ `challenge | approach | insight`, que corresponden a El reto, Qué hice y Qué
  descubrimos. Las etiquetas visibles salen del diccionario.
- Las tres van, en ese orden y sin repetirse. Si falta o sobra alguna, el build falla.
- Sin negritas ni titular: cada ítem es texto corrido.
- Reemplaza el `<CaseSummary>` de cinco claves: "Mi rol" repetía la ficha y "Qué cambió"
  repetía Resultados. Se llama `Reasoning` y no `Summary` para no chocar con "Resumen".

**Hoy `<Reasoning>` es una marca.** Envuelve su `## Cómo lo pensé` y un `###` por ítem,
cada uno con sus párrafos. `remarkReasoning` (`lib/content/remark-reasoning.ts`) la
convierte al compilar en un acordeón de `<details>` nativos, cada uno independiente (pueden
quedar varios abiertos), el primero abierto, con el `###` como texto del `<summary>` (sin título adentro) y los párrafos debajo;
el `##` sigue siendo hijo directo del cuerpo y entra en el índice de secciones. Todo lleva
`data-section="reasoning"`. Sin JavaScript.
`content:check` exige su forma: el `##` primero, exactamente tres `###`, cada uno con al
menos un párrafo, y ninguna negrita. *Por qué: el bloque se reconoce por la marca, no por
su texto ni por la longitud de una fila.* Cuando se construya el componente, reemplaza a
esta marca.

**`<Part label="…">` agrupa las secciones del caso** en tres grupos, los grandes cortes de
su historia, cada uno envolviendo sus `##`. Cada caso escribe sus propios rótulos, para
leerse de corrido con el `##` que tienen debajo (por ejemplo, `<Part label="La plantilla">`
en el caso 1). El rótulo vive en el MDX porque es copy y cambia por
idioma. Resumen, Resultados, Cómo lo pensé y el cierre (`---` y la procedencia) van
fuera. `remarkPart` (`lib/content/remark-part.ts`) convierte cada uno en
`<section class="case-part" data-part aria-labelledby>` con el rótulo primero, como
`<p class="case-part-label">` con su id (`part-` más el slug del rótulo). El CSS le da a la
sección `display: contents`, así que para la retícula los `##` siguen siendo hijos
directos del cuerpo y no cambian de nivel. `rehypeSectionIndex` lee la sección para
agrupar el índice. `content:check` exige que cada `<Part>` tenga `label`, que empiece con
un `##` (el rótulo va justo encima de ese título) y que no haya uno dentro de otro.

---

## 5. Sistema de piezas visuales

### Principio

**El registro sabe qué es la pieza; el MDX sabe qué dice.**

| Dónde | Qué sabe |
| --- | --- |
| `visuals/registry.ts` | Tipo (`image`, `video`, `component`), fuente y proporción, y su versión para celular si la tiene. |
| MDX | `caption`, `alt` y la nota de producción (los hijos de `<Visual>`). |

Así, una misma pieza se describe en cada idioma sin duplicar su fuente, y cambiar un
archivo no toca el copy.

### Registro

```ts
// visuals/types.ts — sin imports de Next (solo ComponentType de React)
type Ratio = `${number}/${number}`;
type ImageAsset = { src: string; width: number; height: number; blurDataURL?: string };
type VideoFile = { mp4: string; webm?: string; poster: ImageAsset };
type VideoAsset = VideoFile & {
  posterTime?: number; // segundos donde se tomó el póster; solo portadas, 0 por defecto
  dark?: VideoFile;    // versión para el tema oscuro; solo portadas (hoy, c3)
};
type Localized<T> = T | { es: T; en?: T };
type RecreationProps = Record<string, never>; // se decide con ScaledRecreation
type Mobile<S> = { ratio: Ratio; source: Localized<S> }; // solo tipo, ver abajo

type VisualEntry =
  | { kind: "image"; ratio?: Ratio; source?: Localized<ImageAsset>; mobile?: Mobile<ImageAsset> }
  | { kind: "video"; ratio: Ratio; source?: Localized<VideoAsset>; mobile?: Mobile<VideoAsset> }
  | { kind: "component"; ratio: Ratio; designWidth: number;
      source?: () => Promise<{ default: ComponentType<RecreationProps> }>;
      mobile?: { ratio: Ratio; designWidth: number; source?: /* otra recreación */ } }
  | { kind: "gallery"; ratio?: never;                          // cada foto con la suya
      source?: { key: string; image: ImageAsset }[] }
  | { kind?: undefined; ratio?: Ratio; source?: undefined }; // pendiente, tipo por decidir

// Una portada es pendiente, o una pieza con source obligatorio + CoverFields. Un solo
// archivo 19:9 para el índice del inicio y para el cover de la página del caso.
type CoverEntry = Pendiente | (PiezaConSource & CoverFields & { ratio: Ratio });

// visuals/registry.ts
const covers = {
  "c1-portada": { ratio: "19/9", /* source, placeholder, still */ },
  // …
} as const satisfies Record<`${string}-portada`, CoverEntry>;

const pieces = {
  "c1-instanciar-y-cambiar-banco": {},
  // …
} as const satisfies Record<string, VisualEntry>;

export const registry = { ...covers, ...pieces };
export type VisualId = keyof typeof registry;
export type CoverId = keyof typeof covers;
export function getVisual(id: VisualId): VisualEntry | CoverEntry { return registry[id]; }
```

- **Sin `source` = pendiente.** Mientras no hay archivo, una entrada puede no tener
  tipo. Hoy casi todas las entradas están pendientes, como `{}`: cada tipo y cada
  proporción se fijan al producir la pieza o los decide `DESIGN.md`. Las dos capturas del
  About ya tienen archivo.
- **Una imagen con archivo toma la proporción del archivo.** En una entrada `image`,
  `ratio` es opcional: sin él, `<Visual>` reserva el ancho y el alto reales de la imagen
  (`ratioOf()`, en `visuals/ratio.ts`), así que nunca se recorta ni puede quedar con
  otra proporción. Las portadas con archivo sí declaran `ratio` (`CoverEntry` lo exige),
  porque la caja del índice y la del cover toman esa proporción (hoy, 19:9).
- **`satisfies` y no una anotación de tipo:** `satisfies` revisa cada entrada sin
  convertir las claves en `string`, así que `VisualId` es la unión de los ids exactos y
  `getVisual("c1-portda")` no compila.
- **Portadas en un objeto aparte** (`covers`), tipado con `CoverEntry`: el día que una
  portada tenga `source`, TypeScript exige `placeholder` y `still`. La clave tiene que
  terminar en `-portada`.
- **Los ids van en español**, con el prefijo de la página (`c1`, `c2`, `c3`, `about`) y
  una descripción de lo que muestra, en minúsculas, con guiones y sin acentos. Ver
  `DECISIONS.md`.
- `ImageAsset` es un tipo propio. Una imagen importada con `import` en Next cumple ese
  tipo, pero el registro nunca importa tipos de Next.
- `Localized` permite una versión por idioma para piezas que contienen texto. Si falta
  el inglés, se usa el español.
- **`gallery` es la galería del About** (`about-galeria-amigos`). Es una lista de
  imágenes, cada una con una `key`, en el orden en que se muestran. El alt de cada imagen
  vive en el MDX, por clave (`<Visual id="about-galeria-amigos" alts={{ "01": "…" }}>`),
  porque el alt es copy y cambia por idioma. El registro solo sabe qué imágenes son.
  - **Es una galería básica:** las mismas fotos en todos los idiomas (`ImageAsset`, no
    `Localized`), sin pie por foto y con un alt obligatorio por foto. No tiene proporción
    de conjunto: cada foto reserva la de su archivo. Ver `DECISIONS.md`.
  - **`alts` es un objeto literal**, con claves y alts entre comillas. `remarkVisuals` lo
    lee sin ejecutarlo (del árbol `estree` que MDX adjunta a la expresión) y hace fallar
    el build si falta, si no es literal, si falta o está vacío el alt de alguna `key`, si
    nombra una `key` que no está en el registro, o si la galería lleva un `alt` suelto.
    Un `alts` en una pieza que no es galería también falla. `content:check` usa la misma
    función. `<Visual>` repite la revisión al renderizar, como respaldo.
  - **Para sumar una foto** hacen falta tres cosas y nada más:
    1. el archivo en `visuals/assets/about/` (`about-galeria-08.jpg`), sin metadatos;
    2. su entrada en `visuals/registry.ts`: el `import` y una línea
       `{ key: "08", image: aboutGaleria08 }` en `source`, en el lugar donde se muestra;
    3. su alt en `alts`, con la misma `key`, en el MDX de cada idioma publicado
       (`content/es/about.mdx` y, cuando exista, `content/en/about.mdx`; mientras tanto,
       en `docs/publicar-en-ingles.md`).

    La proporción, el espacio reservado, el blur y el `sizes` salen solos del archivo y
    del layout.

### Portadas

La portada de cada caso es una entrada más del registro (`c1-portada`, etc.), pero no
va en el MDX: la pinta la página. Un solo archivo 19:9 por caso sirve para los dos
usos, y con fuente declara tres campos más.

- **Un archivo, dos usos.** La misma entrada (`ratio: "19/9"` y `source`) la pintan el
  índice del inicio y `CaseCover` (`components/case/case-cover.tsx`) en la página del
  caso, los dos completos, en la proporción del archivo. No hay un segundo archivo ni un
  segundo campo. *Por qué: un solo diseño de portada por caso.*
- **La pinta la página, arriba del título, en una caja.** `CaseCover` la busca con
  `caseCovers` y la pone como primera fila de la retícula del caso (`.case-layout`). Un
  `<Visual>` con el id de una portada en un MDX hace fallar `content:check` y el build.
- **La caja:** va del borde izquierdo del título del caso al borde derecho del índice de
  contenidos (`grid-column: read-start / rail-end`, desde 1024 px; el título y el índice
  pasan a la fila 2). La retícula del caso (`page-grid`) va centrada en el marco, sin
  columna `margin`: lo que ocupaban la columna y su separación es relleno, la mitad a
  cada lado, así que la caja, el título, el índice y "Otros casos" tienen el mismo aire a
  izquierda y derecha (unos 66 px más adentro que el logo y "CV" a 1440). Por debajo de 1024 px va entre los márgenes del sitio (el gutter
  del marco), como la tarjeta del índice del inicio. Respeta siempre la proporción del
  archivo (`aspect-ratio` en línea, sacado del `ratio` del registro): sin recorte y sin
  alto máximo, así que el archivo se ve entero y no hay área segura. Mismo tratamiento
  que la tarjeta del inicio y sin marco de esquinas: en c3 el fondo del archivo tiene
  que confundirse con el papel. Arriba, `--spacing-group` (24 px) desde la línea del
  header; abajo, `--spacing-module` (40 px) hasta el título.
- **Ancho medido:** de 1070 a 1075 px en todas las ventanas de escritorio, porque el
  marco tiene un ancho máximo; en 19:9, de 507 a 509 px de alto. En 390 × 844, 358 × 169.
- **Proporción 19:9** (2026-11-05). *Por qué: con la caja de alto fijo por proporción,
  16:9 (unos 603 px) dejaba el título bajo el pliegue en ventanas bajas.*
- **El título asoma al menos 64 px (`--spacing-section`).** Medido: 169 px a 1280 × 800,
  267 a 1440 × 900, 323 a 1470 × 956, 448 a 1920 × 1080, 808 a 2560 × 1440 y 67 a
  1440 × 700. Como la caja no cambia de alto con la ventana, la regla se cumple en
  ventanas de unos 697 px de alto o más (60 del header + 24 + 509 de la caja + 40 + 64);
  más bajas que eso, el título queda por debajo de 64 px.
- **Carga:** el póster primero (`loading="eager"`, `fetchPriority="high"`) y con el
  `sizes` del ancho real de la caja (`sizes.caseCover`, en
  `components/visual/sizes.ts`): a 1280 × 800 en 1x baja la versión de 1080 px, no
  la de la ventana.
- **Su `alt` vive en el frontmatter del caso (`coverAlt`)**, por idioma, porque es copy.
  Es opcional mientras la portada está pendiente y obligatorio cuando tiene `source`,
  como el `alt` de una pieza: si falta, fallan el build y `content:check`.
- **Pendiente:** el bloque de color, papel hundido (`--color-paper-sunk`), en la misma
  caja y sin marco ni marcas de esquina, como el cover con archivo.
- **La imagen Open Graph** sale de `og` o del `still` de la portada (sección 9, SEO).

#### Exportación de la portada

| | Valor |
| --- | --- |
| Tamaño | Export de Figma Motion a 2x: 3040 × 1440 px (19:9). Se baja a 2560 × 1212 al codificar (`encode-cover`, en el repo de recreaciones) |
| Video | MP4 H.264, 30 fps, sin audio, con `faststart`; 10 s o menos sugerido |
| Póster y `still` | El tamaño del video codificado (2560 × 1212), PNG si es plana, JPG si es fotográfica, en sRGB |
| Nombres | `cN-portada.mp4` en `public/media/case-N/`; `cN-portada-poster.png` en `visuals/assets/case-N/`. La versión oscura: `cN-portada-dark.mp4` y `cN-portada-dark-poster.png`. El `still`, si no es el póster: `cN-portada-still.png`, y el del tema oscuro, `cN-portada-dark-still.png` |
| Fondo de una portada por tema | Plano y exactamente el `--color-paper` del tema (`#F4F4F1` claro, `#1A1816` oscuro), sin degradado: cualquier diferencia se ve como un rectángulo |

- **Archivos finales (2026-11-08):** las tres portadas son el export a 2x de Figma
  Motion, codificado a 2560 × 1212 con `npm run encode-cover` (repo de recreaciones),
  que también saca los pósters (cuadro 0) y los `still`. El `ratio` del registro es el
  del archivo, `640/303` (unos 19:9). c1 y c2 tienen un solo video para los dos temas
  (c1 sobre el field, c2 sobre el ocre); solo c3 tiene uno por tema y abre y cierra en
  el papel de su tema. CRF y peso de cada uno, en `DECISIONS.md` (2026-11-08).
- **Por qué 2560 de ancho:** la caja mide unos 1075 px, que a 2× pide unos 2150 px:
  2560 la cubre con margen, el índice usa el mismo archivo y es el máximo de
  `videoBudget.maxCoverWidth`. El export a 2x de 19:9 mide 3040, así que se baja a
  2560 × 1212 al codificar (1212 es el alto par más cercano a 2560 × 9 / 19).
- **Peso estimado:** los videos de interfaz del caso 3 a 1600 px pesan entre 17 y 23 KB
  por segundo. A 2560 × 1212 (2,3 veces los píxeles) serían unos 40 a 80 KB/s: 0,4 a
  0,8 MB para 10 s, dentro de los 150 KB/s y los 6 MB. Una portada con degradados,
  fotos o mucho movimiento puede pasar de 150 KB/s; el build lo avisa.
- **Presupuesto:** las portadas tienen una excepción solo de ancho, hasta 2560 px
  (`videoBudget.maxCoverWidth`, en `visuals/video-budget.ts`; la aplican
  `content:check` y el build). El peso por segundo (150 KB/s) y el total (6 MB) son los
  mismos que para cualquier video.

Con fuente, la portada declara tres campos además de su tipo y su fuente:

```ts
type CoverFields = {
  placeholder: `#${string}` | "paper"; // el bloque que se ve mientras carga
  still: Localized<ImageAsset>;   // fotograma fijo en PNG o JPG (el claro, si hay dos)
  stillDark?: Localized<ImageAsset>; // el del tema oscuro, en una portada por tema
  og?: Localized<ImageAsset>;     // adaptación para Open Graph (sección 9, SEO)
};
// Una portada pendiente no tiene fuente ni estos campos; con fuente, placeholder y
// still son obligatorios.
```

- **`placeholder`** es el color dominante del póster, en hex, o `"paper"`: el token de
  papel del tema (`--color-paper`), para una portada que abre y cierra en papel y tiene
  que verse transparente en los dos temas (hoy, c1 y c3; c2 abre en ocre y usa
  `#b0632c`).
- **`posterTime`** (en `VideoAsset`) es el segundo del video donde se tomó el póster, 0
  por defecto. La portada arranca ahí, para que el paso del póster al video no salte, y
  después sigue el bucle completo desde el principio. Vive en el registro junto al
  póster, así que sirve igual cuando se reemplazan los archivos. Hoy es 0 en las tres:
  c1 y c3 empiezan en el papel vacío y c2 en el fondo ocre vacío, porque su relato empieza
  con el chat (antes arrancaba en la pieza completa, a los 6,05 s).
- **El póster es un cuadro entero, no un instante:** a 30 fps cada cuadro dura 33 ms, y
  al ir a `posterTime` el navegador muestra el cuadro que contiene ese instante (6,05 s
  es el cuadro 181, de 6,033 a 6,067 s). El póster y el `still` se sacan por número de
  cuadro, no por tiempo, y conviene que caigan en medio de un tramo quieto: en c2, el
  cuadro de 6,15 s ya es el primero de la salida.
- **Puede ser cualquier tipo de pieza:** imagen, SVG, video o componente animado. Sin GIF:
  para ese efecto, video.
- **`still`** es obligatorio para toda portada con fuente: la imagen que se ve cuando la
  portada no se mueve (movimiento reducido o sin JavaScript) y la base de la imagen
  Open Graph. En un video puede ser el mismo archivo que el póster; si el cuadro donde
  arranca no cuenta la pieza, es otro archivo, `cN-portada-still.png`. Hoy es otro
  archivo en las tres, porque las tres arrancan en un fondo vacío: c1 a los 1,2 s
  (cuadro 36, en Default, antes del primer repintado), c2 a los 6,03 s (cuadro 181, la
  pieza de Figma completa) y c3 a los 4,0 s (cuadro 120, la tabla completa). Una portada
  por tema tiene también `stillDark` (`cN-portada-dark-still.png`), el mismo cuadro del
  video oscuro; la imagen Open Graph usa el claro. En un SVG o un componente animado, la
  imagen de respaldo.
- **Cómo se elige, sin JavaScript:** cuando el `still` es otro archivo, el `<picture>`
  del póster suma una primera `<source media="(prefers-reduced-motion: reduce),
  (scripting: none)">` con el `still`. El navegador la elige antes de pintar y baja solo
  la imagen que muestra: con movimiento, el póster; sin movimiento o sin JavaScript, el
  `still`. Cuando son el mismo archivo no se agrega. Con `stillDark` va otra antes,
  `<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark),
  (scripting: none) and (prefers-color-scheme: dark)">`: primero, porque la del `still`
  claro también se cumple en el tema oscuro y el navegador toma la primera que se
  cumple.
- **`og`** es opcional y por idioma, como el resto de las fuentes. Si existe,
  `generateMetadata` lo usa; si no, usa la portada (su `still`, si la portada se mueve).
- **Formato de archivo:** una portada fija o un `still` se guardan en PNG o JPG;
  `next/image` los convierte a AVIF o WebP para la web. Nunca se exportan directamente en
  AVIF ni WebP.
- **Movimiento.** Las reglas valen para toda portada animada, en el índice y en el caso:
  video, SVG animado, CSS animado o shader.
  - Se carga cuando la tarjeta se acerca a la pantalla (en video, `preload="none"` +
    IntersectionObserver) y se detiene al salir. Una sola portada se mueve a la vez.
  - Mientras carga se ve el bloque de `placeholder`, con un fundido al aparecer.
  - Con `prefers-reduced-motion`, sin JavaScript o sin WebGL se muestra `still`, sin
    reproducción.
  - **Bucle infinito y sin botón de pausa**, en el índice y en el cover (decisión del
    2026-11-05). Es un incumplimiento consciente de WCAG 2.2.2 y un riesgo aceptado (ver
    sección 11), con dos mitigaciones: bucles cortos, de 5 a 7 s, y con
    `prefers-reduced-motion` el `still` quieto, sin cargar el video.
- **Lo que cambia en el cover del caso:**
  - **No espera a acercarse:** está arriba de todo, así que el póster carga primero
    (`loading="eager"`, `fetchPriority="high"`) y el video empieza a cargar en cuanto la
    página se hidrata, no con IntersectionObserver. Se pausa al salir de la pantalla,
    como el resto.
  - Sin botón de pausa, como en el índice.
  - Con movimiento reducido, el póster, sin reproducción, como en el índice.

#### Cómo se pinta: `<CoverVideo>`

`components/visual/cover-video.tsx` (cliente), con `CoverMedia`
(`cover-media.tsx`, servidor) que traduce la entrada del registro. Lo usan `<Visual>`
para la tarjeta del índice y `CaseCover` para el cover. Son tres capas en la misma caja:

1. **El placeholder:** el fondo de la caja, en el color del registro.
2. **El póster:** un `<picture>` con las URLs optimizadas (`imageSet()` del adaptador de
   imagen). Aparece con un fundido cuando carga; sin JavaScript se ve de inmediato
   (`@media (scripting: enabled)`).
3. **El video:** `muted`, `loop`, `playsInline`, `preload="none"`, `aria-hidden` (el
   nombre lo lleva el póster, con `coverAlt`). Sin `src` hasta acercarse. Al cargar se
   para en `posterTime` y aparece con un fundido sobre el póster cuando reproduce su
   primer cuadro: como el póster es ese mismo cuadro, el cambio no se ve.

- **Una sola se mueve a la vez:** de las portadas que se ven al menos a la mitad, la que
  más se ve. Lo decide un registro compartido por todas las instancias, en el mismo
  módulo.
- **El fundido** va en un envoltorio de cada capa, no en el `<img>` ni en el `<video>`.

#### Video por tema

Una portada puede tener una versión para el tema oscuro (`dark` en `VideoAsset`, con su
propio MP4 y su póster, misma duración y mismo `posterTime`) y su `still` (`stillDark`
en la entrada). Hoy la usan c1 y c3, que abren y cierran en el papel de su tema; c2 es
un solo archivo para los dos temas, sobre su ocre. El sitio sigue al sistema y no tiene
botón de tema.

- **El póster es un `<picture>` con `<source media="(prefers-color-scheme: dark)">`.**
  *Por qué no el atributo `poster` del `<video>`: no cambia con `<source media>`, y un
  `<source media>` dentro de un `<video>` solo se evalúa al cargar.* El `<picture>` lo
  resuelve el navegador antes de pintar y vuelve a evaluarlo si cambia el tema, sin
  JavaScript: no hay parpadeo en ninguno de los dos temas y solo se descarga el póster
  del tema.
- **Un solo `<video>`, y su `src` lo elige el JavaScript** con `matchMedia` justo antes
  de cargarlo. Nunca se descarga el MP4 del otro tema. Si el tema cambia, carga el otro
  archivo de la misma forma (en `posterTime`, con fundido sobre el póster nuevo).
  *Por qué no dos `<video>` ocultos con CSS: funcionaría, pero dos elementos que se
  cargan y se pausan por separado son el doble de estado para el mismo resultado.*
- **El `placeholder` es `"paper"`**, el token del tema, no un hex.
- **Límite:** el override de tema de `content/site.ts` (solo en desarrollo) no mueve el
  `<picture>` ni el `matchMedia`, que siguen al sistema. Para revisar los dos temas se
  emula `prefers-color-scheme` (Playwright o las herramientas del navegador).
- Una pieza del cuerpo con `dark` o `posterTime` hace fallar el build: `VisualVideo` no
  los usa.

### Versión para celular

Cada pieza puede tener, opcionalmente, una versión para celular con su propia fuente y
su propia proporción. *Por qué: hay piezas, como flujos y diagramas, que necesitan otra
composición para leerse en un celular, no solo achicarse.* Si una pieza no la tiene, se
usa la de escritorio, escalada.

- **Imágenes y videos:** una fuente distinta según el ancho de pantalla, con `<picture>`
  y `<source media>`.
- **Recreaciones (`ScaledRecreation`):** pueden declarar un componente o un
  `designWidth` para celular. *Por qué: escalar una recreación de 1440 px al ancho de un
  celular deja el texto ilegible.*
- **El `alt` y el `caption` son los mismos:** cambia la composición, no lo que dice la
  pieza. Por eso la versión para celular vive solo en el registro, nunca en el MDX.
- **El punto de corte** entre celular y escritorio lo decide `DESIGN.md`.

El campo `mobile` ya está en los tipos del registro. El render (`<picture>`,
`<source media>`, la recreación para celular) todavía no está implementado: hoy se
escala la versión de escritorio. Se implementa con el `<Visual>` definitivo y el punto
de corte de `DESIGN.md` (pendiente en la sección 11).

### Ids tipados: cómo falla un id mal escrito

- **En código TypeScript**, `getVisual("c1-portda")` no compila, porque `VisualId` es la
  unión literal de las claves del registro.
- **En MDX**, TypeScript no lee los archivos `.mdx`, así que "fallar al compilar"
  significa fallar el build. El plugin `remarkVisuals` recorre cada `<Visual>` al compilar
  el MDX y:
  1. exige que `id` sea un texto literal y exista en el registro;
  2. exige `alt` como texto literal si la entrada ya tiene `source` (salvo `decorative`,
     y salvo `gallery`, que exige `alts={{ … }}` con un alt literal por cada `key` con
     imagen, ninguna `key` de más y ningún `alt` suelto); sin `source` no lo exige;
  3. nunca exige `caption`, porque algunas piezas no llevan pie por decisión editorial;
  4. falla si una imagen de Markdown (o un `<img>`) aparece fuera de las notas de un
     `<Visual>`: toda imagen del sitio pasa por el registro;
  5. falla si una nota tiene un encabezado: en desarrollo entraría al índice de
     secciones y en producción no, porque ahí las notas se borran.

  Cada error dice archivo, línea, id y qué hacer, y el build los lista todos juntos.
  Vive en `lib/content/remark-visuals.ts`: `checkVisuals(tree, file)` es una función
  pura que devuelve los problemas, y `remarkVisuals` es la capa delgada que la llama,
  lanza el error y, en producción, vacía los hijos de cada `<Visual>`. Va última entre
  los plugins de remark (después de `remark-frontmatter` y `remark-gfm`) y antes de
  todo rehype, así que `rehypeSectionIndex` nunca ve las notas que borra. `<Visual>`
  conserva sus propias comprobaciones de id y `alt` como respaldo para usos desde TSX.

  El mismo chequeo corre sin build completo con `npm run content:check`, en local y en
  CI: parsea cada MDX con `createProcessor` de `@mdx-js/mdx`, sin compilarlo, y llama a
  `checkVisuals`. Ese script también avisa, sin fallar, si hay entradas del registro
  que ningún MDX usa.

### `content:check`

`scripts/content-check.ts`, con `tsx`. Reúsa las reglas del build, sin copiarlas:

| Revisa | Con | Si falla |
| --- | --- | --- |
| Rutas y contenido coinciden | `validateContent()` | Error |
| `<Visual>` e imágenes de todos los MDX | `checkVisuals()` | Error |
| Overrides de revisión en su valor normal (`theme: "system"`, `showLanguageToggle: false`) | `committedOverrides()` de `lib/review-overrides.ts` | Error |
| Una portada en un MDX (la pinta la página) | `checkVisuals()` | Error |
| Frontmatter de los casos contra su esquema (`coverAlt` si la portada tiene `source`) | `caseFrontmatter` | Error |
| Entradas del registro que ningún MDX usa (salvo las portadas) | los ids que devuelve `checkVisuals()` | Aviso |
| Casos sin `description` (no el About) | `readFrontmatter()` | Aviso |
| Textos pendientes en `content/<lang>/ui.ts` y `home.ts` | `isPending()` | Aviso |
| Los tokens que copia `components/visual/sizes.ts` coinciden con `app/globals.css` | `layoutTokens` | Error |

- Imprime primero los errores, después los avisos y al final un resumen. Cada línea
  dice archivo, línea si aplica, y qué hacer. Sale con código 1 solo si hay errores.
- **Imágenes importadas en el registro.** Next sabe importar un `.png`; Node y `tsx`,
  no. `scripts/asset-hooks.mjs` (con `module.registerHooks` de Node) hace que un
  `.png`, `.jpg`, `.jpeg` o `.svg` importado devuelva `{ src, width: 0, height: 0 }`
  solo dentro del script, que nunca lee las medidas. El build no lo usa.
- Requiere `"type": "module"` en `package.json`: ver `DECISIONS.md`.

### Componentes

**`<Visual id caption? alt? decorative?>notas</Visual>`.** Es el único que usa el MDX
(`components/visual/visual.tsx`). Es un componente de servidor: busca la entrada y
decide qué pintar. Recibe el `id` como texto, porque el MDX no está tipado, y lanza un
error si no está en el registro, o si una pieza con `source` no tiene `alt` y no es
decorativa (respaldo de `remarkVisuals`).

| Estado de la entrada | Qué pinta |
| --- | --- |
| Sin `source` | `<VisualFrame pending>`. En desarrollo muestra el rótulo ("Pieza pendiente", la proporción si ya la tiene, el id), las notas y el caption aparte. En producción, un bloque neutro (`aria-hidden`) con el caption. Sin caption (por ejemplo, las portadas), muestra el marco vacío: lo decide el interruptor `pendingWithoutCaption` (`"block"` desde la fase 5; `"hide"` no lo renderiza), en `components/visual/visual.tsx`. Ver sección 11. |
| `gallery` | `<VisualGallery>` (`components/visual/visual-gallery.tsx`): un `<figure>` sin pie con una lista (`<ul role="list">`) de fotos. Cada `<li>` reserva la proporción de su archivo y lleva la imagen con su alt, `loading="lazy"`, el blur del import y `sizes.aboutGallery`. Sin enlace, hover ni lightbox. Dos columnas en todos los anchos (`.gallery` en `globals.css`). |
| `image` | `<VisualFrame>` + imagen optimizada (adaptador `lib/platform/image.tsx`) con `alt`, en la proporción del registro o, sin ella, la del archivo. Con `media` (lo pone la página, nunca el MDX), el adaptador pinta un `<picture>` con un solo `<source media>` y un `<img>` con un GIF de 1 px en línea: la imagen solo se descarga donde la consulta se cumple (hoy, el retrato del About desde 1024 px). La portada de un caso carga primero (`loading="eager"`, `fetchPriority="high"`; en Next 16, `priority` está deprecado). |
| `video` | `<VisualFrame>` + `<VisualVideo>` (adelantado de la fase 9, el 2026-10-18), con el `alt` como `aria-label`. El póster sale optimizado por el adaptador (`imageUrl` en `lib/platform/image.tsx`). La duración se lee del MP4 al compilar, para decidir el botón de pausa. Una portada en video (la tarjeta del índice) va con `<CoverVideo>`, con sus propias reglas (sección 5, Portadas). |
| `component` | `<VisualFrame>` + `<ScaledRecreation>` con la recreación cargada bajo demanda (fase 9). Hasta entonces, una entrada `component` con `source` hace fallar el build con un mensaje claro. |

**`<VisualFrame ratio mobileRatio? caption? pending?>`.** Contenedor con proporción fija
(con `mobileRatio`, otra por debajo de 768 px),
`<figure>` + `<figcaption>`. La proporción reserva el espacio antes de que llegue el
contenido, así nada salta al cargar (CLS 0). Un bloque pendiente es decorativo
(`aria-hidden`); el caption sigue siendo legible. Una pieza pendiente sin proporción
reserva 16:9 como mínimo.

**`decorative`.** La portada dentro de una tarjeta del inicio va con
`<Visual id={caseCovers[id]} decorative />`: el enlace ya se llama como el caso, así que
la imagen lleva `alt=""`, el marco `aria-hidden` y no hay caption. En la página del caso,
la misma portada la pinta `CaseCover` con su `coverAlt`. `caseCovers` (`Record<CaseId, CoverId>`, en el
registro) une cada caso con su portada: un caso sin portada no compila.

**`<ScaledRecreation designWidth label>`.** Renderiza un componente de React a un ancho
de diseño fijo (por ejemplo, 1440 px) y lo escala al ancho del contenedor con
`transform: scale()`, para que se vea como una captura.

- **Accesibilidad.** El envoltorio exterior lleva `role="img"` y `aria-label={alt}`.
  El contenido escalado lleva `inert`. *Por qué en capas distintas: `inert` también
  saca su contenido del árbol de accesibilidad. Si estuviera en el mismo nodo que el
  `aria-label`, el lector de pantalla no anunciaría nada.*
- **Escala.** Un `ResizeObserver` actualiza una variable CSS `--scale`. Es lo único de
  la pieza que necesita JavaScript. Hasta que mide, el marco ya tiene su proporción.
- **Las recreaciones son componentes de servidor por defecto**: HTML estático, cero
  JavaScript. Solo una recreación animada se marca como cliente.

**`<VisualVideo>`.** Video de cliente con las reglas de la sección 9 (presupuesto de
video), en `components/visual/visual-video.tsx`. Es lo único de la pieza que necesita
JavaScript: el IntersectionObserver, la preferencia de movimiento y el botón. Es solo
para los videos del cuerpo: no usa `posterTime` ni `dark`, y una pieza del cuerpo con
alguno de los dos hace fallar el build.

**`<CoverVideo>`.** El video de las portadas, en el índice y en el cover del caso
(sección 5, Portadas: "Cómo se pinta"). Sin botones, con `posterTime` y un archivo por
tema.

### Notas de producción

Los hijos de `<Visual>` son notas para producir la pieza, nunca copy.

- **En desarrollo** se muestran dentro del marco pendiente, distinguibles del contenido.
  Las imágenes dentro de las notas (los storyboards SVG, que no están en el repo a
  propósito) se pintan como su nombre de archivo, no como `<img>` rotas
  (`mdxComponents.img` → `NoteImage`). Toda imagen real pasa por `<Visual>`, así que una
  imagen de Markdown solo existe dentro de una nota; `remarkVisuals` hará fallar el build
  si aparece una fuera.
- **Las notas no llevan encabezados** (`##`, `###`…): para destacar algo, negrita.
  `remarkVisuals` hace fallar el build si aparece uno.
- **En producción**, `remarkVisuals` las elimina del árbol al compilar. No es que se
  oculten: no llegan al HTML. *Por qué en compilación y no con CSS: una nota oculta sigue
  en el código fuente y la puede leer un buscador o un lector de pantalla.* Además, en
  producción `<Visual>` nunca pinta sus hijos, así que las notas no llegan ni al HTML ni
  al payload RSC aunque `remarkVisuals` fallara.
- Los previews de Vercel son builds de producción, así que tampoco muestran notas.

### Dónde viven los archivos

```
visuals/
  registry.ts
  types.ts
  assets/<case-id>/          imágenes y pósters (se importan: Next calcula tamaño y blur)
  assets/<case-id>/en/       versión en inglés de las piezas con texto, si la tienen
  recreations/<case-id>/     componentes React de las recreaciones
public/
  media/<case-id>/           videos (no se pueden importar; se sirven por URL)
  media/<case-id>/en/        versión en inglés de los videos con texto, si la tienen
  cv/                        PDF del CV, uno por idioma, sin teléfono
```

### Nombres de archivo

El archivo se llama como el id de la pieza en el registro.

| Qué | Dónde y cómo se llama |
| --- | --- |
| Imagen | `visuals/assets/case-N/<id>.png`, por ejemplo `c1-plug-and-play.png`. |
| Video | `public/media/case-N/<id>.mp4`, por ejemplo `public/media/case-1/c1-plug-and-play.mp4`. |
| Póster del video | `visuals/assets/case-N/<id>-poster.png`. |
| Versión para celular | Sufijo `-mobile`, siempre antes de `-poster`: `<id>-mobile.png`, `<id>-mobile.mp4` y `<id>-mobile-poster.png`, en las mismas carpetas que la de escritorio. |
| Versión en inglés | Subcarpeta `en/` dentro de la carpeta del caso, con el mismo nombre que la española: `visuals/assets/case-N/en/<id>.png`, `public/media/case-N/en/<id>.mp4` y `visuals/assets/case-N/en/<id>-poster.png` (y `-mobile`, si la tiene). |

- **PNG y no JPG** en diagramas y piezas de colores planos, pósters incluidos. *Por
  qué: el JPG ensucia los bordes y los planos de color con artefactos de compresión.*
- **La versión para celular** se declara en el campo `mobile` de la pieza en el
  registro, con su propia proporción (ver "Versión para celular").
- **La versión en inglés** se declara en el registro con `source: { es, en }` (y lo
  mismo en `mobile.source`). La elige el idioma de la página (`getLocale()`, el segmento
  `[lang]` de la ruta), no `contentLang`: en `/en` la pieza sale en inglés aunque el
  cuerpo sea español de respaldo. Sin `en`, se usa la española. Los dos idiomas comparten
  la proporción de la entrada, así que se exportan al mismo tamaño. *Por qué una carpeta
  y no un sufijo: el archivo sigue llamándose como el id, y un sufijo `-en` se confunde
  con ids que ya llevan "-en-" (`c1-flujo-en-fleet-ui`).*

### `sizes`: cuánto ocupa cada pieza

`sizes` le dice al navegador qué ancho va a tener la imagen en cada punto de corte, para
que descargue un archivo de ese tamaño y no uno tan ancho como la pantalla. Es un
atributo de HTML y se lee antes que el CSS, así que no puede usar `var(--…)`.

- `components/visual/sizes.ts` copia los tokens de los que depende el ancho
  (`layoutTokens`: puntos de corte, marco, margen del caso, riel, gutter y columna)
  tal como los escribe `app/globals.css`, calcula con ellos el ancho de la pieza en cada
  tramo y lo escribe como `calc(…vw + …rem)`.
- `content:check` compara cada token con `globals.css` y falla si alguno no coincide:
  copia el valor nuevo en `layoutTokens` y listo.
- La página decide el `sizes` de sus piezas, no el MDX: el About le pasa a `<Visual>`
  `sizes.aboutPair` (ancho completo en celular, la mitad desde 640 px). La galería usa
  el suyo, `sizes.aboutGallery` (una de dos columnas, en todos los anchos), porque solo
  existe en el About.

### Carga diferida

- **Imágenes:** `loading="lazy"` por defecto. La portada de cada caso es la única
  prioritaria (`priority`), porque está arriba.
- **Videos:** `preload="none"`. Se cargan y se reproducen cuando entran en pantalla
  (IntersectionObserver) y se pausan al salir. Cuenta como en pantalla cuando se ve al
  menos la mitad del video, o la mitad de la ventana si el video es más alto que ella.
  Las portadas del índice empiezan a cargar una pantalla antes (`rootMargin: 100%`), y
  el cover del caso, al cargar la página (sección 5, Portadas).
- **Recreaciones:** `source` es un `import()` dinámico, así que solo se carga el código
  de las que la página usa. Como son HTML de servidor, el marco usa
  `content-visibility: auto` para que el navegador no las pinte hasta acercarse a ellas.

### Por qué no un Context de React

- **Los componentes de servidor no pueden leer Context.** `<Visual>` tendría que ser de
  cliente, y con él todo el registro viajaría al navegador como JavaScript.
- **El registro es un dato estático, no estado.** No cambia durante la visita ni depende
  del usuario. Importarlo directamente es más simple y deja visible de dónde viene.
- **Un import se tipa y se verifica en compilación**; un Context se resuelve en ejecución
  y oculta la dependencia.
- **Es portable**: un módulo que exporta un objeto funciona igual en Astro.

---

## 6. Portabilidad

### Capas

```
content/        copy, datos del sitio y rutas     → no conoce React ni Next
lib/content/    cargador, esquemas, plugins MDX    → no conoce Next
visuals/        registro y recreaciones           → solo React
components/     UI y componentes MDX              → solo React + lib/platform
lib/platform/   adaptadores de Next               → el único lugar con imports de next/*
app/            rutas, metadata, layouts          → Next, delgado: carga datos y compone
```

### Adaptadores (`lib/platform/`)

| Adaptador | Envuelve | Lo que exporta |
| --- | --- | --- |
| `image.tsx` | `next/image` | `<Image>` con la firma mínima que usamos (`asset`, `alt`, `sizes`, `priority`). |
| `link.tsx` | `next/link` | `<Link>`. |
| `fonts.ts` | `next/font` | Las variables CSS de las fuentes que defina `DESIGN.md`: Hanken Grotesk (con su cursiva real en 400, sin precarga), M PLUS 1 Code y el recorte de M PLUS 1 para la ツ. |
| `locale.ts` | `next/root-params` | `getLocale()` para servidor. |
| `navigation.ts` | `next/navigation` | `usePathname()` y `notFound()`. |
| `analytics.tsx` | `next/script` | `<Analytics>` (carga el script de Umami), `track()` y `trackAttrs()`. |

Una regla de ESLint (`no-restricted-imports`) prohíbe importar `next`, `next/*` y
`@next/*` fuera de `app/` y `lib/platform/`. *Por qué: la frontera se rompe sin que nadie
lo note; así la detecta el lint.* `@next/*` entra porque esos paquetes (por ejemplo
`@next/third-parties`) atan el sitio a Next igual que `next/*`.

`next.config.ts` queda fuera de la regla: es la configuración del propio Next y tiene que
importar de `next`. Si aparece otro archivo de Next en la raíz (por ejemplo `proxy.ts`
para las redirecciones de la fase 1), necesita la misma excepción en `ignores` de
`eslint.config.mjs`.

### Qué cambiaría si migro a Astro

| Hoy (Next) | En Astro | Esfuerzo |
| --- | --- | --- |
| `app/[lang]/...` + `generateStaticParams` | `src/pages/[lang]/...astro` + `getStaticPaths` | Reescribir las páginas; son delgadas. |
| `lib/platform/image.tsx` | `<Image>` de `astro:assets` en páginas `.astro`; dentro de islas React, `<img>` con `srcset` generado en build | Medio: es el adaptador con más diferencias. |
| `lib/platform/fonts.ts` | API de fuentes de Astro o `@fontsource` | Bajo. |
| `lib/platform/locale.ts` | `Astro.params.lang` pasado como prop | Bajo. |
| `lib/platform/hash-history.tsx` | Se borra: corrige el historial del router de Next, y en Astro las anclas son navegación normal del navegador | Ninguno. |
| `redirects()` en `next.config.ts` | `redirects` en `astro.config.mjs` | Bajo. |
| Metadata con `generateMetadata` | `<head>` en el layout de Astro | Bajo. |
| Cargador MDX propio | Se queda igual, o se pasa a Content Collections reusando los esquemas `zod` (Astro también usa `zod`) | Bajo. |
| Componentes de servidor | Componentes React renderizados en build sin hidratar | Ninguno. |
| Componentes de cliente | Islas con `client:visible` (toggle, índice de secciones, video, `ScaledRecreation`) | Bajo. |
| `content/`, `visuals/`, `components/` | Sin cambios | Ninguno. |

---

## 7. Navegación

**Header persistente** (en todas las páginas):
- Logo y nombre, un solo enlace al inicio del idioma activo. El logo es un SVG en línea,
  `components/layout/logo.tsx`: un trazado en `currentColor` con las letras caladas, así
  que toma la tinta y sigue al tema como el nombre. Es decorativo (`aria-hidden`); el
  nombre da el nombre accesible. Por debajo de 640 px solo se ve el logo y el nombre
  queda para lectores de pantalla (`max-sm:sr-only`). Cambiar el logo es reemplazar el
  trazado de ese archivo (cuadrícula de 32 × 32). Solo vive en el header: ni footer, ni
  favicon, ni Open Graph.
- Una `<nav>` con `aria-label` ("Principal" / "Main") y tres enlaces:
  - **Casos de estudio / Work** lleva al inicio (`/es`, `/en`), donde está el índice de
    casos. La `<section>` del índice conserva el ancla (`#casos-de-estudio`,
    `#work`, en `content/routes.ts`) para enlazarlo desde fuera.
  - **Sobre mí / About** lleva al About.
  - **CV / Resume** abre el PDF del idioma activo (o el español, si no existe) en una
    pestaña nueva, en el visor del navegador, que ya tiene su botón de descargar: sin el
    atributo `download`, con `target="_blank"` y `rel="noopener noreferrer"` (el componente
    `ExternalLink`, el de los enlaces externos), y `hreflang="es"` cuando
    cae al español. Lleva, solo para lectores de pantalla, "(se abre en una pestaña nueva)" /
    "(opens in a new tab)": la misma clave `newTabNotice` de `ui.ts` que los enlaces
    externos. El PDF se sirve para verse, no para descargarse: desde `public/` alcanza,
    porque Vercel lo entrega como `application/pdf` sin `Content-Disposition: attachment`,
    y el navegador lo muestra; no hace falta un header en Vercel. Lo único que forzaba la
    descarga era `download`. `/[lang]/cv` existe como URL para compartir y también abre el
    visor. Rutas, código y eventos usan `cv` en los dos idiomas.
  - **Un CV por idioma**, con nombre claro: `Augusto-Caraballo-Product-Designer-CV-ES.pdf` y
    `Augusto-Caraballo-Product-Designer-CV-EN.pdf`, en `public/cv/`. Es el nombre que ve
    quien lo guarda desde el visor, y el mismo del CV con el que Augusto postula. Sus
    fuentes son `docs/cv.html` y `docs/cv-en.html`, con `docs/cv.css` en común.
- Toggle de idioma (sección 3).
- **Página actual.** En el inicio, Casos de estudio lleva `aria-current="page"`; en un
  caso, `aria-current="true"`, porque se está dentro de la sección pero no en su página.
  En el About, Sobre mí lleva `aria-current="page"`. El nombre nunca se marca: es la
  identidad del sitio, no una opción del menú.

**En cada caso:**
- **Índice de secciones**, generado de los `##` del MDX. Es un `<nav>` con su propio
  `aria-label` y sin rótulo visible, y cada entrada es un enlace a `#id`. Solo se
  muestra desde 1024 px, como riel fijo a la derecha; por debajo no hay índice. El estado activo lo calcula un
  componente de cliente con IntersectionObserver y lo expresa con `aria-current="true"`.
  Sin JavaScript sigue funcionando como lista de enlaces.
  - **Grupos.** Las secciones de un `<Part>` van en una sublista dentro de un elemento de
    la lista, debajo del rótulo del grupo: texto, no enlace, y nombre de la sublista
    (`aria-labelledby`, con un id propio, `index-part-…`, porque el rótulo del cuerpo ya
    usa `part-…`). Las secciones sueltas (Resumen, Resultados, Cómo lo pensé) siguen como
    enlaces de la lista principal.
  - **Cuál está activa.** Hay una línea de lectura al 25 % de la altura de la pantalla,
    desde arriba. La activa es la última sección cuyo `##` ya cruzó esa línea: con dos
    en pantalla, la de arriba, hasta que el `##` de la segunda llegue a la línea.
  - **Cada enlace lleva a su `##`, también el primero ("Resumen").** *Por qué:
    consistencia, Resumen lleva a Resumen como Resultados lleva a Resultados.* Desde
    1024 px el riel empieza alineado arriba con el `h1`.
  - **Antes de que algún `##` cruce la línea** (portada, título, ficha), la marcada es
    la primera: "Resumen" está marcado desde que carga la página.
  - **Al final de la página**, la última, aunque su `##` no haya llegado a la línea. Lo
    detecta un `<div data-section-end>` vacío al final del artículo.
  - Al cargar con `#id` o recargar a mitad de página, se calcula según dónde quedó.
  - No actualiza el `#` de la URL al hacer scroll (llenaría el historial) ni anuncia el
    cambio con `aria-live` (sería ruido). La línea queda debajo del header, que es
    pegajoso desde 1024 px: es una constante de `section-index.tsx`.
- **Al final, los otros dos casos**, según `order`: título y contexto ("Datamart"), enlazados.
  - Van fuera del `<article>`, después de él (y del aviso de procedencia): no son parte
    del caso, son navegación del sitio.
  - Un `<nav aria-labelledby>` que apunta a su `<h2>`, con una `<ul>`. Ese `h2` lo pone
    la página, no el MDX, así que no entra en el índice de secciones.
  - Cada enlace es el bloque completo (título y contexto). Su nombre accesible es
    el título (`aria-labelledby`) y "Datamart" es su descripción
    (`aria-describedby`).
    Dentro no hay otro elemento interactivo. Si el caso cae al español, el enlace lleva
    `lang="es"`.
  - Los ids empiezan con `other-case`, para no chocar con los que `rehypeSectionIndex`
    genera para los encabezados del MDX.
  - Se filtran y ordenan en un componente de servidor (`components/case/other-cases.tsx`)
    con `getCases(lang)`: el navegador recibe los enlaces ya hechos.

**Footer:** desde `content/site.ts`.
- El correo: un botón "Email" que copia la dirección (`components/layout/copy-email.tsx`,
  el mismo de la bienvenida); sin JavaScript o si el portapapeles falla, `mailto:`.
- LinkedIn y el código del sitio (el repositorio del portafolio, no el perfil de
  GitHub). Los dos abren en pestaña nueva (`target="_blank"` y
  `rel="noopener noreferrer"`) y llevan un aviso oculto para lectores de pantalla ("se
  abre en una pestaña nueva"). El enlace al repositorio requiere que el repo sea
  público: ver "Antes de hacer público el repo" en la sección 11.

---

## 8. Temas claro y oscuro

Los dos temas existen siempre y el sitio sigue la configuración del sistema. No hay
librería ni botón.

- **Variables CSS con `light-dark()`.** Cada token de color de `DESIGN.md` se declara una
  sola vez en `:root`, con sus dos valores:

  ```css
  --primary: light-dark(<claro>, <oscuro>);
  ```

  Los componentes usan las variables, nunca colores sueltos, así que casi nunca
  necesitan la variante `dark:` de Tailwind. Lo que no es color (radios, espacios,
  fuentes) no entra en `light-dark()`: si no cambia entre temas, lleva un solo valor.
  *Por qué sin librería: el navegador elige el tema antes de pintar, así que no hay
  parpadeo ni JavaScript. Las librerías de temas existen para el botón, y aquí no hay
  botón. Por qué `light-dark()`: cada color vive en una línea con sus dos valores, en vez
  de repartir el claro y el oscuro en dos bloques duplicados.*
- **`color-scheme: light dark`** en `:root` es el interruptor del tema. Sigue la
  preferencia del sistema, decide qué valor de cada `light-dark()` se usa y hace que las
  barras de scroll, los controles nativos y el fondo inicial también cambien.
- **Ninguna sección fija su propio `color-scheme`.** `light-dark()` obedece al
  `color-scheme` del elemento donde se usa y la variante `dark:` solo al de la página: una
  sección con su propio `color-scheme` cambiaría los tokens pero no las clases `dark:`.
- **La variante `dark:`** se redefine en `app/globals.css` con las mismas dos condiciones
  que el tema: preferencia oscura del sistema sin override claro, u override oscuro. Es
  para lo que no es color.
- **Override para revisar**, en `content/site.ts`:

  ```ts
  theme: "system", // "system" | "light" | "dark"
  ```

  Con `"light"` o `"dark"`, el layout pone `data-theme` en `<html>` y el CSS fija el
  `color-scheme`, que manda sobre la preferencia del sistema:

  ```css
  :root { color-scheme: light dark; }
  :root[data-theme="light"] { color-scheme: light; }
  :root[data-theme="dark"] { color-scheme: dark; }
  ```

- **En producción siempre es `"system"`**, por dos candados:
  1. el layout solo aplica el override cuando `NODE_ENV === "development"`; cualquier
     build lo ignora. La regla vive en `themeOverride()` de `lib/review-overrides.ts`,
     junto con la de `showLanguageToggle`, y la usan el layout y `global-not-found.tsx`,
     que no pasa por el layout;
  2. `content:check` falla en CI si `theme` no es `"system"`, para que no se quede
     commiteado por olvido.
- `showLanguageToggle` (sección 3) tiene los mismos dos candados: solo cuenta en
  desarrollo, y `content:check` falla si queda en `true`.
- shadcn traía por defecto una clase `.dark`. En la fase 0 se adaptó a este esquema, para
  que haya un solo mecanismo.
- **Soporte de navegadores.** `light-dark()` funciona desde Chrome y Edge 123, Firefox 120
  y Safari 17.5, pero el build de Next compila para navegadores más antiguos (Chrome 111,
  Safari 16.4) y traduce `light-dark()` a variables auxiliares
  (`--lightningcss-light` y `--lightningcss-dark`), también en el override. El CSS
  publicado no contiene `light-dark()` y los dos temas funcionan en esos navegadores, sin
  respaldo escrito a mano. Si algún día cambian los navegadores objetivo, hay que revisar
  que la traducción siga ocurriendo.
- Las pruebas de axe revisan los dos temas emulando `prefers-color-scheme` desde
  Playwright, no con el override.

---

## 9. Buenas prácticas

### Servidor por defecto

Todo es componente de servidor salvo estas islas de cliente, cada una con su motivo:

| Componente | Por qué necesita cliente |
| --- | --- |
| `LanguageToggle` | `usePathname()`, para enlazar a la misma página en el otro idioma. |
| `NavLink` | `usePathname()`, para marcar `aria-current` en la navegación del header. |
| `Headroom` | Pega el header en todos los anchos y mide su alto con ResizeObserver para `scroll-padding-top`. Solo en los casos (`usePathname()` dentro de `/work/`) escucha el scroll (con umbral y `requestAnimationFrame`) y el foco, para esconder el header al bajar y mostrarlo al subir. |
| `HashHistory` | Escucha `hashchange` y llama a `history.replaceState`, para que el back después de un salto a un ancla muestre la página correcta. Ver `DECISIONS.md`. |
| `SectionIndex` (estado activo) | IntersectionObserver. |
| `ScaledRecreation` | ResizeObserver. |
| `VisualVideo` | Reproducir y pausar según visibilidad y `prefers-reduced-motion`. |
| `Analytics` | Script de Umami. |

Las islas reciben los textos ya traducidos como props desde su padre de servidor.
Ningún diccionario viaja al cliente.

### Accesibilidad (WCAG 2.2 AA)

- **Semántica:** `header`, `nav`, `main`, `footer`, `article` y un solo `h1` por página.
  Los niveles de encabezado siguen la jerarquía del MDX, sin saltos.
- **Skip link** al `<main>`: es lo primero enfocable de cada página.
- **Foco visible** en todo lo interactivo. El header va pegado en todos los anchos (en los
  casos, además, se esconde al bajar), así que el foco no puede quedar tapado por él (2.4.11):
  `html` lleva `scroll-padding-top` igual a su alto, escondido o no (`--header-offset`,
  medido por `Headroom`; sin JavaScript, `--header-height` desde 1024 px). Si el foco
  entra al header, el header aparece. Ver sección 11.
- **Teclado:** orden de tabulación igual al visual. Sin trampas de foco. Las recreaciones
  son `inert`, así que no roban tabulaciones.
- **Objetivos de clic** de al menos 24 × 24 px (2.5.8).
- **`prefers-reduced-motion`:** sin autoplay de video y transiciones reducidas a cambios
  de opacidad o a ninguna. Toda transición o scroll suave que agregue el diseño (por
  ejemplo, en el estado activo del índice de secciones) va con la variante
  `motion-safe:` de Tailwind, para que se apague con movimiento reducido. El índice no
  llama a `scrollIntoView`.
- **Contraste:** AA en tema claro y oscuro. Los valores salen de `DESIGN.md` y se
  verifican con axe en los dos temas.
- **Idioma:** `<html lang>` según la ruta, más `lang="es"` en el bloque que cae al
  español.

### Rendimiento

- Generación estática de todas las rutas (`dynamicParams = false`).
- Imágenes por el adaptador de `next/image`: AVIF/WebP, `sizes` correctos y blur desde
  el import.
- Fuentes por `next/font`: alojadas en el propio sitio, con subconjunto latino y sin
  saltos de diseño al cargar.
- Lighthouse ≥ 90 en Performance, Accessibility, Best Practices y SEO, en móvil, en todas
  las páginas de los dos idiomas. Se verifica en CI.
- Las portadas del inicio pueden moverse, con las reglas de la sección 5 (Portadas):
  carga al acercarse, una sola en movimiento a la vez, `still` con movimiento reducido.

### SEO por idioma

- `generateMetadata` en cada página: título con plantilla (`%s · Augusto Caraballo`),
  `alternates.canonical` y `alternates.languages` (es, en, `x-default` → es). Solo se
  listan los idiomas con contenido propio.
- **El 404 no hereda esa plantilla:** `app/global-not-found.tsx` no pasa por el layout.
  En la fase 6, su título tiene que armar la misma forma (`%s · Augusto Caraballo`) con
  `site.name` de `content/site.ts`, sin escribir el nombre en el copy.
- Open Graph con `locale` por idioma.
- **La imagen Open Graph se adapta de la portada, nunca al revés.** La portada se diseña
  libre: su proporción y la de la tarjeta del índice las decide el diseño, sin ninguna
  restricción por Open Graph. La imagen Open Graph es una adaptación de la portada a
  1200 × 630 px, en JPG o PNG (LinkedIn y otras plataformas no muestran AVIF ni WebP en
  las vistas previas), de menos de 300 KB; puede recortarse o recomponerse a partir de la
  misma pieza. `generateMetadata` de cada caso usa el campo `og` de la portada si existe
  y, si no, la portada (sección 5, Portadas). Apunta al archivo original, no a la versión
  optimizada por `next/image`; nada de imágenes generadas con código. Las portadas se
  producen al final, después de todas las piezas visuales.
- **El About no lleva `description` ni imagen Open Graph**, a propósito: es para quien
  ya está en el sitio y no se comparte.
- **La `description` y la imagen Open Graph del inicio** se deciden después de diseñar
  los casos, junto con el copy de la bienvenida.
- `app/sitemap.ts` genera las URLs desde `content/routes.ts` con sus alternos de idioma,
  y excluye las páginas que caen al español.
- `metadataBase` sale de la variable de entorno `SITE_URL`
  (`https://augustocaraballo.co`, sin www). De ella salen también el sitemap, el
  canonical, el `hreflang` y Open Graph. En producción, el build falla si no existe.
- **Indexación:** `SITE_INDEXING`. Con `on`, los buscadores pueden indexar. Con cualquier
  otro valor, o sin ella, `next.config.ts` manda `X-Robots-Tag: noindex` en todo el sitio,
  también en los PDF del CV. `robots.txt` permite rastrear siempre: un buscador que no
  puede entrar no lee el noindex.
- Las dos variables se leen al construir, porque las páginas son estáticas: cambiarlas
  pide un despliegue nuevo.
- Todo pasa por `pageMetadata()` (`lib/platform/metadata.ts`), menos el título del 404.

### Calidad

- ESLint (config de Next + regla de frontera de la sección 6), Prettier y
  `tsc --noEmit`.
- Scripts: `lint`, `format:check`, `typecheck`, `content:check`, `test:e2e`.
- CI en GitHub Actions para cada push y PR, en este orden: lint → formato → typecheck →
  contenido → build → Playwright → Lighthouse.

### Verificación

- **Playwright, prueba de humo.** Recorre todas las rutas de los dos idiomas sobre un
  build de producción (`next start`) y comprueba en cada una:
  - responde 200 y tiene un solo `h1`;
  - `<html lang>` es correcto;
  - el toggle apunta a la equivalente;
  - no hay notas de producción en el HTML;
  - no hay errores de consola.

  Comprueba también que `/` y `/[lang]/cv` redirigen, y que en un caso, ancla del
  índice → otra página → back, se vuelve a ver el caso (`lib/platform/hash-history.tsx`).
  Mientras esa prueba no exista, este recorrido se repite a mano cada vez que se
  actualice Next.
- **axe por página**, con las etiquetas `wcag2a`, `wcag2aa`, `wcag21aa` y `wcag22aa`, en
  tema claro y oscuro (emulando `prefers-color-scheme`).
- **Movimiento reducido:** una prueba emula `prefers-reduced-motion: reduce` y verifica
  que ningún video arranca solo.

### Contrato de componentes MDX

Sale de lo que se repite en los tres casos y en About. Nada fuera de esto.

| Componente | Dónde aparece hoy | Firma | Reglas |
| --- | --- | --- | --- |
| `<Visual>` | Los tres casos y About | `id: VisualId`, `caption?: string`, `alt?: string`, hijos = notas | Ver sección 5. `alt` es obligatorio cuando la pieza tiene fuente. |
| `<CaseFacts>` | Los tres casos, tras el título | `role`, `team`, `ownership` (todos `string`) | Una vez por caso. Copy literal. |
| `<Reasoning>` + `<ReasoningItem>` | Casos 1 y 3, bajo `## Cómo lo pensé` | `kind: "challenge" \| "approach" \| "insight"`, hijos = el texto | Las tres claves, en orden, sin repetir, sin negritas. Opcional por caso. Ver sección 4. |
| `<Results>` + `<ResultItem>` | Los tres, bajo `## Resultados` | `label: string` (obligatorio) en cada ítem; hijos = el texto | Ver abajo. |
| `<Provenance>` | Los tres, al final (hoy `---` + párrafo) | hijos = el aviso | Una vez, al final. Reemplaza el `---`: la separación la expresa el componente. |
| `<Recollection>` | Caso 1 ("Había leído en algún sitio…", hoy `>` con cursiva) | hijos = el recuerdo | Lo que Augusto pensó en ese momento. Se pinta como `<blockquote>`. Ver abajo. |
| `<Lesson>` | Caso 2 ("No la diseñé para que acertara siempre…", hoy `>` con negrita) | hijos = la conclusión | Lo que Augusto concluye hoy. Se pinta como un párrafo destacado, no como `<blockquote>`. Como máximo una por caso. |
| Tabla de datos con pie | Caso 1 (reacciones de la reunión) | `<TableFigure caption>` envolviendo la tabla Markdown | El `>` que hoy sigue a la tabla es su pie: pasa a `caption`. Se pinta como `<table>` con `<caption>`. |

**`<Results>`: una sola forma, rótulo + texto.**

```mdx
<Results>
  <ResultItem label="Antes">Dos equipos construían el mismo producto en paralelo.</ResultItem>
  <ResultItem label="Después">Las dos aplicaciones salieron como instancias de una misma plantilla.</ResultItem>
  <ResultItem label="Con el tiempo">…</ResultItem>
</Results>
```

- Los tres casos usan la misma forma: cada ítem es un rótulo corto (`label`, obligatorio)
  y su texto. El rótulo puede ser una fase ("Antes", "Después", "Con el tiempo") o una
  cifra ("1 semana"); el componente no distingue entre ellos.
- Los `###` de hoy pasan a `label`, porque no son secciones: no deben aparecer en el
  índice ni en el árbol de encabezados.
- Un `<ResultItem>` sin `label`, o con `label` vacío, rompe el build.
- Cómo se ve lo decide Impeccable (DESIGN.md, Resultados).

**Recuerdo y lección: dos componentes, no uno con variantes.**

La regla es la misma que separa `<Results>`. **Si cambia solo la forma del dato pero la
función es la misma, es una variante. Si cambia la función, es otro componente.**

- `<Results>` cumple siempre la misma función, mostrar lo que salió. Si algún caso
  necesitara otra forma de dato con esa misma función, sería una variante suya, no otro
  componente. Hoy los tres casos usan una sola forma.
- El recuerdo y la lección tienen la misma forma (una frase en su voz) pero hacen cosas
  distintas, y eso se nota en el HTML:
  - **El recuerdo es una cita.** Reproduce lo que pensó en otro momento, así que es un
    `<blockquote>`: el lector de pantalla lo anuncia como cita.
  - **La lección no cita a nadie.** Es lo que el texto afirma ahora, así que es parte del
    cuerpo: un párrafo destacado. Si fuera un `<blockquote>`, se anunciaría como algo
    dicho por otro.

  Un solo componente con `variant` tendría que cambiar de elemento HTML según la
  variante. Eso indica que son dos cosas. Además las reglas difieren: la lección es una
  por caso como máximo y el recuerdo no tiene ese límite.

Que se vean emparentados visualmente, por ser la misma voz, es decisión de Impeccable y
no necesita que sean el mismo componente.

**Lo que se queda en Markdown:** párrafos, `##`, listas, enlaces, código en línea (es
rastro de código y va en monoespaciada) y los dos subtítulos en negrita numerados del
caso 1 (`**1 · …**`, `**2 · …**`). Esos dos acompañan cada uno a una pieza visual; ver
preguntas abiertas.

Igual que las tablas, `<Provenance>`, `<Recollection>`, `<Lesson>`, `<TableFigure>` y
`<Results>` se aplican a los MDX solo después de aprobar su diseño, sin cambiar el copy.

**Hoy `<Results>` es solo una marca, sin variantes.** Envuelve la sección desde su
`## Resultados` hasta antes del siguiente `##`; adentro,
cada ítem es un `###` (el rótulo) y un párrafo (el texto), igual en los tres casos.
`remarkResults` (`lib/content/remark-results.ts`) quita el envoltorio al compilar y le pone
`data-section="results"` a cada bloque de adentro, y `globals.css` le da estilo por ese
atributo. *Por qué: el estilo depende de qué es la sección, no del texto de su título ni
del idioma; el título se puede cambiar o traducir sin romperlo.* El h2 sigue siendo hijo
directo del cuerpo, así que la retícula y el índice de secciones no cambian. Cuando se
construya el componente con sus variantes, reemplaza a esta marca.

### Presupuesto de video

Hay dos tipos de regla:

- **Advertencias:** duración, peso y resolución. Si un video las supera, `content:check`
  y el build lo avisan con el nombre del archivo y el valor medido, pero no bloquean la
  publicación. El peso se lee del archivo, la duración de la cabecera del MP4 (la caja
  `mvhd`), el ancho de la pista de video (`tkhd`) y el audio de sus pistas, sin
  dependencias nuevas (`visuals/video-budget.ts`). Revisa también la versión para
  celular.
- **Obligatorias:** todo lo demás. Casi todas las aplica `<VisualVideo>` siempre, sin
  depender del archivo. El póster lo exige el tipo `VideoAsset` del registro, así que
  falta un póster y no compila. Las pruebas de Playwright (`tests/visual-video.spec.ts`)
  verifican los controles; todavía corren en local, no en CI.

| Regla | Valor | Tipo |
| --- | --- | --- |
| Duración | ≤ 45 s. El más largo de los storyboards, el del caso 2, suma unos 40 s. | Advertencia |
| Peso | ≤ 150 KB por segundo de video, con un tope de 6 MB por archivo. | Advertencia |
| Resolución | Ancho máximo de 1600 px, 30 fps. Las portadas, hasta 2560 px (sección 5, Exportación de la portada). | Advertencia |
| Formato | MP4 H.264 como base; WebM/AV1 opcional como primera `<source>`. | Obligatoria (`VideoAsset` exige el MP4) |
| Audio | Sin pista de audio: se elimina al exportar. Aunque la tenga, `<VisualVideo>` siempre lo reproduce en `muted`. | Advertencia |
| Atributos | `muted`, `loop`, `playsInline`, `preload="none"`. | Obligatoria |
| Póster | Imagen estática de un fotograma representativo, importada (en `visuals/assets/`). | Obligatoria |
| Movimiento reducido | Sin autoplay. Se muestra el póster con un control para reproducir, salvo las portadas (fila Portadas). | Obligatoria |
| Pausa (WCAG 2.2.2) | Todo video que dura más de 5 s y arranca solo lleva un botón visible de pausa, salvo las portadas (fila Portadas). | Obligatoria |
| Portadas | Video MP4 corto (5 a 7 s), en bucle infinito y sin botón de pausa: incumplimiento consciente de WCAG 2.2.2 (sección 11). En el índice se carga al acercarse a la pantalla (`preload="none"` + IntersectionObserver); en el cover, al cargar la página, con el póster primero. Se pausa al salir y solo se mueve una a la vez. Mientras carga, el bloque de `placeholder` con fundido. Arranca en `posterTime`. Con movimiento reducido, el `still` quieto y sin cargar el video. Pueden tener una versión por tema (sección 5, Video por tema). | Obligatoria |
| Exportación | MP4 con `faststart`: los metadatos van al inicio del archivo, para que empiece a reproducirse antes de descargarse completo. | Obligatoria |
| Texto alternativo | `alt` del MDX como `aria-label`. El `caption` acompaña. | Obligatoria |

**Reproducción de los videos del cuerpo**

- **Todos hacen loop**, arrancan solos (en silencio) cuando entran en pantalla y se
  pausan al salir. Con movimiento reducido, sigue mandando la fila de la tabla: sin
  autoplay; se ve el póster con el botón para reproducir.
- **La pausa del visitante se respeta.** Un video que el visitante pausa con el botón
  se queda pausado aunque salga de la pantalla y vuelva, hasta que lo reproduzca. Dura
  solo la visita: se guarda en memoria, sin `localStorage`. Lo mismo al revés: uno que
  reproduce con movimiento reducido vuelve a moverse al volver a la pantalla.
- **Los controles** van en fila en la esquina superior derecha del video: pausa en la
  esquina y reiniciar a su izquierda, los dos en los videos de más de 5 s. Reiniciar
  vuelve a 0 y reproduce, y borra la pausa del visitante; el video sigue en loop. El de
  reproducir aparece también con movimiento reducido y cuando el navegador no deja
  arrancar el video solo. Su forma la define `DESIGN.md` (Controles del video).
- **Tocar el video** (clic o dedo) hace lo mismo que el botón de pausa, en los videos de
  más de 5 s y sin movimiento reducido. Solo para mouse y dedo: el video no recibe foco
  ni tiene rol, y los botones siguen siendo el control accesible. El `onClick` va en el
  `<video>` y los botones son sus hermanos, así que un clic en un botón nunca llega al
  video.
- **Pruebas:** `tests/visual-video.spec.ts` (Playwright, `npm run test:e2e`) cubre el
  toque, la pausa respetada, reiniciar, que los botones no disparen el toque, los videos
  cortos, el orden de foco, los nombres en es y en, y la posición de los controles.
- **El ritmo del loop se decide en la edición, no en el código.** Si un video no debe
  repetirse enseguida, se exporta con el último cuadro quieto al final: por ejemplo,
  5 s de animación + 3 s quieto = un loop cada 8 s. No hay opción `loop: false` ni
  pausa programada. *Por qué: resolverlo en la edición no complica la arquitectura.*
- **El último cuadro quieto suele ser también el póster.**

### Inventario de páginas

| Página | Contenido mínimo | Enlaces |
| --- | --- | --- |
| Inicio `/[lang]` | 1. **Espacio de la bienvenida.** El nombre (`h1`), desde `content/site.ts`; un resumen en un solo texto, desde `content/<lang>/home.ts`; y el correo y LinkedIn en texto pequeño, desde `content/site.ts`. El CV no va: ya está en el header. 2. **Índice de casos**, generado del frontmatter: portada (pendiente), título, contexto, duración y etiquetas, en el orden de `order`. Sin título visible: la `<section>` lleva el ancla de `casesAnchor` y se nombra con `aria-label` (`casesHeading`); cada tarjeta es un enlace de bloque completo con el título (`h2`) como nombre y el resto como descripción. | Cada caso, correo y LinkedIn. |
| About `/[lang]/about` | `h1` desde `title` y el cuerpo MDX con sus piezas. | Header y footer. |
| Caso `/[lang]/work/[slug]` | `h1`, contexto y duración ("Datamart 4 meses") desde el frontmatter; las etiquetas no se muestran en el caso, solo en el índice del inicio; la portada a todo el ancho arriba del título (la pinta la página); cuerpo MDX (ficha de rol, secciones); aviso de procedencia. | Índice de secciones, los otros dos casos, header y footer. |
| CV `/[lang]/cv` | Sin página: redirige al PDF. | — |
| 404 (cualquier URL desconocida) | Un mensaje y un enlace, en el idioma de entrada (copy pendiente). Sin header ni footer: no pasa por el layout. | Enlace a `/`. |

Sobre el inicio: el espacio de la bienvenida es un componente propio
(`<WelcomeSlot>`), no un `<Visual>`, porque es texto real y enlaces, no un bloque
neutro. Dice quién es Augusto y qué hace en una lectura rápida: nombre y un resumen
en un solo texto, con el correo y LinkedIn en texto pequeño, para que el contacto quede en
la primera pantalla sin competir con eso. El CV no va en la bienvenida porque ya está en
el header. Los contactos de la bienvenida y los del footer salen del mismo
`content/site.ts` y usan los mismos componentes (`components/layout/contact-links.tsx`),
así que nunca se desincronizan. Cuando se diseñe la bienvenida, cambia su forma sin mover
el índice de casos. La bienvenida y las portadas se diseñan al final.

Desde 1024 px el inicio es una retícula propia (`home-layout`, dentro de `page-frame`):
`[welcome-start] 2fr [welcome-end cases-start] 3fr [cases-end]`, separadas por
`--spacing-column`. La página envuelve `<WelcomeSlot>` y `<CaseIndex>` en ese contenedor;
la bienvenida queda en `welcome`, pegada (`position: sticky`, solo con la variante de alto
`welcome-sticky`, centrada en vertical en el alto visible), y los casos en `cases`, uno
debajo del otro, sin filetes, cada uno con la portada arriba, en su proporción (hoy, 19:9). Por debajo de 1024 px es una columna, como antes. *Por qué: los casos se ven al
entrar, sin scroll, y la portada invita a leer, así que nunca va al lado del texto.*

### Analítica

Umami responde el qué (visitas y las tres acciones de éxito) y Hotjar, después del
lanzamiento, el porqué (mapas de calor y grabaciones).

**Umami Cloud, plan Hobby: desde el lanzamiento y de forma permanente.**
- Es gratis hasta 100 000 eventos al mes, para un sitio, con 6 meses de retención. No usa
  cookies, así que no necesita aviso de consentimiento.
- Cuenta las visitas y tres eventos: `contact_email`, `contact_linkedin` y
  `cv_download`, cada uno con la página y el idioma de origen. La página la agrega Umami;
  el idioma va en el evento (`lang`).
- Las visitas al 404 se reconocen por el título de la página.
- `contact_email` es la copia del correo al portapapeles (el botón "Email"), no la
  apertura de un `mailto:`. Es una intención, no un correo enviado. El panel debe leerse así.
- Solo se carga en producción: el id del sitio sale de una variable de entorno
  (`NEXT_PUBLIC_UMAMI_WEBSITE_ID`) que solo existe en el entorno de producción de Vercel.
  Ni el desarrollo local ni los previews ensucian los datos.

**El adaptador `lib/platform/analytics.tsx`**
- `<Analytics>` carga el script de Umami en el layout.
- `trackAttrs(event, props)` devuelve los atributos `data-umami-event` para un enlace.
  *Por qué: los enlaces de contacto y del CV son HTML de servidor. Con atributos, Umami
  registra el clic sin convertirlos en componentes de cliente ni agregar JavaScript.*
- `track(event, props)` es para el código de cliente que lo necesite.
- Ningún componente llama a Umami directamente. Si algún día cambia la herramienta, se
  cambia solo el adaptador.

**Descartadas**
- **Vercel Analytics:** los eventos personalizados solo existen en los planes Pro y
  Enterprise, según su documentación. En el plan gratuito no mediría las tres acciones de
  éxito.
- **Amplitude:** sus funciones (cohortes, retención) necesitan un volumen de usuarios que
  un portafolio no tiene.

**Después del lanzamiento: aviso de consentimiento y Hotjar**
- Hotjar usa cookies, así que necesita consentimiento. `components/consent/` queda vacío
  en el MVP.
- Un `ConsentGate` de cliente muestra el aviso, guarda la decisión del visitante e
  inyecta el script de Hotjar solo si acepta. Si rechaza o no responde, Hotjar no se
  carga. Umami sigue funcionando igual, porque no depende del consentimiento.
- El aviso es copy e interfaz: lo escribe Augusto y lo diseña Impeccable. Tiene que
  respetar la navegación familiar y no tapar el contenido de la primera pantalla.

---

## 10. Plan por fases

Cada viñeta es un commit pequeño (Conventional Commits, en español). Antes de cada
commit, Augusto ve el diff. Todo el código lo escribe Claude. ✍️ marca los pasos en los
que, antes del diff, Claude explica el concepto: qué problema resuelve, cómo funciona y
por qué se hace así.

### Línea de lanzamiento

**MVP publicable:** fases 0 a 6. **Después del lanzamiento:** fases 7 a 9.

Coincido con el corte propuesto, con tres ajustes:

1. **El CI básico (lint, formato y typecheck) entra en el MVP.** Es una hora de trabajo y
   evita que un error de tipos llegue a producción justo cuando se publica rápido. La
   verificación automática (Playwright y axe) sí va después.
2. **Antes de publicar, una revisión manual de accesibilidad.** Lighthouse y la extensión
   de axe en cada página, en los dos temas, son unos 30 minutos. *Por qué no esperar: la
   accesibilidad es un compromiso de `PRODUCT.md`, y un Product Lead puede correr
   Lighthouse sobre el portafolio de un diseñador. Automatizarla sí puede esperar.*
3. **`ScaledRecreation` y `VisualVideo` van después.** Al lanzar, todas las piezas son
   pendientes, así que no hay recreaciones ni videos que pintar. Se construyen cuando
   llegue la primera pieza de ese tipo, antes de publicarla. `VisualVideo` se adelantó
   el 2026-10-18, con los videos del bloque C (ver DECISIONS.md).

### MVP

**Fase 0. Base de calidad**
- `chore: agrega Prettier y scripts de formato y typecheck`
- `chore: revisa el paquete cn de los componentes de shadcn`
- `chore: adapta el tema oscuro de shadcn a prefers-color-scheme`
- `chore: excluye del lint y del formato las herramientas de los agentes`
- `chore: agrega regla de frontera para imports de next`
- `ci: agrega workflow con lint, formato y typecheck` ✍️ *el YAML de GitHub Actions es
  corto y enseña cómo corre CI.*

**Fase 1. Rutas por idioma**
- `feat: mueve el layout a app/[lang] con generateStaticParams`
- `feat: agrega diccionarios de interfaz y getDictionary` ✍️ *`hasLocale` y el tipo
  `Dictionary`: el ejemplo más claro de "falla al compilar".*
- `feat: agrega redirección de / al idioma de entrada`
- `feat: agrega 404 global en el idioma de entrada`

**Fase 2. Capa de contenido**
- `feat: agrega content/routes.ts y content/site.ts`
- `feat: agrega redirección de cv al PDF de cada idioma`. Va después de `site.ts`,
  que declara los archivos.
- `feat: agrega esquemas zod del frontmatter con ids derivados de routes` ✍️
- `chore: renombra slug a id en el frontmatter`
- `feat: agrega Visual provisional`. Los MDX ya contienen `<Visual>` y el compilador
  fallaría sin él. En producción no pinta nada; en desarrollo muestra las notas. La fase
  4 lo reemplaza por el definitivo.
- `feat: agrega el cargador de MDX con respaldo al español`
- `feat: valida que rutas y contenido coincidan`

**Fase 3. Páginas en crudo** (sin diseño: solo estructura semántica)
- `feat: agrega header, footer y skip link`
- `feat: agrega toggle de idioma`
- `feat: agrega página de caso con índice de secciones`
- `feat: agrega enlaces a los otros casos` ✍️ *filtrar y ordenar una lista en un
  componente de servidor.*
- `feat: agrega About`
- `feat: agrega inicio con el espacio de bienvenida y el índice de casos`
- `feat: agrega override de tema en site.ts`

**Fase 4. Sistema visual con pendientes**
- `feat: agrega registro de piezas visuales y getVisual` ✍️ *los tipos de `VisualEntry`
  y `VisualId`.*
- `feat: reemplaza el Visual provisional por Visual y VisualFrame`
- `feat: agrega remarkVisuals (ids, alt y notas)`
- `feat: agrega script content:check` (ids, rutas, alt, tema, `showLanguageToggle` y avisos de
  `description`)
  También avisa, sin fallar, si queda algún texto de interfaz pendiente en
  `content/<lang>/ui.ts` (los valores creados con `pending()`).

**Fase 5. Diseño** (en paralelo desde la fase 3: Impeccable produce `DESIGN.md`)
- **Antes de cada prompt de Impeccable.** Impeccable solo carga `PRODUCT.md` y
  `DESIGN.md` (`impeccable context`); no abre `docs/esencia-de-marca.md` por su cuenta.
  Todo prompt que corra Impeccable para proponer direcciones, generar `DESIGN.md` o
  revisar diseño le pide leer `docs/esencia-de-marca.md` completo antes de empezar, y
  respetar que gana sobre `PRODUCT.md`, en especial "Lo que no es".
- `feat: aplica tokens y tipografías de DESIGN.md`. `DESIGN.md` debe definir cada color
  como pareja claro/oscuro, porque cada token se escribe con `light-dark()` (sección 8).
  Al aplicar las tipografías, corregir `--font-sans` en el `@theme` de
  `app/globals.css`: hoy se apunta a sí misma (`--font-sans: var(--font-sans)`), así que
  es inválida y el navegador usa su fuente por defecto.
  `app/global-not-found.tsx` no pasa por el layout, así que también tiene que recibir
  las variables de las fuentes (las de `lib/platform/fonts.ts`) en su `<html>`.
  La cara del 404 (`¯\_(ツ)_/¯`) tiene una ツ, que no está en el subconjunto latino de
  las fuentes. Resuelto el 2026-10-10: la dibuja un recorte de M PLUS 1 autoalojado
  (`lib/platform/fonts.ts`, solo U+30C4), encadenado en `--font-sans` después de Hanken
  Grotesk (DECISIONS.md, DESIGN.md). Además, la cara tiene
  que verse como parte del texto del mensaje, no como una pieza aparte: en la misma
  línea o pegada al texto, con la misma familia, tamaño y color que el mensaje. Se
  resuelve con CSS; el HTML no cambia: la cara sigue como elemento propio con
  `role="img"`, fuera del `h1`.
- Diseño de los componentes MDX → aprobación de Augusto. Su conversión va después del
  lanzamiento; al lanzar, las tablas de Markdown se pintan con los estilos de
  `DESIGN.md`.

**Fase 6. SEO básico, analítica y lanzamiento**
Hecha el 2026-12-30, salvo la revisión manual de accesibilidad y Lighthouse, la imagen
Open Graph del inicio, el favicon y el id de Umami.
- `feat: agrega generateMetadata con alternates por idioma`
- `feat: agrega sitemap y robots` ✍️
- `feat: agrega Umami y el adaptador de analítica`
- `feat: marca los enlaces de correo, LinkedIn y CV como eventos`
- Umami cuenta las visitas al 404, para validar que casi nadie llega ahí (ver
  `DECISIONS.md`). `global-not-found.tsx` no pasa por el layout, así que carga el
  script de Umami por su cuenta.
- Los PDF del CV están en `public/cv/` con los nombres que declara `content/site.ts`.
  Sin ellos, `/es/cv` y `/en/cv` terminan en el 404. Van sin teléfono: Augusto los
  exporta desde su versión pública.
- Revisión manual de accesibilidad y Lighthouse en los dos temas.
- El sitio se puede desplegar, pero no se comparte con nadie hasta tener todas las
  piezas visuales y las portadas (ver `DECISIONS.md`).
- Decisión de la URL, `SITE_URL` y `NEXT_PUBLIC_UMAMI_WEBSITE_ID` en Vercel, y despliegue.

### Después del lanzamiento

**Fase 7. Verificación automática**
- `test: agrega prueba de humo con Playwright` ✍️ *una prueba sobre una ruta; yo
  completo el recorrido.*
- `test: agrega axe por página en los dos temas`
- `ci: agrega Playwright y Lighthouse al workflow`

**Fase 8. Componentes MDX** (solo después de aprobar el diseño)
- `feat: agrega CaseFacts y Reasoning`
- `feat: agrega Results con variantes facts, comparison y before-after`
- `feat: agrega Provenance, Recollection, Lesson y TableFigure`
- `refactor: convierte las tablas del caso 1 a componentes`
- `refactor: convierte las tablas del caso 3` ✍️ *repetir lo del caso 1 sin cambiar una
  palabra.*
- `refactor: convierte el caso 2`

**Fase 9. Piezas con comportamiento** (cuando llegue la primera de cada tipo)
- `feat: agrega ScaledRecreation` ✍️ *el hook con ResizeObserver.*
- `feat: agrega VisualVideo con movimiento reducido y pausa` (hecho el 2026-10-18,
  adelantado, con los avisos de presupuesto en `content:check` y el build)
- `feat: agrega aviso de consentimiento y Hotjar`
- `feat: agrega tipo gallery` (hecho el 2026-10-11, con la galería del About)
- `feat: portadas en video con póster, bucle y versión por tema` (hecho el 2026-11-05,
  adelantado, con archivos de QA a 1280 × 720: `CoverVideo`, `posterTime`, `dark`,
  cover sin el tope de 760 px) ✍️ *tres capas con fundido y una sola portada en
  movimiento.*
- Al final, después de todas las piezas visuales: las portadas de los casos (que son
  también su imagen Open Graph) y la bienvenida del inicio, con su `description` e
  imagen Open Graph.

---

## 11. Preguntas abiertas y huecos

Nada de esto se rellena sin Augusto.

**Por decidir con Impeccable**
- ~~**¿Header pegajoso?**~~ Resuelto el 2026-10-10: es pegajoso desde 1024 px, con
  fondo de papel y alto fijo (`--header-height`); en celular y tablet sigue en el flujo
  (DECISIONS.md). Desde 1024 px, `html` lleva `scroll-padding-top` igual a ese alto,
  para que las anclas, el skip link y el foco no queden tapados (sección 9,
  accesibilidad), y el riel del índice de secciones se pega debajo del header. Tiene un
  solo alto, arriba y con la página desplazada: no se compacta (DECISIONS.md).
- ~~**Pieza pendiente sin caption, en producción**~~ (por ejemplo, las portadas).
  Resuelto el 2026-10-10: se muestra su marco vacío (`pendingWithoutCaption = "block"`
  en `components/visual/visual.tsx`; DECISIONS.md). La otra opción era no renderizarla
  hasta tener archivo, con la página más limpia pero revisada sin el lugar de la pieza.

**Riesgos aceptados**
- **WCAG 2.2.2 en las portadas animadas: incumplimiento consciente** (2026-11-05). Las
  portadas, en el índice y en el cover, se repiten en bucle infinito, arrancan solas y
  no tienen botón de pausa, aunque duran más de 5 s; PRODUCT.md promete AA. Mitigaciones:
  bucles cortos (de 5 a 7 s) y, con `prefers-reduced-motion`, el `still` quieto sin
  cargar el video. Las dos opciones que cumplían (5 s o menos y quedarse en el último
  cuadro, o un control de pausa para todas) se descartaron (DECISIONS.md).

**Por decidir cuando exista el inicio** (con su bienvenida y su índice de casos)
- ~~**¿"Casos de estudio" / "Work" se queda en la navegación o se quita?**~~ Resuelto el
  2026-10-10: se queda (DECISIONS.md). La bienvenida mide unos 410 px en escritorio y el
  índice de casos entra en la primera pantalla, pero desde un caso o el About el enlace
  es el camino directo a la lista y marca la sección actual dentro de un caso.

**Antes de hacer público el repo**
- ~~**El número de celular sigue en el historial de git**~~ Resuelto el 2026-12-23: se
  borró de todo el historial con `git filter-repo --replace-text` y el repo de GitHub se
  recreó desde cero con el historial limpio (DECISIONS.md). La visibilidad la cambia
  Augusto en GitHub.

**Por decidir con las portadas producidas**
- ¿Se quita la portada en celular para leer más rápido? Se decide con las portadas
  producidas.
- ~~**Alto final del cover del caso**~~ Resuelto el 2026-11-05: el cover es una caja en
  la proporción del archivo, del título al índice de contenidos, sin recorte ni alto
  máximo; `--cover-height` ya no existe (sección 5, Portadas; DECISIONS.md).

**Por decidir al diseñar las piezas visuales**
- Estilos del campo sin uso tras quitarlo de las aperturas (field, field-bleed,
  line-frame, on-field-links, --spacing-field-inset, --color-on-field-muted):
  decidir al diseñar las piezas visuales si se reutilizan o se borran.
- **Render de la versión para celular:** el campo `mobile` existe en el registro, pero
  todavía no se pinta; hoy se escala la versión de escritorio. Falta `<picture>` con
  `<source media>` para imágenes y videos, y la recreación para celular, con el punto de
  corte de `DESIGN.md` (sección 5, "Versión para celular").

**Detalles para el final**
- El grano cubre toda la ventana, fijo sobre el sitio: la página pasa por debajo y
  el grano queda quieto (decidido el 2026-10-14, ver DECISIONS.md). El azul del campo
  se reserva para darle fuerza a las piezas visuales.
- **Sincronizar `.impeccable/design.json` con DESIGN.md** en la revisión final de
  Impeccable, antes del PR. Los tokens y contrastes del 2026-10-12 ya están al día; los
  cambios de layout posteriores (líneas alineadas con el texto, grilla del About,
  Resultados, h2 sin línea, portada del caso a todo el ancho, ficha en filas, cifras de
  Resultados a `--text-stat`) todavía no.

**Por decidir en la fase 6**
- **¿El build de producción falla si queda algún texto de interfaz pendiente?** (valores
  creados con `pending()` en `content/<lang>/ui.ts`). Si la respuesta es sí, los textos
  de interfaz en inglés tienen que estar escritos antes del lanzamiento: `/en` existe
  desde el inicio aunque `/` lleve a `/es`, y sin ellos mostraría los marcadores
  `[PENDIENTE: …]`.

**Auditoría de valores escritos a mano** (pendiente: pasarlos a tokens o justificarlos)
- Tamaño del rótulo de Resultados: `clamp(1.75rem, 1.3rem + 1.8vw, 2.75rem)` (28 px a
  390, 44 px a 1440), en `.case-body > h3[data-section="results"]`, `app/globals.css`.
  Ningún token de texto se le acerca sin cambiar la escala.
- Espacio entre el rótulo de Resultados y su texto: `0.5rem` (8 px), en
  `.case-body > h3[data-section="results"] + p`, `app/globals.css`. El token más cercano
  es `--spacing-inline` (12 px).

**Huecos marcados**
- ~~**Descripción del inicio**~~ Resuelta el 2026-12-30: `description` en
  `content/<lang>/home.ts`.
- **Favicon:** `app/favicon.ico` es todavía el de Create Next App.
- **Textos de interfaz** en los dos idiomas: "otros casos", 404, control de pausa del
  video y aviso de consentimiento.
- **Imagen Open Graph del inicio:** se decide después de diseñar los casos, junto con
  la bienvenida. La de cada caso sale de su portada (sección 9, SEO).
- ~~**Caso 1, subtítulos `**1 · …**` y `**2 · …**`:**~~ Resuelto el 2026-10-22: pasan a
  caption de sus piezas, y las dos piezas quedan seguidas (DECISIONS.md).
- **Recreaciones en inglés:** tienen datos ficticios en español. ¿Se traducen o se dejan
  en español con datos neutros?
- ~~**URL de producción**~~ Resuelta el 2026-12-30: `https://augustocaraballo.co`
  (DECISIONS.md).
