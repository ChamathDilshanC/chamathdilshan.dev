/**
 * @file warm.test.ts
 * @description Page warm-up after revalidation: only same-site paths are
 *              requested, each once, and failures never escape.
 * @author ChamathDilshanC
 * @created 2026-12-06
 * @lastModified 2026-12-06
 */
import { describe, expect, it } from "vitest";

import { detailPaths, warmablePaths, warmPages, WARM_LIMIT } from "../src/lib/warm";

describe("warmablePaths", () => {
  it("keeps same-site paths once and drops anything that leaves the origin", () => {
    expect(warmablePaths(["/", "/", "/work", "//evil.test/x", "/\\evil.test", "https://evil.test/", "work"])).toEqual(["/", "/work"]);
  });

  it("stops at the limit", () => {
    const many = Array.from({ length: WARM_LIMIT + 5 }, (_, i) => `/p${i}`);
    expect(warmablePaths(many)).toHaveLength(WARM_LIMIT);
  });
});

describe("detailPaths", () => {
  const slugs = { projects: ["mediqueue"], articles: ["evals"] };

  it("follows the tags that changed", () => {
    expect(detailPaths(["content"], slugs)).toEqual(["/work/mediqueue", "/thoughts/evals"]);
    expect(detailPaths(["projects", "project:mediqueue"], slugs)).toEqual(["/work/mediqueue"]);
    expect(detailPaths(["blog"], slugs)).toEqual(["/thoughts/evals"]);
    expect(detailPaths(["skills"], slugs)).toEqual([]);
  });
});

describe("warmPages", () => {
  it("requests each page on the site's origin without following redirects", async () => {
    const seen: string[] = [];
    const fetcher = (async (url: URL, init?: RequestInit) => {
      seen.push(`${url.href} ${init?.redirect}`);
      return new Response("ok", { status: url.pathname === "/about" ? 308 : 200 });
    }) as unknown as typeof fetch;
    const ok = await warmPages("https://site.test", ["/", "/about", "/work", "/"], fetcher);
    expect(ok).toBe(2);
    expect(seen.sort()).toEqual([
      "https://site.test/ manual",
      "https://site.test/about manual",
      "https://site.test/work manual",
    ]);
  });

  it("never throws when a page fails", async () => {
    const fetcher = (async () => {
      throw new Error("down");
    }) as unknown as typeof fetch;
    await expect(warmPages("https://site.test", ["/", "/work"], fetcher)).resolves.toBe(0);
  });
});
