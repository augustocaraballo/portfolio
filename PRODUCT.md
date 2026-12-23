# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Reclutadores.** Escanean el sitio en 15 a 30 segundos para decidir si Augusto pasa a la siguiente etapa. Necesitan saber quién es, qué hace y cómo contactarlo sin buscar.
- **Product Leads y responsables de diseño.** Leen los casos con calma y llegan con preguntas concretas: en qué es bueno, qué salió a producción, qué partes fueron suyas y si su experiencia encaja con lo que necesitan. Cada página se juzga por lo fácil que responde esas preguntas. También juzgan cómo piensa: si diseña sistemas, si entiende el negocio y si sabe nombrar lo que no funcionó.
- **Mercado:** remoto internacional y local (Colombia y LatAm) por igual. La versión en inglés tiene el mismo peso que la española, aunque se publica después.

## Product Purpose

Portafolio personal de Augusto Caraballo, Product Designer híbrido (diseño y front-end) con ocho años en UX/UI y cinco en fintech B2B. Existe para conseguir entrevistas para puestos de Product Designer.

El éxito es que el visitante haga alguna de estas tres cosas: escribirle por correo, ir a su LinkedIn o descargar el CV.

## Positioning

Diseña sistemas antes que pantallas y se mueve entre Figma y el código. Propuso la arquitectura de plantillas con la que salieron dos aplicaciones bancarias y de la que nació el sistema de diseño multimarca de la empresa, que construyó otro diseñador.

- Es **Product Designer**. Nunca se presenta como Design Engineer: es hacia donde va, no un cargo que haya tenido.
- La idea central es "un café de buena marca": normal a primera vista, y con el tiempo se nota la calidad. El sitio debe ser legible al primer segundo y premiar al que se queda.

## Operating Context

- Se puede llegar desde LinkedIn, el CV o un enlace directo a un caso. Cualquier página puede ser la primera: el inicio dice quién es Augusto y cómo contactarlo, y las demás lo dejan a un clic, desde el header o el footer.
- Estructura del contenido: inicio, About y tres casos de estudio (`content/es/cases/`), todos de su trabajo en Datamart:
  1. La misma aplicación para dos bancos, construida una vez (arquitectura de plantillas, 2025).
  2. La marca de un banco, traducida desde su propia web (skill de Claude, 2026).
  3. De un Backoffice por producto a uno configurable (diseño schema-driven, 2024).
- Lo personal (videojuegos, amigos) vive en el About, debajo de lo profesional y en menor proporción. Nunca en el inicio ni en el titular.

## Capabilities and Constraints

- Stack existente: Next.js (App Router), TypeScript estricto, Tailwind CSS v4, shadcn/ui, MDX, desplegado en Vercel. Ver `docs/ARCHITECTURE.md` cuando exista.
- El copy vive en `content/<idioma>/` como MDX. Español primero; inglés después, con el mismo sistema y sin cambios de diseño.
- Lo que va dentro de `<Visual>…</Visual>` es nota de producción y nunca se muestra. Los atributos `caption` y `alt` sí son copy.
- La estructura del MDX expresa jerarquía y organización de contenido, no forma visual.
- El sistema visual debe expresarse en tokens que se puedan llevar a CSS y a variables de Figma.
- Las rutas por idioma (`/es` y `/en`) existen desde la primera versión del sitio, aunque `content/en/` esté vacío. Nunca se construye un sitio monolingüe.
- Mientras no existan las piezas visuales, el sitio se publica igual: cada `<Visual>` sin archivo muestra un bloque neutro con su caption. Nunca una imagen genérica, de stock ni generada.
- Tema claro y oscuro: los dos existen siempre y el sitio sigue la configuración del sistema. No hay botón para cambiarlo; para revisar un tema se fuerza en el código.
- El CV en PDF es un archivo propio, optimizado para ATS, que Augusto audita y sube a mano: uno en español y otro en inglés. El sitio abre el del idioma activo en una pestaña nueva, y desde ahí se descarga. El sitio nunca genera el PDF.
- Analítica: Umami, sin cookies, desde el lanzamiento y de forma permanente. Mide las visitas y las tres acciones de éxito (correo, LinkedIn y CV). Después del lanzamiento, Hotjar para mapas de calor y grabaciones; se carga solo si el visitante acepta el aviso de consentimiento.
- **Sin decidir:** la URL de producción. El enlace al portafolio está comentado en el CV hasta que el despliegue esté vivo.

## Fuera de alcance

No hay blog, CMS, buscador, comentarios, autenticación ni formulario de contacto. El contacto es un botón "Email" que copia la dirección al portapapeles; sin JavaScript, o si el portapapeles falla, abre `mailto:`.

## Brand Commitments

La fuente de verdad es `docs/esencia-de-marca.md` y gana sobre este archivo. Lo esencial:

- **Personalidad:** sobrio y algo oscuro por fuera, cálido por dentro ("el grim dark, pero con bondad"). Seguridad tranquila, sin ego. Honesto hasta corregirse a la baja.
- **Voz:** frases cortas y directas; primero el sistema, luego el detalle; metáforas físicas y cotidianas; humor seco; nombra lo que no funcionó. Español neutro.
- **Palabras prohibidas:** apasionado, user-centric, impacto significativo, soluciones innovadoras, storytelling visual, pixel perfect, "me encanta resolver problemas complejos", experiencias memorables, transformar ideas.
- **Antirreferencias:** no es un sitio gamer, no es el portafolio genérico de IA, no es frío ni corporativo, no es extravagante. El detalle visual de cada una está en la esencia de marca. Tampoco es un portafolio que obliga a aprender a navegarlo.
- **Confidencialidad:** ningún nombre, logo ni dato de bancos o clientes. Las interfaces son recreaciones con datos ficticios evidentes. Datamart, su empleador, sí se nombra.
- **Procedencia:** todas las piezas visuales son recreaciones nuevas; ninguna viene de la empresa. Lo declara el aviso al final de cada caso. Los pies de figura son copy de Augusto y no se modifican para agregar etiquetas.
- **Privacidad:** no se menciona su país de origen ni su historia migratoria; se dice que vive en Bogotá. No se nombra a amigos ni familiares.

## Evidence on Hand

- **En el repo:** el copy en español del About y de los tres casos (`content/es/`), y el CV (`docs/cv.html`). Los archivos en inglés (`content/en/`) existen pero están vacíos: la traducción está pendiente.
- **Existen, pero aún no están en el proyecto:** fotos reales con amigos y capturas de Total War: Warhammer III y Dark Souls III. Hasta que lleguen al repo se tratan como pendientes.
- **No existen todavía:** las portadas de los casos, las recreaciones de interfaz y los videos descritos en las notas `<Visual>`. Los storyboards SVG existen pero quedan fuera del repo a propósito: son notas de producción, no material del sitio.
- **En el sitio:** los PDF del CV en español e inglés (`public/cv/`), sin teléfono. Sus fuentes son `docs/cv.html` y `docs/cv-en.html`.
- **No hay:** testimonios, logos de clientes ni métricas aparte de las que están escritas en los casos. No se inventan.

## Product Principles

1. **El inicio dice quién es, qué hace y cómo contactarlo en la primera pantalla.** Cualquier otra página lo deja a un clic, desde el header o el footer. La personalidad nunca retrasa esa información.
2. **El trabajo va primero.** Lo personal acompaña, no compite.
3. **Mostrar la estructura, no solo el resultado.** Los casos explican el sistema antes que las pantallas, y lo complejo se apoya en un diagrama o en un objeto cotidiano antes que en jerga.
4. **Nada promete más de lo que hay.** Cada cifra, cargo y crédito es real y está acotado ("lo que no es mío" se dice).
5. **Calidad que se descubre con la segunda mirada.** Impecable al primer vistazo, con detalles que premian al que explora, sin convertirlo en un juego.
6. **Contexto antes que exploración.** Cada caso dice primero qué problema había, qué hizo él y qué salió; las decisiones y los detalles quedan para quien quiera profundizar.
7. **Navegación familiar.** La creatividad nunca le cobra esfuerzo al lector: navegación convencional, texto legible y enlaces obvios. Los detalles para la segunda mirada nunca se interponen en la primera.

## Accessibility & Inclusion

- Contraste de texto WCAG AA como mínimo, en modo claro y en modo oscuro (los dos son de primera clase).
- Navegación completa por teclado.
- Respeto por `prefers-reduced-motion`.
- Imágenes optimizadas y nada de videos pesados en el inicio.
