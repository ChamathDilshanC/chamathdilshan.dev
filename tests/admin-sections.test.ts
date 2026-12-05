/**
 * @file admin-sections.test.ts
 * @description Section grouping and version comparison helpers.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
import { describe, expect, it } from "vitest";

import { changedFields, groupSections, PREVIEW_DEVICES, stable } from "../src/lib/admin/sections";

const section = (key: string, group: string, title = key) => ({ key, group, title, description: "", updatedAt: null, hasDraft: false });

describe("section helpers", () => {
  const all = [section("site", "Global"), section("v2.profile", "New site · Global", "Profile"), section("v2.home.hero", "New site · Home", "Hero"), section("x", "Other")];

  it("lists new-site groups first and keeps unknown groups", () => {
    expect(groupSections(all).map((g) => g.name)).toEqual(["New site · Home", "New site · Global", "Global", "Other"]);
  });

  it("searches titles", () => {
    expect(groupSections(all, "Hero").flatMap((g) => g.items.map((i) => i.title))).toContain("Hero");
  });

  it("finds the profile by its key and by the hero portrait it holds", () => {
    const keys = (q: string) => groupSections(all, q).flatMap((g) => g.items.map((i) => i.key));
    expect(keys("v2.profile")).toEqual(["v2.profile"]);
    expect(keys("hero")).toEqual(["v2.home.hero", "v2.profile"]);
    expect(keys("portrait")).toEqual(["v2.profile"]);
  });

  it("ignores key order when comparing versions", () => {
    expect(stable({ a: 1, b: { c: 2, d: 3 } })).toBe(stable({ b: { d: 3, c: 2 }, a: 1 }));
    expect(changedFields({ a: 1, b: [1, 2] }, { a: 1, b: [2, 1] })).toEqual(["b"]);
    expect(changedFields({ a: 1 }, { a: 2 }, { properties: { a: { title: "Alpha" } } })).toEqual(["Alpha"]);
  });

  it("offers the three site breakpoints", () => {
    expect(PREVIEW_DEVICES.map((d) => d.id)).toEqual(["desktop", "tablet", "phone"]);
    expect(PREVIEW_DEVICES[2].width).toBeLessThanOrEqual(809);
  });
});
