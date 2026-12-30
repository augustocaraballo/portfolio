# Lista para publicar en inglés

El inglés está publicado desde el 2026-12-30: `/en` se comparte y el selector de idioma se
muestra siempre. La entrada (`/`) sigue en `/es` (ver `DECISIONS.md`). Esta lista queda
para lo que falta.

- [ ] Practicar los tres casos por escrito y en voz alta hasta poder explicarlos y
      defenderlos en inglés.
- [x] Traducir los tres casos y el About: `content/en/cases/case-1.mdx`, `case-2.mdx`,
      `case-3.mdx` y `content/en/about.mdx`.
- [x] Traducir los rótulos de los grupos (`<Part label="…">`, propios de cada caso: tres
      por caso) junto con los casos.
- [x] Poner los títulos en inglés (abajo, ya aprobados) en el `title` de cada caso.
- [x] Escribir la duración en inglés en el frontmatter de cada caso (`duration`, hoy
      "4 meses", "2 meses" y "4 meses"): se ve en la ficha y junto al contexto en el
      índice del inicio. Por ejemplo, "4 months".
- [x] Traducir el `coverAlt` de los tres casos (el texto alternativo de la portada, en
      el frontmatter): hoy solo existe en español.
- [x] Escribir las descriptions en inglés (campo `description` del frontmatter) y revisar
      las de español junto con ellas.
- [ ] Textos de interfaz en inglés, sin pendientes: ningún `pending()` en
      `content/en/ui.ts`. Solo queda `consentNotice`, pendiente también en español.
- [x] La bienvenida en inglés, sin pendientes en `content/en/home.ts`: el rótulo, el
      título y el resumen. En español: "Te doy la bienvenida", "Soy Augusto, Product
      Designer" y "Cinco años en fintech B2B me llevaron a diseñar las herramientas con
      las que otros construyen."
- [x] Subir el PDF en inglés a `public/cv/` y declararlo en `cv.en` de
      `content/site.ts`.
- [ ] Piezas en inglés. Donde falta la versión en inglés, `/en` muestra el archivo en
      español; el caption y el alt en inglés ya describen el texto traducido.
      - Sin versión en inglés (hay que producirla): portadas `c1-portada`, `c2-portada` y
        `c3-portada`.
      - [x] En inglés en `/en` (2026-11-07), desde `recreaciones/exports/en`:
        `c1-instanciar-y-cambiar-banco`, `c1-flujo-en-fleet-ui`,
        `c1-arbol-espejo-de-layers`, `c1-otp-como-nodo`, `c1-modal-instanciar`,
        `c3-tres-paneles`, `c3-backoffice-chile`, `c3-panel-de-columna`,
        `c3-pestanas-del-detalle` y `c3-estilos-de-etapa`.
      - [x] Se queda en español a propósito (2026-11-08): `c1-componentes-de-figma`
        ("Abre tu cuenta corriente"). Es una captura de Figma; el alt en inglés cita el
        texto en español y lo traduce entre paréntesis.
      - [x] En inglés en `/en` (2026-11-08), exportados de Figma con el mismo tamaño que
        el español (escritorio y celular): `c1-diagrama-de-la-reunion`,
        `c1-dos-versiones-plantilla`, `c1-estilos-vs-logica`, `c1-plug-and-play`,
        `c1-variables-de-javascript`, `c2-cadena-de-publicacion`,
        `c2-contexto-de-la-skill`, `c2-restricciones`, `c3-etapas-y-estados` y
        `c3-origen-de-los-datos`. `c1-plug-and-play` pasó de video a imagen estática
        (2026-11-08), en los dos idiomas.
      - Pendiente en Figma: la versión de celular de `c1-plug-and-play` dice "Sistema de
        diseño" / "Design system", sin "multimarca" / "Multi-brand" como la de escritorio
        y el alt. Augusto la corrige más adelante; hoy el sitio muestra en celular la de
        escritorio.
      - [x] En inglés en `/en` (2026-11-09): `c1-espejo-de-variables`, que nació en los
        dos idiomas.
      - Sin archivo todavía (nacen en los dos idiomas): `c1-auditoria-de-layers` y
        `c2-skill-a-modo-figma`.
- [x] Mostrar el selector de idioma (2026-12-30). `entryLocale` se queda en `"es"`.

## Títulos de los casos en inglés

Aprobados por Augusto: van al campo `title` del frontmatter de cada caso en inglés
cuando exista su MDX.

- **case-1:** Reusable templates to ship banking apps without starting over
- **case-2:** A skill that turns a bank's styles into Figma variables (2026-11-07: traduce el
  título actual en español; reemplaza "A Claude skill that turns a bank's brand into a design
  theme in hours", que traducía el título anterior)
- **case-3:** A configurator that lets PMs set up each back office without engineering

## Borradores de las descriptions en inglés

Punto de partida, no versión final: se revisan junto con las de español.

- **case-1:** I proposed turning a finished banking app into a template so it wouldn't
  be built twice. That architecture gave rise to a multi-brand design system.
- **case-2:** I built a Claude skill that adapts each sales proposal to a bank's brand.
  It went from two days of work in Figma to two or three hours.
- **case-3:** I designed a configurator so a PM could set up each client's back office
  without code. Since then, none has been built from scratch.

## Alts del About en inglés

Textos finales, para usar tal cual en `content/en/about.mdx` cuando se traduzca. Hasta
entonces `/en/about` muestra el About en español, con sus alts en español.

- **about-mapa-total-war:** Campaign map in Total War: Warhammer III, with High Elf
  armies and settlements in Ulthuan.
- **about-turin-dark-souls:** Turin in Dark Souls III: full armor and a greatsword on
  his shoulder, among ruins under the Darksign.
- **about-retrato** (alt provisional, como en español; cambia con la foto definitiva):
  Augusto smiling during a restaurant outing.
- **about-galeria-amigos**, en `alts={{ … }}`, por key:
  - **"02":** Augusto's smiling selfie on a night out.
  - **"03":** Augusto at home with his family during the holidays.
  - **"04":** Augusto's selfie with three friends, indoors.
  - **"05":** Augusto with friends at a waterfall surrounded by greenery.
  - **"06":** Augusto and his partner smiling at a restaurant.
  - **"07":** Selfie of Augusto and a friend, smiling on a sofa.
  - **"08":** Augusto and a friend smiling at a restaurant table surrounded by plants.
