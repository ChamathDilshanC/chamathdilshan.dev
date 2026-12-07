/**
 * @file api-repository.test.ts
 * @description The CMS-backed repository: section mapping in both directions,
 * partial and failing API responses, preview reads and redirect safety.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-08
 */
import { afterEach, describe, expect, it, vi } from "vitest";

import { editorialFallback } from "../src/content/fixtures/editorial";
import { mapProject, type ApiProject } from "../src/content/mappers/from-api";
import { fromSections, toSections, type Sections } from "../src/content/mappers/sections";
import { ApiPortfolioRepository } from "../src/content/repositories/api-repository";
import type { apiGet } from "../src/lib/api";
import { safePath } from "../src/lib/preview";

const published = (): Sections => structuredClone(toSections(editorialFallback));

/** An `apiGet` double answering from a path → payload table; missing paths fail. */
function fakeApi(routes: Record<string, unknown>) {
  const calls: Array<{ path: string; options: unknown }> = [];
  const get = (async (path: string, options?: unknown) => {
    calls.push({ path, options });
    if (!(path in routes)) throw new Error(`no route ${path}`);
    return structuredClone(routes[path]);
  }) as typeof apiGet;
  return { get, calls };
}

const visitor = async () => null;

afterEach(() => vi.restoreAllMocks());

describe("section mapping", () => {
  it("round-trips every fixture through the CMS format", () => {
    expect(fromSections(published(), editorialFallback)).toEqual(editorialFallback);
  });

  it("covers the 28 editorial sections", () => {
    expect(Object.keys(published()).filter((key) => key.startsWith("v2."))).toHaveLength(28);
  });

  it("keeps the fallback for sections the API does not serve", () => {
    const content = fromSections({ "v2.home.quote": { text: "New", attribution: "— CD" } }, editorialFallback);
    expect(content.home.quote.text).toBe("New");
    expect(content.home.hero).toEqual(editorialFallback.home.hero);
    expect(content.profile).toEqual(editorialFallback.profile);
  });

  it("turns a focal point into a crop focus and restores the emblem gap", () => {
    const sections = published();
    sections["v2.home.statement"] = {
      ...(sections["v2.home.statement"] as object),
      image: { url: "https://res.cloudinary.com/x/image/upload/a.jpg", alt: "", focalX: 20, focalY: 80 },
    };
    sections["v2.home.emblem"] = { ...(sections["v2.home.emblem"] as object), ring: "Read ✱" };
    const { home } = fromSections(sections, editorialFallback);
    expect(home.statement.image.focus).toEqual({ x: 20, y: 80 });
    expect(home.emblem.ring).toBe("Read ✱ ");
  });

  it("lets the owner remove the logo", () => {
    const sections = published();
    sections["v2.profile"] = { ...(sections["v2.profile"] as object), brand: { logo: null, signature: null } };
    expect(fromSections(sections, editorialFallback).profile.brand.logo).toBeNull();
  });

  it("reads optional slot videos, and treats a missing or empty one as none", () => {
    const sections = published();
    const video = { kind: "video", url: "https://res.cloudinary.com/demo/video/upload/a.mp4", alt: "Loop", poster: null };
    sections["v2.home.settle"] = { ...(sections["v2.home.settle"] as object), video };
    sections["v2.home.principles"] = { ...(sections["v2.home.principles"] as object), panelVideo: { ...video, url: "" } };
    const { home } = fromSections(sections, editorialFallback);
    expect(home.settle.video).toEqual({ kind: "video", src: video.url, alt: "Loop", poster: null });
    expect(home.principles.panelVideo).toBeNull();
    // Content saved before the field existed has no key at all.
    const { panelVideo: _dropped, ...older } = sections["v2.home.principles"] as Record<string, unknown>;
    void _dropped;
    sections["v2.home.principles"] = older;
    expect(fromSections(sections, editorialFallback).home.principles.panelVideo).toBeNull();
    // And it goes back to the CMS unchanged.
    expect((toSections(fromSections(sections, editorialFallback))["v2.home.settle"] as { video: unknown }).video).toEqual(video);
  });

  it("reads placeholder media lists, dropping empty items and missing lists", () => {
    const sections = published();
    const image = { kind: "image", url: "https://res.cloudinary.com/demo/image/upload/a.jpg", alt: "A", poster: null };
    sections["v2.home.gallery"] = { ...(sections["v2.home.gallery"] as object), placeholders: [image, { ...image, url: "" }] };
    const { placeholders: _dropped, ...older } = sections["v2.home.spotlight"] as Record<string, unknown>;
    void _dropped;
    sections["v2.home.spotlight"] = older;
    const { home } = fromSections(sections, editorialFallback);
    expect(home.gallery.placeholders).toEqual([{ kind: "image", src: image.url, alt: "A", poster: null }]);
    expect(home.spotlight.placeholders).toEqual([]);
    expect((toSections(fromSections(sections, editorialFallback))["v2.home.gallery"] as { placeholders: unknown }).placeholders).toEqual([image]);
  });
});

describe("project mapping", () => {
  it("maps a project published without images to empty frames", () => {
    const source = {
      slug: "docmind",
      title: "DocMind",
      category: "AI",
      year: "2026",
      summary: "Answers questions about documents.",
      thumbnail: null,
      hero: null,
      intro: "",
      discover: "",
      explore: "",
      gallery: [],
      tech: [],
      liveUrl: null,
      repoUrl: null,
      featured: false,
    } as unknown as ApiProject;
    const project = mapProject(source);
    expect(project.cover).toMatchObject({ kind: "image", src: "" });
    expect(project.thumbnail).toBeUndefined();
    expect(project.gallery).toEqual([]);
  });
});

describe("ApiPortfolioRepository", () => {
  it("reads published sections once, tagged for revalidation", async () => {
    const sections = published();
    sections["v2.home.quote"] = { text: "From the CMS", attribution: "— CD" };
    const { get, calls } = fakeApi({ "/api/content": { sections } });
    const repository = new ApiPortfolioRepository({ get, previewToken: visitor });

    expect((await repository.getHomeContent()).quote.text).toBe("From the CMS");
    await repository.getProfile();
    expect(calls).toHaveLength(1);
    expect(calls[0]?.options).toMatchObject({ tags: ["content"] });
  });

  it("reads drafts without caching while previewing", async () => {
    const { get, calls } = fakeApi({ "/api/preview/content": { sections: published() } });
    const repository = new ApiPortfolioRepository({ get, previewToken: async () => "pass" });
    await repository.getNavigation();
    expect(calls[0]).toEqual({
      path: "/api/preview/content",
      options: { cache: "no-store", headers: { "X-Preview-Token": "pass" } },
    });
  });

  it("falls back to bundled content when the API fails, and says so", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const repository = new ApiPortfolioRepository({ get: fakeApi({}).get, previewToken: visitor });
    expect((await repository.getProfile()).name).toBe(editorialFallback.profile.name);
    // The bundled fixtures hold no projects or articles: the site shows empty lists.
    expect(await repository.getProjects()).toEqual([]);
    expect(await repository.getArticles()).toEqual([]);
    expect(log).toHaveBeenCalled();
  });

  it("shows an empty list when the API really has nothing", async () => {
    const { get } = fakeApi({ "/api/projects": [], "/api/content": { sections: published() } });
    const repository = new ApiPortfolioRepository({ get, previewToken: visitor });
    expect(await repository.getProjects()).toEqual([]);
    expect(await repository.getProjectBySlug("missing")).toBeNull();
  });
});

describe("preview redirects", () => {
  it("only stays on this site", () => {
    expect(safePath("/work/x")).toBe("/work/x");
    for (const bad of ["//evil.test", "https://evil.test", "/\\evil.test", "", null]) expect(safePath(bad)).toBe("/");
  });
});
