/**
 * @file admin-operations.test.ts
 * @description Analytics ranges and comparisons, and section preview routes.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import { describe, expect, it } from "vitest";

import { toSections } from "../src/content/mappers/sections";
import { editorialFallback } from "../src/content/fixtures/editorial";
import { change, duration, rangeDates } from "../src/lib/admin/operations";
import { previewPath, PUBLIC_PAGES } from "../src/lib/admin/pages";

describe("analytics ranges", () => {
  const now = new Date("2026-12-04T20:00:00Z"); // already the 5th in Sri Lanka

  it("counts inclusive days in Sri Lanka time", () => {
    expect(rangeDates("today", now)).toEqual({ start: "2026-12-05", end: "2026-12-05" });
    expect(rangeDates("7", now)).toEqual({ start: "2026-11-29", end: "2026-12-05" });
  });

  it("compares only when there was something before", () => {
    expect(change(15, 10)).toBe(50);
    expect(change(5, 10)).toBe(-50);
    expect(change(5, 0)).toBeNull();
    expect(change(5, undefined)).toBeNull();
    expect(duration(95)).toBe("1m 35s");
  });
});

describe("pages", () => {
  it("lists every editorial section on some page", () => {
    const listed = new Set(PUBLIC_PAGES.flatMap((page) => page.sections));
    expect(Object.keys(toSections(editorialFallback)).filter((key) => !listed.has(key))).toEqual([]);
  });

  it("previews new sections only", () => {
    expect(previewPath("v2.page.contact")).toBe("/contact");
    expect(previewPath("v2.home.hero")).toBe("/");
    expect(previewPath("home.hero")).toBeNull();
  });
});
