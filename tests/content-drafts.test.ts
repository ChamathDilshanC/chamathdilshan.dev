/**
 * @file content-drafts.test.ts
 * @description The admin side of drafts: what the editor hides and compares,
 * when it warns about unsaved edits, and preview reads for companies and skills.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import { describe, expect, it } from "vitest";

import { omit, withoutFields } from "../src/components/admin/draft-editor";
import { ApiPortfolioRepository } from "../src/content/repositories/api-repository";
import type { apiGet } from "../src/lib/api";
import { contentPath, draftIds, VISIBILITY_FIELDS } from "../src/lib/admin/content";
import { leavesEditor, type LinkClick } from "../src/lib/admin/unsaved";

describe("versioned items", () => {
  it("addresses one item", () => {
    expect(contentPath("post", 3)).toBe("/api/admin/content/post/3");
  });

  it("marks only the drafts of the listed collection", () => {
    const drafts = [
      { kind: "post" as const, id: 1, updatedAt: "" },
      { kind: "project" as const, id: 2, updatedAt: "" },
    ];
    expect([...draftIds(drafts, "post")]).toEqual([1]);
    expect(draftIds(undefined, "post").size).toBe(0);
  });

  it("keeps visibility out of the form and out of change tracking", () => {
    const schema = { properties: { title: {}, published: {}, archived: {} } };
    expect(Object.keys(withoutFields(schema, VISIBILITY_FIELDS.project).properties ?? {})).toEqual(["title"]);
    expect(omit({ title: "A", published: true }, VISIBILITY_FIELDS.post)).toEqual({ title: "A" });
  });
});

describe("unsaved edits", () => {
  const here = "http://site.test/ChamathDilshanC/projects/1";
  const click = (over: Partial<LinkClick>): LinkClick => ({ button: 0, modified: false, href: "/ChamathDilshanC/projects", target: "", download: false, ...over });

  it("asks before another admin screen replaces the editor", () => {
    expect(leavesEditor(click({}), here)).toBe(true);
    expect(leavesEditor(click({ href: `${here}?tab=2` }), here)).toBe(true);
  });

  it("stays quiet when the editor survives the click", () => {
    expect(leavesEditor(click({ target: "_blank" }), here)).toBe(false);
    expect(leavesEditor(click({ modified: true }), here)).toBe(false);
    expect(leavesEditor(click({ button: 1 }), here)).toBe(false);
    expect(leavesEditor(click({ download: true }), here)).toBe(false);
    expect(leavesEditor(click({ href: `${here}#section` }), here)).toBe(false);
  });

  it("leaves other origins to the browser's own warning", () => {
    expect(leavesEditor(click({ href: "https://example.com/" }), here)).toBe(false);
  });
});

describe("previewing companies and skills", () => {
  it("reads their drafts without caching", async () => {
    const calls: Array<{ path: string; options: unknown }> = [];
    const get = (async (path: string, options?: unknown) => {
      calls.push({ path, options });
      return [];
    }) as typeof apiGet;
    const repository = new ApiPortfolioRepository({ get, previewToken: async () => "pass" });

    await repository.getExperience();
    await repository.getSkills();

    expect(calls.map((c) => c.path)).toEqual(["/api/preview/experience", "/api/preview/skills"]);
    for (const call of calls) expect(call.options).toMatchObject({ cache: "no-store" });
  });
});
