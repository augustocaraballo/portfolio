import type { Element, ElementContent, Nodes, Root } from "hast";
import { visit } from "unist-util-visit";

const isElement = (node: Nodes, tag?: string): node is Element =>
  node.type === "element" && (!tag || node.tagName === tag);

function textOf(node: Nodes): string {
  if (node.type === "text") return node.value;
  if ("children" in node) return node.children.map(textOf).join("");
  return "";
}

const rowsOf = (section: Element) =>
  section.children.filter((child) => isElement(child, "tr"));

const cellsOf = (row: Element) =>
  row.children.filter(
    (child): child is Element =>
      isElement(child, "th") || isElement(child, "td"),
  );

/** A column label is a word or a few ("Qué hice yo"), never a sentence. */
const maxLabelWords = 4;

/**
 * A column label is a short plain word or two. A header cell with emphasis, a
 * line break or a sentence is content, so that "header" row is really the
 * first row of a table whose labels run down its first column (the "El reto"
 * table).
 */
function headerIsContent(head: Element): boolean {
  let content = rowsOf(head)
    .flatMap(cellsOf)
    .some((cell) => textOf(cell).trim().split(/\s+/).length > maxLabelWords);
  visit(head, (node) => {
    if (isElement(node as Nodes, "strong")) content = true;
    // <br /> written in the MDX arrives as JSX, not as an element.
    if (
      node.type === "mdxJsxTextElement" &&
      "name" in node &&
      node.name === "br"
    )
      content = true;
  });
  return content;
}

const toCell = (cell: Element, tagName: "th" | "td"): Element => ({
  ...cell,
  tagName,
  properties: { ...cell.properties },
});

/**
 * Labels every cell with what it is, so that on narrow screens a table can
 * stack into label/value pairs (CSS reads data-label) without losing either
 * its labels or its table semantics. The text never changes.
 *
 * - Labels on top: each td gets data-label from its column's th.
 * - Labels down the first column: the header row moves into the body, and the
 *   first cell of every row becomes <th scope="row">.
 *
 * Explicit roles keep screen readers announcing a table even when CSS changes
 * its display, which otherwise drops the semantics in some browsers.
 */
export function rehypeTableLabels() {
  return (tree: Root) => {
    visit(tree, "element", (table: Element) => {
      if (table.tagName !== "table") return;
      const head = table.children.find((child) => isElement(child, "thead"));
      const body = table.children.find((child) => isElement(child, "tbody"));
      if (!head || !isElement(head) || !body || !isElement(body)) return;

      table.properties.role = "table";

      if (headerIsContent(head)) {
        table.properties.dataLabels = "rows";
        const rows = [...rowsOf(head), ...rowsOf(body)].map((row) => ({
          ...row,
          properties: { ...row.properties, role: "row" },
          children: cellsOf(row).map((cell, index): ElementContent => {
            const out = toCell(cell, index === 0 ? "th" : "td");
            out.properties.role = index === 0 ? "rowheader" : "cell";
            if (index === 0) out.properties.scope = "row";
            return out;
          }),
        }));
        body.properties.role = "rowgroup";
        body.children = rows;
        table.children = table.children.filter((child) => child !== head);
        return;
      }

      table.properties.dataLabels = "columns";
      const labels = rowsOf(head)
        .flatMap(cellsOf)
        .map((cell) => textOf(cell).trim());
      head.properties.role = "rowgroup";
      body.properties.role = "rowgroup";
      for (const row of [...rowsOf(head), ...rowsOf(body)]) {
        row.properties.role = "row";
      }
      for (const cell of rowsOf(head).flatMap(cellsOf)) {
        cell.properties.role = "columnheader";
      }
      for (const row of rowsOf(body)) {
        cellsOf(row).forEach((cell, index) => {
          cell.properties.role = "cell";
          if (labels[index]) cell.properties.dataLabel = labels[index];
        });
      }
    });
  };
}
