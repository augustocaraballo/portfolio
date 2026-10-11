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
    // A gallery's alts go by key, checked when the gallery is built.
    const needsAlt = entry.source && entry.kind !== "gallery" && !decorative;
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
