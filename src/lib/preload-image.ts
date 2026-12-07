/**
 * @file preload-image.ts
 * @description Early, high-priority fetch of a layout's above-the-fold image
 *              (the home hero portrait), limited to the screens that show
 *              that layout. Server-only helper for the breakpoint variants.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */

import { preload } from "react-dom";
import { BREAKPOINT_QUERIES } from "@/lib/fx/breakpoints";
import type { Breakpoint } from "@/lib/fx/types";
import { MEDIA_WIDTH, optimizedImage } from "@/lib/media";

/**
 * Adds `<link rel="preload" as="image" fetchpriority="high" media="…">` to the
 * document head for the image `Media` renders in one breakpoint layout.
 *
 * Why: the hero portrait is the page's largest paint, but the browser finds
 * it late. Desktop and tablet draw it as a CSS background (invisible to the
 * preload scanner) and the phone layout draws a lazy `<img>`, which waits for
 * layout. The preload starts the download with the stylesheets instead.
 *
 * The `media` query is the layout's own breakpoint, so each screen fetches
 * only the copy it shows: all three layouts are server-rendered, and an
 * unconditional preload would download every size. The URL is built exactly
 * as `Media` builds it (`optimizedImage` at `MEDIA_WIDTH[breakpoint]`), so the
 * element reuses the preloaded response instead of fetching a second file.
 *
 * Call it while rendering a server component; React deduplicates calls with
 * the same URL and hoists the link into `<head>`.
 *
 * @param src - The image URL as the CMS gives it (`toImage(...).src`); empty
 *   or missing does nothing.
 * @param breakpoint - The layout that shows the image.
 * @returns Nothing.
 * @example
 * const hero = toImage(profile.portraits.hero);
 * preloadLayoutImage(hero.src, "phone");
 */
export function preloadLayoutImage(src: string | undefined, breakpoint: Breakpoint): void {
  if (!src) return;
  preload(optimizedImage(src, MEDIA_WIDTH[breakpoint]), {
    as: "image",
    fetchPriority: "high",
    media: BREAKPOINT_QUERIES[breakpoint],
  });
}
