import type { Nodes, Root, RootContent } from "mdast";
import { SKIP, visit } from "unist-util-visit";

/**
 * The value every block of the reasoning section carries as data-section,
 * for globals.css. It names what the section is, not its heading, so the
 * style holds in any language and whatever the heading says.
 */
const reasoningSection = "reasoning";

/** Its items, in order: the challenge, the approach and the insight. */
const itemCount = 3;

const isReasoning = (node: Nodes) =>
  node.type === "mdxJsxFlowElement" && node.name === "Reasoning";

/**
 * <Reasoning> in the MDX marks the case's "how I thought about it": a ##
 * and one ### per item, each followed by its text. It is recognised by this
 * mark, never by its text. The mark is unwrapped here: its blocks become
 * the body's own children again (the case's grid and the section index need
 * the ## as a direct child), each one tagged with data-section="reasoning".
 */
export function remarkReasoning() {
  return (tree: Root) => {
    visit(tree, (node: Nodes, index, parent) => {
      if (!isReasoning(node) || !parent || index === undefined) return;

      const blocks = (node as { children: RootContent[] }).children;
      for (const block of blocks) {
        block.data = {
          ...block.data,
          hProperties: {
            ...block.data?.hProperties,
            dataSection: reasoningSection,
          },
        };
      }
      parent.children.splice(index, 1, ...(blocks as typeof parent.children));
      // Visit the unwrapped blocks too: they now sit at this index.
      return [SKIP, index];
    });
  };
}

/**
 * The shape <Reasoning> must have, for content:check: its ## first, then
 * exactly three ###, each followed by at least one paragraph, and nothing
 * else. No bold: the block reads as plain text.
 */
export function checkReasoning(tree: Root, file: string): string[] {
  const problems: string[] = [];
  const at = (node: Nodes) => `${file}:${node.position?.start.line ?? "?"}`;

  visit(tree, (node: Nodes) => {
    if (!isReasoning(node)) return;
    const blocks = (node as { children: RootContent[] }).children;
    const [title] = blocks;
    const titled = title?.type === "heading" && title.depth === 2;
    const rest = titled ? blocks.slice(1) : blocks;

    if (!titled) {
      problems.push(
        `${at(node)}: <Reasoning> empieza con su ## (por ejemplo, "## Cómo lo pensé").`,
      );
    }

    let items = 0;
    let textsInItem = 0;
    for (const block of rest) {
      if (block.type === "heading" && block.depth === 3) {
        if (items > 0 && textsInItem === 0) {
          problems.push(
            `${at(block)}: cada ### de <Reasoning> lleva al menos un párrafo debajo.`,
          );
        }
        items += 1;
        textsInItem = 0;
      } else if (block.type === "paragraph" && items > 0) {
        textsInItem += 1;
      } else {
        problems.push(
          `${at(block)}: dentro de <Reasoning> solo van el ##, los ### y sus párrafos.`,
        );
      }
    }
    if (items > 0 && textsInItem === 0) {
      problems.push(
        `${at(node)}: cada ### de <Reasoning> lleva al menos un párrafo debajo.`,
      );
    }
    if (items !== itemCount) {
      problems.push(
        `${at(node)}: <Reasoning> lleva exactamente ${itemCount} ### (El reto, Qué hice y Qué descubrimos); tiene ${items}.`,
      );
    }

    visit(node, "strong", (strong) => {
      problems.push(
        `${at(strong)}: <Reasoning> no lleva negritas; el bloque se lee como texto corrido.`,
      );
    });
    return SKIP;
  });
  return problems;
}
