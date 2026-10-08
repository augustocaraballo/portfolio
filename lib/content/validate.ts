import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fallbackLocale, locales, type Locale } from "@/content/locales";
import { routes as siteRoutes } from "@/content/routes";
import { readFrontmatter } from "./compile";

/** The shape of content/routes.ts, loose enough to test with other routes. */
type RouteMap = {
  about: Record<Locale, string>;
  cases: Record<string, Record<Locale, string>>;
};

type Options = { root?: string; routes?: RouteMap };

const defaultRoot = path.join(process.cwd(), "content");

/** .mdx names in a folder; a missing folder has none. */
async function listMdx(dir: string): Promise<string[]> {
  const entries = await readdir(dir).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  return entries.filter((name) => name.endsWith(".mdx")).sort();
}

async function readText(file: string): Promise<string> {
  return readFile(file, "utf8").catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return "";
    throw error;
  });
}

/**
 * Crosses content/routes.ts with the files in content/ and returns every
 * mismatch, in Spanish, as "file, id, what to do" (docs/ARCHITECTURE.md,
 * section 4). An empty list means they match. A missing or empty English
 * file is not a problem: it falls back to Spanish.
 */
export async function validateContent({
  root = defaultRoot,
  routes = siteRoutes,
}: Options = {}): Promise<string[]> {
  const problems: string[] = [];
  const label = path.basename(root);
  // root is a parameter, so Turbopack cannot tell which folder it is and would
  // ship the whole project with the server code. load.ts already declares
  // content/, and pages are static, so nothing here needs tracing.
  const at = (...parts: string[]) =>
    path.join(/*turbopackIgnore: true*/ root, ...parts);
  const caseIds = Object.keys(routes.cases);

  for (const lang of locales) {
    // Top-level pages (only the About today) and cases, each with its valid ids.
    const folders = [
      { dir: lang, validIds: ["about"] },
      { dir: path.join(lang, "cases"), validIds: caseIds },
    ];

    for (const { dir, validIds } of folders) {
      for (const name of await listMdx(at(dir))) {
        const file = path.join(label, dir, name);
        const expectedId = name.slice(0, -".mdx".length);
        const source = await readText(at(dir, name));
        // Empty files are rule 2's business in Spanish and a fallback in English.
        if (source.trim() === "") continue;

        let id: unknown;
        try {
          id = (readFrontmatter(source) as { id?: unknown } | null)?.id;
        } catch (error) {
          problems.push(
            `${file}: el frontmatter no se puede leer (${(error as Error).message}). Revisa el bloque --- del principio.`,
          );
          continue;
        }

        if (typeof id !== "string") {
          problems.push(
            `${file}: falta el campo id en el frontmatter. Agrega id: ${expectedId}.`,
          );
          continue;
        }
        if (!validIds.includes(id)) {
          problems.push(
            `${file}: el id "${id}" no está en content/routes.ts. Agrégalo ahí con sus slugs.`,
          );
        }
        if (id !== expectedId) {
          problems.push(
            `${file} declara id "${id}". El id tiene que ser igual al nombre del archivo: cámbialo a "${expectedId}" o renombra el archivo.`,
          );
        }
      }
    }
  }

  // Every page in routes.ts needs its Spanish original.
  const pages = [
    { id: "about", file: path.join(fallbackLocale, "about.mdx") },
    ...caseIds.map((id) => ({
      id,
      file: path.join(fallbackLocale, "cases", `${id}.mdx`),
    })),
  ];
  for (const { id, file } of pages) {
    if ((await readText(at(file))).trim() === "") {
      problems.push(
        `content/routes.ts: "${id}" no tiene ${path.join(label, file)} (falta o está vacío). Escríbelo, o quita "${id}" de content/routes.ts.`,
      );
    }
  }

  // Case slugs share /[lang]/work/, so they must be unique per language.
  for (const lang of locales) {
    const bySlug = new Map<string, string[]>();
    for (const id of caseIds) {
      const slug = routes.cases[id][lang];
      bySlug.set(slug, [...(bySlug.get(slug) ?? []), id]);
    }
    for (const [slug, ids] of bySlug) {
      if (ids.length > 1) {
        problems.push(
          `content/routes.ts: el slug "${slug}" está repetido en ${lang} (${ids.join(", ")}). Dale a cada caso un slug propio en ese idioma.`,
        );
      }
    }
  }

  return problems;
}
