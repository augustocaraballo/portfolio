import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { z } from "zod";
import { fallbackLocale, type Locale } from "@/content/locales";
import { caseIds, type CaseId } from "@/content/routes";
import { compileMdx, readFrontmatter, type MDXContent } from "./compile";
import {
  aboutFrontmatter,
  caseFrontmatter,
  type AboutFrontmatter,
  type CaseFrontmatter,
} from "./schemas";

type Source = {
  /** Path relative to the project root, for error messages. */
  file: string;
  source: string;
  /** The language the content really came from (see docs/ARCHITECTURE.md, section 3). */
  contentLang: Locale;
};

export type Page<F> = {
  frontmatter: F;
  Content: MDXContent;
  contentLang: Locale;
};

/**
 * Reads content/<lang>/<name>.mdx. A missing or empty file counts as an
 * untranslated page and falls back to Spanish.
 */
const readSource = cache(
  async (lang: Locale, name: string): Promise<Source> => {
    const file = `content/${lang}/${name}.mdx`;
    const source = await readFile(path.join(process.cwd(), file), "utf8").catch(
      (error: NodeJS.ErrnoException) => {
        if (error.code === "ENOENT") return "";
        throw error;
      },
    );

    if (source.trim() !== "") return { file, source, contentLang: lang };
    if (lang === fallbackLocale)
      throw new Error(`${file}: no existe o está vacío.`);
    return readSource(fallbackLocale, name);
  },
);

function parseFrontmatter<T extends z.ZodType>(
  schema: T,
  { file, source }: Source,
): z.infer<T> {
  let data: unknown;
  try {
    data = readFrontmatter(source);
  } catch (error) {
    throw new Error(`${file}: ${(error as Error).message}`);
  }

  const result = schema.safeParse(data);
  if (!result.success)
    throw new Error(`${file}:\n${z.prettifyError(result.error)}`);
  return result.data;
}

export const getCase = cache(
  async (lang: Locale, id: CaseId): Promise<Page<CaseFrontmatter>> => {
    const source = await readSource(lang, `cases/${id}`);
    return {
      frontmatter: parseFrontmatter(caseFrontmatter, source),
      Content: await compileMdx(source.source, source.file),
      contentLang: source.contentLang,
    };
  },
);

/** Frontmatter of every case, by `order`, without compiling their bodies. */
export const getCases = cache(async (lang: Locale) => {
  const cases = await Promise.all(
    caseIds.map(async (id) => {
      const source = await readSource(lang, `cases/${id}`);
      return {
        frontmatter: parseFrontmatter(caseFrontmatter, source),
        contentLang: source.contentLang,
      };
    }),
  );
  return cases.sort((a, b) => a.frontmatter.order - b.frontmatter.order);
});

export const getAbout = cache(
  async (lang: Locale): Promise<Page<AboutFrontmatter>> => {
    const source = await readSource(lang, "about");
    return {
      frontmatter: parseFrontmatter(aboutFrontmatter, source),
      Content: await compileMdx(source.source, source.file),
      contentLang: source.contentLang,
    };
  },
);
