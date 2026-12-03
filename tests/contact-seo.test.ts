/**
 * @file contact-seo.test.ts
 * @description Unit tests for contact validation and the mailto hand-off,
 * the indexing switch, page metadata, JSON-LD escaping and the scroll
 * progress maths that drives every scroll-linked effect.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import { describe, expect, it } from "vitest";

import { buildMailto, MESSAGE_MAX, validateContact } from "../lib/contact";
import { scrollProgress } from "../lib/hooks/use-scroll-progress";
import { absoluteUrl, indexable, pageMetadata, serializeJsonLd, STATIC_ROUTES } from "../lib/seo";

const valid = { name: "Ada", email: "ada@example.com", message: "Let us build something useful." };

describe("validateContact", () => {
  it("accepts a complete form", () => {
    expect(validateContact(valid)).toEqual({});
  });

  it("reports every missing field with a specific message", () => {
    const errors = validateContact({ name: " ", email: "", message: "" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });

  it("rejects malformed emails and too-short or too-long messages", () => {
    expect(validateContact({ ...valid, email: "ada@example" }).email).toMatch(/valid email/);
    expect(validateContact({ ...valid, message: "Hi" }).message).toMatch(/at least/);
    expect(validateContact({ ...valid, message: "x".repeat(MESSAGE_MAX + 1) }).message).toMatch(/under/);
    expect(validateContact({ ...valid, name: "x".repeat(101) }).name).toMatch(/under 100/);
  });
});

describe("buildMailto", () => {
  it("percent-encodes the subject and body so symbols and line breaks survive", () => {
    const url = buildMailto("hello@example.com", { ...valid, message: "Budget: 5k & up?\nThanks" });
    expect(url.startsWith("mailto:hello@example.com?subject=")).toBe(true);
    const params = new URLSearchParams(url.split("?")[1]);
    expect(params.get("subject")).toBe("Portfolio enquiry from Ada");
    expect(params.get("body")).toBe("Budget: 5k & up?\nThanks\n\n— Ada\nada@example.com");
  });
});

describe("indexing switch", () => {
  it("indexes production and self-hosted builds only", () => {
    expect(indexable({ NODE_ENV: "production" })).toBe(true);
    expect(indexable({ NODE_ENV: "production", VERCEL_ENV: "production" })).toBe(true);
    expect(indexable({ NODE_ENV: "production", VERCEL_ENV: "preview" })).toBe(false);
    expect(indexable({ NODE_ENV: "development", VERCEL_ENV: "development" })).toBe(false);
  });

  it("never lists admin routes among the public static routes", () => {
    expect(STATIC_ROUTES.some((route) => /chamathdilshanc|admin|api/i.test(route))).toBe(false);
  });
});

describe("pageMetadata", () => {
  it("sets a canonical path and matching social cards", () => {
    const meta = pageMetadata({ title: "Work", description: "Projects", path: "/work", image: "https://cdn.example.com/a.jpg" });
    expect(meta.alternates?.canonical).toBe("/work");
    expect(meta.openGraph).toMatchObject({ url: "https://chamathdilshan.com/work", images: ["https://cdn.example.com/a.jpg"] });
    expect(meta.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("falls back to a small card without an image and resolves relative paths", () => {
    expect(pageMetadata({ title: "A", description: "B", path: "/" }).twitter).toMatchObject({ card: "summary" });
    expect(absoluteUrl("/thoughts/x")).toBe("https://chamathdilshan.com/thoughts/x");
  });
});

describe("serializeJsonLd", () => {
  it("cannot close its own script element", () => {
    const json = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(json).not.toContain("</script>");
    expect(JSON.parse(json)).toEqual({ name: "</script><script>alert(1)</script>" });
  });
});

describe("scrollProgress", () => {
  const range = { start: 0.9, end: 0.55 };

  it("is 0 before the range, 1 after it and linear in between", () => {
    // viewport 1000, element 100 tall: starts at top=900, ends at top=450.
    expect(scrollProgress(950, 100, 1000, range)).toBe(0);
    expect(scrollProgress(900, 100, 1000, range)).toBe(0);
    expect(scrollProgress(675, 100, 1000, range)).toBeCloseTo(0.5);
    expect(scrollProgress(450, 100, 1000, range)).toBe(1);
    expect(scrollProgress(-200, 100, 1000, range)).toBe(1);
  });

  it("handles a zero-length range without dividing by zero", () => {
    expect(scrollProgress(10, 0, 1000, { start: 0.5, end: 0.5 })).toBe(1);
    expect(scrollProgress(900, 0, 1000, { start: 0.5, end: 0.5 })).toBe(0);
  });
});
