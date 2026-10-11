import type { Nodes, Root } from "mdast";
import type { MdxJsxFlowElement, MdxJsxTextElement } from "mdast-util-mdx-jsx";
import { SKIP, visit } from "unist-util-visit";
import { getVisual, isCoverId, isVisualId } from "@/visuals/registry";

// The rules for <Visual> in the MDX (docs/ARCHITECTURE.md, section 5).
// TypeScript cannot read .mdx files, so for them "fails to compile" means
// "fails the build": checkVisuals finds the problems, remarkVisuals throws.

type JsxElement = MdxJsxFlowElement | MdxJsxTextElement;

function isJsx(node: Nodes): node is JsxElement {
  return node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement";
}

type Attribute =
  | { kind: "missing" }
  | { kind: "literal"; value: string }
  | { kind: "boolean" }
  | { kind: "expression" };

function attribute(element: JsxElement, name: string): Attribute {
  const found = element.attributes.find(
    (attr) => attr.type === "mdxJsxAttribute" && attr.name === name,
  );
  if (!found || found.type !== "mdxJsxAttribute") return { kind: "missing" };
  if (found.value === null || found.value === undefined)
    return { kind: "boolean" };
  if (typeof found.value === "string")
    return { kind: "literal", value: found.value };
  return { kind: "expression" };
}

function literalOr(attr: Attribute, fallback: string): string {
  return attr.kind === "literal" ? attr.value : fallback;
}

// Just the shape of the estree node MDX attaches to `alts={{ … }}`: an
// object of string literals, read without running it.
type EstreeNode = {
  type: string;
  value?: unknown;
  key?: EstreeNode;
  computed?: boolean;
  properties?: EstreeNode[];
  expression?: EstreeNode;
};

/**
 * A gallery's alts, by key, when `alts` is a literal object of literal
 * strings ({{ "01": "…" }}). Anything else (missing, a variable, a
 * computed key, a value that is not text) is `undefined`.
 */
function literalAlts(element: JsxElement): Record<string, string> | undefined {
  const found = element.attributes.find(
    (attr) => attr.type === "mdxJsxAttribute" && attr.name === "alts",
  );
  if (!found || found.type !== "mdxJsxAttribute") return undefined;
  if (typeof found.value !== "object" || found.value === null) return undefined;
  const program = found.value.data?.estree as
    { body?: EstreeNode[] } | undefined;
  const object = program?.body?.[0]?.expression;
  if (object?.type !== "ObjectExpression" || !object.properties)
    return undefined;
  const alts: Record<string, string> = {};
  for (const property of object.properties) {
    const key = property.key;
    const value = property.value as EstreeNode | undefined;
    if (property.type !== "Property" || property.computed) return undefined;
    const name =
      key?.type === "Literal" && typeof key.value === "string"
        ? key.value
        : undefined;
    if (name === undefined) return undefined;
    if (value?.type !== "Literal" || typeof value.value !== "string")
      return undefined;
    alts[name] = value.value;
  }
  return alts;
}

function textOf(node: Nodes): string {
  if ("value" in node && typeof node.value === "string") return node.value;
  if ("children" in node) return node.children.map(textOf).join("");
  return "";
}

/**
 * Every problem with the <Visual> elements and images of one MDX file, as
 * "file:line: what is wrong and what to do", in Spanish like the other
 * content errors, plus the ids it saw. Pure: content:check reuses it
 * without compiling.
 */
export function checkVisuals(
  tree: Root,
  file: string,
): { problems: string[]; ids: string[] } {
  const problems: string[] = [];
  const ids: string[] = [];
  const at = (node: Nodes) => `${file}:${node.position?.start.line ?? "?"}`;

  visit(tree, (node: Nodes) => {
    if (isJsx(node) && node.name === "Visual") {
      const id = attribute(node, "id");
      if (id.kind === "literal") ids.push(id.value);
      problems.push(...checkVisual(node, at));
      // Notes are not visited: images inside them are allowed.
      return SKIP;
    }

    const image =
      node.type === "image"
        ? node.url
        : isJsx(node) && node.name === "img"
          ? literalOr(attribute(node, "src"), "")
          : undefined;
    if (image !== undefined) {
      problems.push(
        `${at(node)}: imagen "${image}" fuera de un <Visual>. Las imágenes del sitio pasan por el registro: agrega una entrada en visuals/registry.ts y usa <Visual id="…">.`,
      );
    }
  });

  return { problems, ids };
}

function checkVisual(element: JsxElement, at: (node: Nodes) => string) {
  const problems: string[] = [];
  const id = attribute(element, "id");

  if (id.kind !== "literal") {
    problems.push(
      `${at(element)}: <Visual> necesita el id como texto literal (id="…"), no una expresión ni vacío.`,
    );
    return problems;
  }

  const label = `<Visual id="${id.value}">`;

  if (!isVisualId(id.value)) {
    problems.push(
      `${at(element)}: ${label}: el id no está en visuals/registry.ts. Agrégalo ahí o corrige el id en el MDX.`,
    );
  } else if (isCoverId(id.value)) {
    problems.push(
      `${at(element)}: ${label}: las portadas las pinta la página de caso, no el MDX. Quita este <Visual> y pon su texto alternativo en coverAlt, en el frontmatter.`,
    );
  } else {
    const entry = getVisual(id.value);
    const decorative = attribute(element, "decorative").kind !== "missing";
    const alt = attribute(element, "alt");
    const alts = attribute(element, "alts");
    const needsAlt = entry.source && entry.kind !== "gallery" && !decorative;
    if (entry.kind === "gallery") {
      problems.push(...checkGalleryAlts(element, label, at, entry.source));
    } else if (alts.kind !== "missing") {
      problems.push(
        `${at(element)}: ${label}: alts={{ … }} es solo para una galería. Esta pieza lleva un alt="…".`,
      );
    }
    if (alt.kind === "expression") {
      problems.push(
        `${at(element)}: ${label}: el alt es copy y va como texto literal (alt="…"), no como expresión.`,
      );
    } else if (needsAlt && !(alt.kind === "literal" && alt.value.trim())) {
      problems.push(
        `${at(element)}: ${label}: la pieza ya tiene source; agrega alt="…" en el MDX de este idioma.`,
      );
    }
  }

  // A heading in a note would enter the section index in development but
  // not in production, where the notes are removed.
  visit(element, "heading", (heading) => {
    problems.push(
      `${at(heading)}: ${label}: la nota tiene un encabezado ("${"#".repeat(heading.depth)} ${textOf(heading)}"). Las notas no llevan encabezados: usa negrita.`,
    );
  });

  return problems;
}

/**
 * A gallery takes one alt per photo, by key, in `alts={{ "01": "…" }}`:
 * a literal object, so it can be read without running the MDX. Every key
 * with an image needs a non-empty alt, and no alt may name a key the
 * registry does not have.
 */
function checkGalleryAlts(
  element: JsxElement,
  label: string,
  at: (node: Nodes) => string,
  photos: readonly { key: string }[] | undefined,
): string[] {
  const problems: string[] = [];
  if (attribute(element, "alt").kind !== "missing") {
    problems.push(
      `${at(element)}: ${label}: una galería no lleva alt="…": cada foto lleva el suyo en alts={{ "01": "…" }}.`,
    );
  }
  if (!photos) return problems;
  const attr = attribute(element, "alts");
  const alts = literalAlts(element);
  if (attr.kind === "missing") {
    problems.push(
      `${at(element)}: ${label}: la galería ya tiene fotos; agrega alts={{ "clave": "…" }} con un alt por foto en el MDX de este idioma.`,
    );
    return problems;
  }
  if (!alts) {
    problems.push(
      `${at(element)}: ${label}: alts tiene que ser un objeto de textos literales, como alts={{ "01": "…", "02": "…" }}: claves y alts entre comillas, sin variables.`,
    );
    return problems;
  }
  const keys = new Set(photos.map(({ key }) => key));
  for (const { key } of photos) {
    if (!alts[key]?.trim()) {
      problems.push(
        `${at(element)}: ${label}: falta el alt de la foto "${key}". Agrégalo en alts, en el MDX de este idioma.`,
      );
    }
  }
  for (const key of Object.keys(alts)) {
    if (!keys.has(key)) {
      problems.push(
        `${at(element)}: ${label}: alts tiene la clave "${key}", que no está en visuals/registry.ts. Corrige la clave o agrega la foto al registro.`,
      );
    }
  }
  return problems;
}

/**
 * Fails the build on any problem from checkVisuals, and in production
 * removes the production notes (the children of every <Visual>), so they
 * never reach the compiled code, the HTML or the RSC payload.
 */
export function remarkVisuals({ production }: { production: boolean }) {
  return (tree: Root, file: { path?: string }) => {
    const { problems } = checkVisuals(tree, file.path ?? "MDX");
    if (problems.length > 0) {
      throw new Error(
        `Hay problemas con las piezas visuales:\n- ${problems.join("\n- ")}`,
      );
    }

    if (production) {
      visit(tree, (node: Nodes) => {
        if (isJsx(node) && node.name === "Visual") {
          node.children = [];
          return SKIP;
        }
      });
    }
  };
}
