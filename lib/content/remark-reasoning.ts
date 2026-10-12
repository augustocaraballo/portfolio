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

/** The name that makes its items one exclusive group: one open at a time. */
const groupName = "reasoning";

type Block = RootContent;

/** An mdast node that remark-rehype turns into the element named by hName. */
const element = (
  hName: string,
  hProperties: Record<string, unknown>,
  children: unknown[],
) =>
  ({
    type: "reasoningElement",
    data: { hName, hProperties },
    children,
  }) as unknown as Block;

/**
 * One item: its ### becomes the <summary> (text only: a heading inside a
 * summary is flattened by several screen readers, which announce the
 * summary as a button), with a mark the CSS draws as + or −, hidden from
 * screen readers (the summary announces its own state). Its paragraphs go
 * in a <div> below. The first item starts open.
 */
function item(heading: Block, texts: Block[], open: boolean): Block {
  const label = "children" in heading ? heading.children : [];
  return element(
    "details",
    { name: groupName, open, dataSection: reasoningSection },
    [
      element("summary", {}, [
        ...label,
        element(
          "span",
          { className: ["reasoning-mark"], ariaHidden: "true" },
          [],
        ),
      ]),
      element("div", { className: ["reasoning-text"] }, texts),
    ],
  );
}

/**
 * <Reasoning> in the MDX marks the case's "how I thought about it": a ##
 * and one ### per item, each followed by its text. It is recognised by this
 * mark, never by its text. Here it becomes an exclusive accordion of native
 * <details> sharing one name: the browser keeps one open at a time, with no
 * JavaScript, and the text stays in the HTML. The ## stays a direct child of
 * the body (the case's grid and the section index need it), and every block
 * is tagged with data-section="reasoning".
 */
export function remarkReasoning() {
  return (tree: Root) => {
    visit(tree, (node: Nodes, index, parent) => {
      if (!isReasoning(node) || !parent || index === undefined) return;

      const [title, ...rest] = (node as { children: Block[] }).children;
      const blocks: Block[] = [];
      let heading: Block | undefined;
      let texts: Block[] = [];
      const close = () => {
        if (heading) blocks.push(item(heading, texts, blocks.length === 0));
      };
      for (const block of rest) {
        if (block.type === "heading" && block.depth === 3) {
          close();
          heading = block;
          texts = [];
        } else {
          texts.push(block);
        }
      }
      close();

      title.data = {
        ...title.data,
        hProperties: {
          ...title.data?.hProperties,
          dataSection: reasoningSection,
        },
      };
      parent.children.splice(
        index,
        1,
        ...([title, ...blocks] as typeof parent.children),
      );
      return [SKIP, index + 1 + blocks.length];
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
