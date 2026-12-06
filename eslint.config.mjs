/**
 * @file eslint.config.mjs
 * @description ESLint flat config: Next.js core-web-vitals + TypeScript
 *              rules, with a scoped relaxation for the ported page
 *              markup (see the override below).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Pixel-faithful markup ported from the original pages: images keep
    // their original <img> sizing attributes, which the layout CSS depends
    // on (CMS images are served by Cloudinary) – next/image would change
    // the box model. Internal links
    // use next/link everywhere, so that rule stays on.
    files: ["src/components/sections/**/variants/*.tsx", "src/components/pages/**/*.tsx", "src/components/layout/**/*Markup.tsx"],
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Vendored third-party script, served as-is (see src/lib/christmas.ts).
    "public/seasonal/**",
  ]),
]);

export default eslintConfig;
