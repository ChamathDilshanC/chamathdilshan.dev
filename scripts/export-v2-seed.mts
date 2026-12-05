/**
 * @file export-v2-seed.mts
 * @description Writes the editorial fixtures as the backend's default content
 * for the `v2.*` CMS sections, so a fresh database renders and edits the same
 * pages the fixtures do.
 *
 * Usage:
 *   npm run export:seed:v2 -- <path-to-backend>/app/seed/v2.json
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { registerHooks } from "node:module";

// The fixtures import each other without extensions (bundler style).
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith(".") && !/\.[a-z]+$/.test(specifier)) {
      try {
        return next(`${specifier}.ts`, context);
      } catch {
        return next(specifier, context);
      }
    }
    return next(specifier, context);
  },
});

const { editorialFallback } = await import("../content/fixtures/editorial.ts");
const { toSections } = await import("../content/mappers/sections.ts");

const out = resolve(process.argv[2] ?? "../api.chamathdilshan.dev/app/seed/v2.json");
const sections = toSections(editorialFallback);
writeFileSync(out, `${JSON.stringify({ sections }, null, 2)}\n`, "utf8");
console.log(`wrote ${Object.keys(sections).length} sections to ${out}`);
