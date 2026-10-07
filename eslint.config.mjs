import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Platform boundary: only app/ and lib/platform/ may import from Next.
  // Everything else stays portable (see docs/ARCHITECTURE.md, section 6).
  {
    files: ["**/*.{js,jsx,mjs,ts,tsx}"],
    ignores: ["app/**", "lib/platform/**", "next.config.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "next",
              message: "Import Next only in app/ or lib/platform/.",
            },
          ],
          patterns: [
            {
              group: ["next/*", "@next/*"],
              message:
                "Import Next only in app/ or lib/platform/; use an adapter from lib/platform/.",
            },
          ],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Agent tooling (Impeccable skills and caches): third-party code, not ours.
    ".agents/**",
    ".claude/**",
    ".cursor/**",
    ".codex/**",
    ".impeccable/**",
  ]),
]);

export default eslintConfig;
