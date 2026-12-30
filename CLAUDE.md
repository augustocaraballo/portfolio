@AGENTS.md
# Portafolio de Augusto: instrucciones para Claude Code

## Quién soy
Product Designer híbrido (diseño + front-end), 8 años en UX/UI, 5 en fintech B2B.
No he tenido el cargo de Design Engineer: es hacia donde voy. Nunca me presentes así.

## Cómo trabajamos
- Responde en español.
- Estoy aprendiendo Git, React y Next.js. Explícame cada decisión técnica en una o dos frases.
- Tú escribes todo el código, incluidos los pasos marcados con ✍️ en docs/ARCHITECTURE.md.
  ✍️ significa que, antes del diff, me explicas el concepto: qué problema resuelve, cómo
  funciona y por qué se hace así.
- Planifica antes de ejecutar. Nada de código de la aplicación sin que yo apruebe el plan.
- Commits pequeños, en español, con Conventional Commits (feat:, fix:, docs:, chore:, content:).
  content: son cambios de copy del sitio: textos de los MDX, descriptions, textos de
  interfaz y traducciones.
  Antes de cada commit, resume en una o dos frases qué cambia y por qué. Los diffs los
  reviso en GitHub después del push.
- No instales dependencias sin decirme para qué sirven.
- El sitio está en vivo: cada push a main se publica en https://augustocaraballo.co en un
  minuto. Haz los cambios en local y no hagas push hasta que yo los revise en `npm run dev`
  y diga "publica". Antes del push corre lint, format:check, typecheck, content:check y
  build. Si algo falla, no publiques.

## Fuentes de verdad
Si dos fuentes se contradicen, manda la primera de su lista.

Marca, voz y copy:
1. docs/esencia-de-marca.md: personalidad, voz y antirreferencias.
2. PRODUCT.md: verdad de producto para Impeccable.

Lo técnico:
1. DECISIONS.md: bitácora de decisiones. Dentro de ella, manda la entrada más reciente.
   Agrega una línea con fecha y porqué cada vez que decidamos algo.
2. docs/ARCHITECTURE.md: el plan. Se ajusta a DECISIONS.md y a la esencia de marca.

content/ es el copy del sitio, por idioma, y solo cambia cuando yo lo pido.

## Reglas de contenido
- No inventes experiencia, métricas, clientes ni cargos. Si falta un dato, pregúntame.
- Ningún nombre de banco ni de cliente. Las interfaces son recreaciones con datos ficticios.
- No menciones mi país de origen.
- Nunca reescribas copy de content/ sin que te lo pida.
- Todo lo que está dentro de <Visual>…</Visual> es nota de producción: nunca se muestra como texto.
  Los atributos caption y alt sí son copy.
- La estructura de los MDX expresa contenido, no diseño. Los niveles de
  encabezado indican jerarquía, no tamaño. Las tablas, listas, divisores (---)
  y negritas organizan información; su forma visual la decide el diseño, no el
  Markdown. No dibujes una tabla, una línea o un tamaño solo porque el Markdown
  lo tenga: pregúntate qué significa y diséñalo a partir de eso.
- Nada de copy, cifras, nombres, testimonios ni imágenes inventados, tampoco como
  ejemplo o relleno. Eso incluye el texto alternativo: no describas lo que no has
  visto. Si falta contenido, deja el hueco marcado y pregúntame.
- Código, nombres de variables y comentarios en inglés. Commits en español.

## Arquitectura (resumen)
- Next.js App Router, TypeScript estricto, Tailwind CSS v4, shadcn/ui, MDX, Vercel.
- Piezas visuales centralizadas en visuals/registry.ts y consultadas con getVisual(id).
- Lo específico de Next vive en adaptadores delgados, para facilitar una futura migración.