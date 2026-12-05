/**
 * @file fonts.ts
 * @description Self-hosted display fonts used by single pages of the public
 *              site (loaded through `next/font`, so no request goes to Google
 *              at runtime).
 * @author ChamathDilshanC
 * @created 2026-12-06
 * @lastModified 2026-12-06
 */

import { Stack_Sans_Headline } from "next/font/google";

/**
 * Stack Sans Headline (SIL Open Font License 1.1, Koto for Stack Overflow;
 * https://github.com/DylanYoungKoto/Stack-Sans). The Thoughts pages set their
 * titles and headings in it; paragraphs keep Inter. Exposes the CSS variable
 * `--font-stack-sans`, which `runtime.css` reads under `.thoughts-type`.
 *
 * @example
 * <div className={`${stackSans.variable} thoughts-type`}>…</div>
 */
export const stackSans = Stack_Sans_Headline({
  subsets: ["latin"],
  variable: "--font-stack-sans",
  display: "swap",
  // Next has no metric overrides for this face yet (it would warn at build);
  // the CSS stacks fall back to Inter instead.
  adjustFontFallback: false,
  fallback: ["Inter", "sans-serif"],
});

/** Class list that turns on the Thoughts typography (Stack Sans titles, Inter text). */
export const THOUGHTS_TYPE_CLASS = `${stackSans.variable} thoughts-type`;
