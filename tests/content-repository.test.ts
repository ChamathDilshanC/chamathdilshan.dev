/**
 * @file content-repository.test.ts
 * @description Integration tests for the Phase 01 content layer: the API
 * mappers, the local fixture repository, fixture integrity (no assets
 * hotlinked from the design reference), redirects, sitemap and robots.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-07
 */
import { afterEach, describe, expect, it, vi } from "vitest";

import { cleanFeatures, completeSentences, plainText, readingMinutes } from "../src/content/mappers/from-api";
import { adjacentBySlug, LocalPortfolioRepository, sortProjects } from "../src/content/repositories/local-repository";
import type { Project } from "../src/content/contracts";
import nextConfig from "../next.config";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { sampleArticle, sampleProject } from "./samples";

describe("API mappers", () => {
  it("keeps only complete sentences from truncated summaries", () => {
    expect(completeSentences("Fast app. It also handles caching and mor")).toBe("Fast app.");
    expect(completeSentences("Already complete.")).toBe("Already complete.");
    expect(completeSentences("No sentence end at all,")).toBe("No sentence end at all…");
  });

  it("strips Markdown to plain text", () => {
    expect(plainText("**Bold** [link](https://x.y)  and `code`")).toBe("Bold link and code");
  });

  it("drops headings, diagram rows and continuation lines from feature lists", () => {
    expect(
      cleanFeatures(["Realtime chat with presence", "Architecture:", "│ api ─► db │", "continues the line above", "Short"]),
    ).toEqual(["Realtime chat with presence"]);
  });

  it("estimates reading time, never below a minute", () => {
    expect(readingMinutes(0)).toBe(1);
    expect(readingMinutes(441)).toBe(3);
  });
});

describe("repository ordering helpers", () => {
  const project = (slug: string, year: string, featured: boolean) => ({ slug, year, featured }) as Project;

  it("orders featured first, then newest, then source order", () => {
    const sorted = sortProjects([project("a", "2024", false), project("b", "2026", false), project("c", "2023", true), project("d", "2026", false)]);
    expect(sorted.map((item) => item.slug)).toEqual(["c", "b", "d", "a"]);
  });

  it("finds neighbours and returns nulls at the ends or for unknown slugs", () => {
    const items = [{ slug: "a" }, { slug: "b" }, { slug: "c" }];
    expect(adjacentBySlug(items, "b")).toEqual({ previous: { slug: "a" }, next: { slug: "c" } });
    expect(adjacentBySlug(items, "a").previous).toBeNull();
    expect(adjacentBySlug(items, "zzz")).toEqual({ previous: null, next: null });
  });
});

describe("LocalPortfolioRepository", () => {
  // The bundled fixtures are empty (content lives in the CMS): test with samples.
  const repository = new LocalPortfolioRepository(
    [sampleProject("alpha"), sampleProject("beta", true)],
    [sampleArticle("first", "2026-01-02"), sampleArticle("second", "2026-03-04")],
  );

  it("serves projects and articles with unique slugs", async () => {
    const [projects, articles] = await Promise.all([repository.getProjects(), repository.getArticles()]);
    expect(projects.length).toBeGreaterThan(0);
    expect(articles.length).toBeGreaterThan(0);
    expect(new Set(projects.map((item) => item.slug)).size).toBe(projects.length);
    expect(new Set(articles.map((item) => item.slug)).size).toBe(articles.length);
  });

  it("returns articles newest first, each with an author", async () => {
    const articles = await repository.getArticles();
    const dates = articles.map((item) => item.publishedAt);
    expect([...dates].sort().reverse()).toEqual(dates);
    expect(articles.every((item) => item.author.name.length > 0)).toBe(true);
  });

  it("looks items up by slug and returns null for unknown ones", async () => {
    const [first] = await repository.getProjects();
    expect((await repository.getProjectBySlug(first!.slug))?.title).toBe(first!.title);
    expect(await repository.getProjectBySlug("does-not-exist")).toBeNull();
    expect(await repository.getArticleBySlug("does-not-exist")).toBeNull();
  });

  it("hands out copies, so a page cannot mutate shared content", async () => {
    const profile = await repository.getProfile();
    profile.name = "Changed";
    expect((await repository.getProfile()).name).not.toBe("Changed");
  });

  it("never points media at the design reference or its asset CDN", async () => {
    const all = JSON.stringify([
      await repository.getProjects(),
      await repository.getArticles(),
      await repository.getHomeContent(),
      await repository.getAboutContent(),
      await repository.getProfile(),
    ]);
    expect(all).not.toMatch(/framer\.(media|com|website)|framerusercontent/i);
  });

  it("serves both legal documents with sections", async () => {
    for (const slug of ["privacy-policy", "terms-of-use"] as const) {
      const document = await repository.getLegalDocument(slug);
      expect(document.sections.length).toBeGreaterThan(0);
    }
  });
});

describe("routing and indexing", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("permanently redirects the old /projects and /blog URLs", async () => {
    const redirects = await nextConfig.redirects!();
    expect(redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ source: "/projects/:slug", destination: "/work/:slug", permanent: true }),
        expect.objectContaining({ source: "/blog/:slug", destination: "/thoughts/:slug", permanent: true }),
      ]),
    );
  });

  it("lists every project and article in the production sitemap, and no admin routes", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    const urls = (await sitemap()).map((entry) => entry.url);
    const repository = new LocalPortfolioRepository();
    const [projects, articles] = await Promise.all([repository.getProjects(), repository.getArticles()]);
    expect(urls).toContain("https://www.chamathdilshan.com/work");
    for (const project of projects) expect(urls).toContain(`https://www.chamathdilshan.com/work/${project.slug}`);
    for (const article of articles) expect(urls).toContain(`https://www.chamathdilshan.com/thoughts/${article.slug}`);
    expect(urls.some((url) => /ChamathDilshanC|\/api\//.test(url))).toBe(false);
  });

  it("keeps preview deployments out of search engines", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(await sitemap()).toEqual([]);
    expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });
  });

  it("blocks only the admin surface and API in production robots", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    const groups = robots().rules as Array<{ disallow: string[] }>;
    for (const rules of groups) {
      expect(rules.disallow).toEqual(expect.arrayContaining(["/ChamathDilshanC", "/api/"]));
      expect(rules.disallow).not.toContain("/_next/");
    }
  });
});
