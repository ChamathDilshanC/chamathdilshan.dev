/**
 * @file editorial-extras.test.tsx
 * @description Inline Markdown safety, related articles and draft reads of
 * projects and articles during preview.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { inlineMarkdown } from "../components/thoughts/inline-markdown";
import type { Article } from "../content/contracts";
import { ApiPortfolioRepository } from "../content/repositories/api-repository";
import type { apiGet } from "../lib/api";
import { relatedArticles } from "../lib/related";

const html = (text: string) => renderToStaticMarkup(<p>{inlineMarkdown(text)}</p>);

describe("inline markdown", () => {
  it("renders emphasis, code and links", () => {
    expect(html("a **b** *c* `d`")).toBe('<p>a <strong class="font-bold">b</strong> <em>c</em> <code class="font-plex normal-case">d</code></p>');
    expect(html("[x](/work)")).toBe('<p><a href="/work" class="underline underline-offset-4">x</a></p>');
    expect(html("[x](https://e.test)")).toContain('rel="noreferrer"');
  });

  it("never builds unsafe links or parses HTML", () => {
    expect(html("[x](javascript:alert)")).toBe("<p>x</p>");
    expect(html("[x](//evil.test)")).toBe("<p>x</p>");
    expect(html("<img src=x>")).toBe("<p>&lt;img src=x&gt;</p>");
    expect(html("2 * 3 * 4")).toBe("<p>2 * 3 * 4</p>");
  });
});

describe("related articles", () => {
  const article = (slug: string, tags: string[] = [], category = "") => ({ slug, tags, category }) as Article;

  it("ranks shared tags above a shared category, then keeps order", () => {
    const current = article("now", ["API"], "Design");
    const all = [current, article("plain"), article("same-category", [], "Design"), article("tagged", ["api"]), article("last")];
    expect(relatedArticles(current, all).map((a) => a.slug)).toEqual(["tagged", "same-category", "plain"]);
  });
});

describe("draft reads", () => {
  it("uses the preview endpoints, uncached, while previewing", async () => {
    const calls: string[] = [];
    const get = (async (path: string, options?: { cache?: string }) => {
      calls.push(`${path} ${options?.cache ?? "cached"}`);
      if (path === "/api/preview/content") return { sections: {} };
      return [];
    }) as typeof apiGet;
    const repository = new ApiPortfolioRepository({ get, previewToken: async () => "pass" });
    await repository.getProjects();
    await repository.getArticles();
    expect(calls).toContain("/api/preview/projects no-store");
    expect(calls).toContain("/api/preview/posts no-store");
    expect(calls.some((call) => call.endsWith("cached"))).toBe(false);
  });
});
