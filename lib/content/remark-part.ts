import type { Nodes, Root, RootContent } from "mdast";
import type { MdxJsxFlowElement } from "mdast-util-mdx-jsx";
import { SKIP, visit } from "unist-util-visit";
import { slugify } from "./rehype-section-index";

const isPart = (node: Nodes): node is MdxJsxFlowElement =>
  node.type === "mdxJsxFlowElement" && node.name === "Part";

/** The label attribute, when it is a non-empty literal string. */
function labelOf(node: MdxJsxFlowElement): string | undefined {
  const found = node.attributes.find(
    (attr) => attr.type === "mdxJsxAttribute" && attr.name === "label",
  );
  if (!found || typeof found.value !== "string") return undefined;
  return found.value.trim() || undefined;
}

/** The id of a part's label, which names its <section>. */
export const partLabelId = (label: string) => `part-${slugify(label)}`;

/** An mdast node that remark-rehype turns into the element named by hName. */
const element = (
  hName: string,
  hProperties: Record<string, unknown>,
  children: unknown[],
) =>
  ({
    type: "partElement",
    data: { hName, hProperties },
    children,
  }) as unknown as RootContent;

/**
 * <Part label="…"> in the MDX groups the case's ## into the big turns of
 * its story. Each case writes its own labels, to read on into the ## below
 * them. The label is copy, so it lives in the MDX and changes by language. Here the part becomes a
 * <section class="case-part" data-part> named by its label (a <p> with an
 * id, first inside it, and aria-labelledby). globals.css gives the section
 * display: contents, so for the case's grid its ## stay direct children of
 * the body; rehypeSectionIndex reads the section to group the index.
 */
export function remarkPart() {
  return (tree: Root) => {
    visit(tree, (node: Nodes, index, parent) => {
      if (!isPart(node) || !parent || index === undefined) return;
      const label = labelOf(node) ?? "";
      const id = partLabelId(label);
      parent.children[index] = element(
        "section",
        { className: ["case-part"], dataPart: "", ariaLabelledBy: id },
        [
          element("p", { className: ["case-part-label"], id }, [
            { type: "text", value: label },
          ]),
          ...node.children,
        ],
      ) as (typeof parent.children)[number];
      return SKIP;
    });
  };
}

/**
 * The shape <Part> must have, for content:check: a label, a ## as its first
 * block (the label sits right above it) and no <Part> inside another.
 */
export function checkParts(tree: Root, file: string): string[] {
  const problems: string[] = [];
  const at = (node: Nodes) => `${file}:${node.position?.start.line ?? "?"}`;

  visit(tree, (node: Nodes) => {
    if (!isPart(node)) return;
    if (labelOf(node) === undefined) {
      problems.push(
        `${at(node)}: <Part> lleva su rótulo en label (por ejemplo, <Part label="Rótulo de la parte">).`,
      );
    }
    const [first] = node.children;
    if (!(first?.type === "heading" && first.depth === 2)) {
      problems.push(
        `${at(node)}: <Part> empieza con un ##: su rótulo va justo encima de ese título.`,
      );
    }
    visit(node, (inner: Nodes) => {
      if (inner !== node && isPart(inner)) {
        problems.push(`${at(inner)}: un <Part> no va dentro de otro <Part>.`);
      }
    });
    return SKIP;
  });
  return problems;
}
