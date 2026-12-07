import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Read-only reference copy of the old site
    "legacy/**",
    // Output of a local `netlify build` / `netlify deploy`
    ".netlify/**",
    // Local story drafts and brand tooling (gitignored)
    "design/stories-res/**",
  ]),
]);

export default eslintConfig;
