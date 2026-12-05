/**
 * @file home-projects.test.ts
 * @description Unit tests for pickProjects and selectedWork: home sections
 *              show only the projects the owner chose, and Selected work's
 *              right images prefer the owner's own.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-06
 */

import { describe, expect, it } from "vitest";

import type { HomeContent, MediaAsset, Project } from "../src/content/contracts";
import { fromSections, toSections } from "../src/content/mappers/sections";
import { editorialFallback } from "../src/content/fixtures/editorial";
import { pickProjects, selectedWork } from "../src/content/site";

const project = (slug: string) => ({ slug }) as Project;
const all = [project("a"), project("b"), project("c")];

describe("pickProjects", () => {
  it("returns nothing when no project is chosen, so the section keeps its own images", () => {
    expect(pickProjects(all, [], 6)).toEqual([]);
  });

  it("keeps the chosen order and skips slugs that are not published", () => {
    expect(pickProjects(all, ["c", "missing", "a"], 6).map((p) => p.slug)).toEqual(["c", "a"]);
  });

  it("never returns more than the section's spots", () => {
    expect(pickProjects(all, ["a", "b", "c"], 2).map((p) => p.slug)).toEqual(["a", "b"]);
  });
});

const image = (src: string): MediaAsset => ({ kind: "image", src, alt: src, poster: null });
const block = (extra: Partial<HomeContent["selectedWork"]> = {}): HomeContent["selectedWork"] => ({
  ...editorialFallback.home.selectedWork,
  placeholders: ["t1", "t2", "t3", "cover", "detail"].map((name) => image(`p-${name}`)),
  ...extra,
});
const full = (slug: string) =>
  ({ slug, title: `Title ${slug}`, summary: `Summary ${slug}`, cover: image(`${slug}-cover`), gallery: [image(`${slug}-g1`)] }) as Project;

describe("selectedWork", () => {
  it("uses the owner's right image before any project's", () => {
    expect(selectedWork(block({ coverImage: image("own") }), [full("a")]).image.src).toBe("own");
  });

  it("falls back to the first project's cover, then to the placeholder", () => {
    expect(selectedWork(block(), [full("a")]).image.src).toBe("a-cover");
    expect(selectedWork(block({ coverImage: null }), []).image.src).toBe("p-cover");
  });

  it("gives chosen projects a title, summary and case-study link, and placeholders none", () => {
    const { items } = selectedWork(block(), [full("a")]);
    expect(items[0]).toMatchObject({ title: "Title a", summary: "Summary a", href: "/work/a" });
    expect(items[1]).toMatchObject({ title: "", summary: "", href: null, image: { src: "p-t2" } });
    expect(items).toHaveLength(3);
  });

  it("reads empty or missing CMS images as no image, and writes them back as empty slots", () => {
    const sections = toSections(editorialFallback);
    expect(sections["v2.home.selected-work"]).toMatchObject({ coverImage: { url: "" } });
    expect(sections["v2.home.selected-work"]).not.toHaveProperty("detailImage");
    const legacy = { ...(sections["v2.home.selected-work"] as object) } as Record<string, unknown>;
    delete legacy.coverImage;
    const { home } = fromSections({ ...sections, "v2.home.selected-work": legacy }, editorialFallback);
    expect(home.selectedWork.coverImage).toBeNull();
    const chosen = { ...legacy, coverImage: { url: "https://res.cloudinary.com/x/top.jpg", alt: "Desk", focalX: null, focalY: null } };
    const read = fromSections({ ...sections, "v2.home.selected-work": chosen }, editorialFallback).home.selectedWork;
    expect(read.coverImage).toMatchObject({ src: "https://res.cloudinary.com/x/top.jpg", alt: "Desk" });
  });
});
