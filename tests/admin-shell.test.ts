/**
 * @file admin-shell.test.ts
 * @description Admin information architecture, breadcrumbs and search matching.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-08
 */
import { describe, expect, it } from "vitest";

import { ADMIN, ADMIN_NAV, activeEntry, breadcrumbs, NAV_GROUPS } from "../src/lib/admin/navigation";
import { matches } from "../src/lib/admin/search";

describe("admin navigation", () => {
  it("groups every module with a unique destination", () => {
    expect(NAV_GROUPS.map((group) => group.title)).toEqual(["Overview", "Content", "Profile", "Design", "System"]);
    expect(ADMIN_NAV).toHaveLength(22);
    expect(new Set(ADMIN_NAV.map((entry) => entry.href)).size).toBe(ADMIN_NAV.length);
  });

  it("picks the most specific module for a path", () => {
    expect(activeEntry(`${ADMIN}/projects/studio`)?.label).toBe("GitHub AI Studio");
    expect(activeEntry(`${ADMIN}/projects/7`)?.label).toBe("Projects");
    expect(activeEntry(`${ADMIN}/sections/v2.profile`)?.label).toBe("Branding & appearance");
    expect(activeEntry(`${ADMIN}/sections/v2.home.hero`)?.label).toBe("Sections");
  });

  it("builds breadcrumbs", () => {
    expect(breadcrumbs(`${ADMIN}/blog`)).toEqual([{ label: "Thoughts & articles" }]);
    expect(breadcrumbs(`${ADMIN}/blog/12`)).toEqual([{ label: "Thoughts & articles", href: `${ADMIN}/blog` }, { label: "Edit" }]);
    expect(breadcrumbs(`${ADMIN}/sections/v2.home.quote`).at(-1)).toEqual({ label: "Home · Quote" });
  });

  it("matches all typed words", () => {
    expect(matches("ai studio", "GitHub AI Studio")).toBe(true);
    expect(matches("ai blog", "GitHub AI Studio")).toBe(false);
    expect(matches("  ", "anything")).toBe(true);
  });
});
