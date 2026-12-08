/**
 * @file analytics.test.ts
 * @description Privacy rules of the browser-side statistics.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-08
 */
import { describe, expect, it } from "vitest";

import { linkEvent, mayTrack } from "../src/lib/analytics";

describe("analytics privacy", () => {
  it("honours opt-outs, automation and the owner flag", () => {
    expect(mayTrack({}, null, "accepted")).toBe(true);
    expect(mayTrack({ doNotTrack: "1" }, null, "accepted")).toBe(false);
    expect(mayTrack({ globalPrivacyControl: true }, null, "accepted")).toBe(false);
    expect(mayTrack({ webdriver: true }, null, "accepted")).toBe(false);
    expect(mayTrack({}, "1", "accepted")).toBe(false);
  });

  it("counts nothing until the visitor accepts statistics", () => {
    expect(mayTrack({}, null, null)).toBe(false);
    expect(mayTrack({}, null, "declined")).toBe(false);
  });

  it("never sends an address or a query string", () => {
    expect(linkEvent("mailto:someone@example.com?subject=hi", "site.test", "/")).toEqual({
      type: "contact",
      path: "/",
      target: "mailto:",
    });
    expect(linkEvent("https://github.com/x/y?tab=repos#top", "site.test", "/work")).toEqual({
      type: "outbound",
      path: "/work",
      target: "https://github.com/x/y",
    });
  });

  it("ignores links within the site", () => {
    expect(linkEvent("https://site.test/about", "site.test", "/")).toBeNull();
    expect(linkEvent("tel:+100", "site.test", "/")).toBeNull();
    expect(linkEvent("not a url", "site.test", "/")).toBeNull();
  });
});
