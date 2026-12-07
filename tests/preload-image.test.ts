/**
 * @file preload-image.test.ts
 * @description Unit tests for preloadLayoutImage: the hero preload must use
 *              the exact URL Media renders for that layout, high priority, and
 *              the layout's own media query, so each screen fetches one copy.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */

import { beforeEach, describe, expect, it, vi } from "vitest";

const preload = vi.fn();
vi.mock("react-dom", () => ({ preload }));

const { preloadLayoutImage } = await import("@/lib/preload-image");
const { BREAKPOINT_QUERIES } = await import("@/lib/fx/breakpoints");
const { MEDIA_WIDTH, optimizedImage } = await import("@/lib/media");

const HERO = "https://res.cloudinary.com/demo/image/upload/v1/portfolio/hero.png";

describe("preloadLayoutImage", () => {
  beforeEach(() => preload.mockClear());

  it.each(["desktop", "tablet", "phone"] as const)("preloads the %s copy Media renders, on %s screens only", (bp) => {
    preloadLayoutImage(HERO, bp);
    expect(preload).toHaveBeenCalledTimes(1);
    expect(preload).toHaveBeenCalledWith(optimizedImage(HERO, MEDIA_WIDTH[bp]), {
      as: "image",
      fetchPriority: "high",
      media: BREAKPOINT_QUERIES[bp],
    });
  });

  it("asks each layout for a different size, so no screen downloads two", () => {
    for (const bp of ["desktop", "tablet", "phone"] as const) preloadLayoutImage(HERO, bp);
    const urls = preload.mock.calls.map(([url]) => url as string);
    expect(new Set(urls).size).toBe(3);
    expect(urls[2]).toContain("w_1200");
  });

  it("does nothing without an image", () => {
    preloadLayoutImage("", "phone");
    preloadLayoutImage(undefined, "desktop");
    expect(preload).not.toHaveBeenCalled();
  });
});
