// npm run content:check — checks content/ without a full build
// (docs/ARCHITECTURE.md, sections 4 and 5). Fails only on errors; warnings
// are listed but never fail. Every rule comes from the code the build uses.

import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { createProcessor } from "@mdx-js/mdx";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import { home as enHome } from "@/content/en/home";
import { ui as enUi } from "@/content/en/ui";
import { home as esHome } from "@/content/es/home";
import { ui as esUi } from "@/content/es/ui";
import { locales } from "@/content/locales";
import { isPending, PENDING_PREFIX } from "@/content/pending";
import { readFrontmatter } from "@/lib/content/compile";
import { layoutTokens } from "@/components/visual/sizes";
import { checkParts } from "@/lib/content/remark-part";
import { checkReasoning } from "@/lib/content/remark-reasoning";
import { checkVisuals } from "@/lib/content/remark-visuals";
import { validateContent } from "@/lib/content/validate";
import { committedOverrides } from "@/lib/review-overrides";
import { caseFrontmatter } from "@/lib/content/schemas";
import { allLocalized } from "@/visuals/localized";
import { isCoverId, isVisualId, registry } from "@/visuals/registry";
import type { VisualEntry } from "@/visuals/types";
import { budgetWarnings, videoFacts, videoFiles } from "@/visuals/video-budget";

const errors: string[] = [];
const warnings: string[] = [];

/** Every non-empty MDX file in content/, as a path from the project root. */
async function mdxFiles(): Promise<{ file: string; source: string }[]> {
  const found: { file: string; source: string }[] = [];
  for (const lang of locales) {
    for (const dir of [`content/${lang}`, `content/${lang}/cases`]) {
      const names = await readdir(dir).catch(() => [] as string[]);
      for (const name of names.filter((n) => n.endsWith(".mdx")).sort()) {
        const file = path.join(dir, name);
        const source = await readFile(file, "utf8");
        // An empty translation falls back to Spanish: nothing to check.
        if (source.trim() !== "") found.push({ file, source });
      }
    }
  }
  return found;
}

// 1. Routes and content match.
errors.push(...(await validateContent()));

// 2. <Visual> elements, images and the <Reasoning> and <Part> marks, parsed (not
// compiled) like the build does.
const processor = createProcessor({
  remarkPlugins: [remarkFrontmatter, remarkGfm],
});
const usedIds = new Set<string>();
const files = await mdxFiles();
for (const { file, source } of files) {
  try {
    const tree = processor.parse({ value: source, path: file });
    const { problems, ids } = checkVisuals(tree, file);
    errors.push(...problems);
    errors.push(...checkReasoning(tree, file));
    errors.push(...checkParts(tree, file));
    ids.forEach((id) => usedIds.add(id));
  } catch (error) {
    errors.push(
      `${file}: el MDX no se puede leer (${(error as Error).message}). Revisa la sintaxis cerca de esa línea.`,
    );
  }
}

// 3. Review overrides stay at their normal value in the repo.
for (const override of committedOverrides()) {
  errors.push(
    `content/site.ts: ${override} Los overrides de revisión solo se cambian en local, sin commitear.`,
  );
}

// 4. Registry entries no MDX uses.
// Covers are drawn by the case page (caseCovers), never by an MDX.
for (const id of Object.keys(registry)) {
  if (isVisualId(id) && isCoverId(id)) continue;
  if (!usedIds.has(id)) {
    warnings.push(
      `visuals/registry.ts: "${id}" no la usa ningún MDX. Úsala en un <Visual> o borra la entrada.`,
    );
  }
}

// 5. Case frontmatter against its schema (coverAlt once a cover has a
// source, among others), and cases without description (the About has none
// on purpose).
for (const { file, source } of files.filter((f) =>
  f.file.includes("/cases/"),
)) {
  try {
    const data = readFrontmatter(source) as { description?: unknown };
    const parsed = caseFrontmatter.safeParse(data);
    if (!parsed.success) {
      errors.push(
        ...parsed.error.issues.map(
          (issue) => `${file}: ${issue.path.join(".")}: ${issue.message}`,
        ),
      );
    }
    if (!data?.description) {
      warnings.push(
        `${file}: el caso no tiene description. Escríbela en el frontmatter; sin ella, la página sale sin description para buscadores y Open Graph.`,
      );
    }
  } catch {
    // validateContent already reports an unreadable frontmatter.
  }
}

// 6. Pending interface and home texts, with the line of each pending() call.
function pendingValues(value: unknown): string[] {
  if (typeof value === "string") return isPending(value) ? [value] : [];
  if (Array.isArray(value)) return value.flatMap(pendingValues);
  if (value && typeof value === "object")
    return Object.values(value).flatMap(pendingValues);
  return [];
}

const texts = [
  { file: "content/es/ui.ts", values: esUi },
  { file: "content/en/ui.ts", values: enUi },
  { file: "content/es/home.ts", values: esHome },
  { file: "content/en/home.ts", values: enHome },
];
for (const { file, values } of texts) {
  const lines = (await readFile(file, "utf8")).split("\n");
  for (const value of pendingValues(values)) {
    const note = value.slice(PENDING_PREFIX.length, -1);
    const line = lines.findIndex((l) => l.includes(note)) + 1;
    warnings.push(
      `${file}${line > 0 ? `:${line}` : ""}: texto pendiente ("${note}"). Escríbelo en un commit content:.`,
    );
  }
}

// 7. The layout tokens components/visual/sizes.ts copies for `sizes` still
// match app/globals.css, so the images never get out of step with the layout.
const css = await readFile("app/globals.css", "utf8");
for (const [token, value] of Object.entries(layoutTokens)) {
  const declared = new RegExp(`^\\s*${token}:\\s*([^;]+);`, "m").exec(css)?.[1];
  if (declared === undefined) {
    errors.push(
      `components/visual/sizes.ts: ${token} ya no está en app/globals.css. Quítalo de layoutTokens o corrige el nombre.`,
    );
  } else if (declared.replace(/\s+/g, " ").trim() !== value) {
    errors.push(
      `components/visual/sizes.ts: ${token} vale "${value}", pero en app/globals.css vale "${declared.trim()}". Copia el valor de globals.css en layoutTokens.`,
    );
  }
}

// 8. Each video against its budget (section 9), the phone version and a
// cover's dark version too; a cover may be wider. Over it is a warning; a missing file is an error.
for (const [id, entry] of Object.entries(registry) as [string, VisualEntry][]) {
  if (entry.kind !== "video" || !entry.source) continue;
  const cover = isVisualId(id) && isCoverId(id);
  const sources = [entry.source, entry.mobile?.source].flatMap((source) =>
    source ? allLocalized(source) : [],
  );
  for (const mp4 of sources.flatMap(videoFiles)) {
    try {
      warnings.push(
        ...budgetWarnings(mp4, videoFacts(mp4), { cover }).map(
          (warning) => `visuals/registry.ts: "${id}": ${warning}`,
        ),
      );
    } catch (error) {
      errors.push(
        `visuals/registry.ts: "${id}": no puedo leer public${mp4} (${(error as Error).message}).`,
      );
    }
  }
}

// Errors first, then warnings, then a summary.
const section = (title: string, items: string[]) =>
  items.length > 0
    ? `${title} (${items.length})\n- ${items.join("\n- ")}\n`
    : "";

const failed = errors.length > 0;
console.log(
  [
    section("Errores", errors),
    section("Avisos", warnings),
    `Resumen: ${errors.length} ${errors.length === 1 ? "error" : "errores"}, ${warnings.length} ${warnings.length === 1 ? "aviso" : "avisos"}. content:check ${failed ? "falla" : "pasa"}.`,
  ]
    .filter(Boolean)
    .join("\n"),
);
process.exitCode = failed ? 1 : 0;
