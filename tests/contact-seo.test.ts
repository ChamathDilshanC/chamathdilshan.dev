/**
 * @file contact-seo.test.ts
 * @description Unit tests for contact validation and delivery,
 * the indexing switch, page metadata, JSON-LD escaping and the scroll
 * progress maths that drives every scroll-linked effect.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-04
 */
import { describe, expect, it, vi } from "vitest";

import { ContactError, MESSAGE_MAX, sendContactMessage, validateContact } from "../lib/contact";
import { scrollProgress } from "../lib/hooks/use-scroll-progress";
import { absoluteUrl, indexable, pageMetadata, serializeJsonLd, STATIC_ROUTES } from "../lib/seo";

const valid = { firstName: "Ada", lastName: "Byron", email: "ada@example.com", category: "Project enquiry", message: "Let us build something useful." };
const empty = { firstName: " ", lastName: "", email: "", category: "", message: "" };

describe("validateContact", () => {
  it("accepts a complete form", () => {
    expect(validateContact(valid)).toEqual({});
  });

  it("reports every missing field with a specific message", () => {
    expect(Object.keys(validateContact(empty)).sort()).toEqual(["category", "email", "firstName", "lastName", "message"]);
  });

  it("rejects malformed emails and too-short or too-long values", () => {
    expect(validateContact({ ...valid, email: "ada@example" }).email).toMatch(/valid email/);
    expect(validateContact({ ...valid, message: "Hi" }).message).toMatch(/at least/);
    expect(validateContact({ ...valid, message: "x".repeat(MESSAGE_MAX + 1) }).message).toMatch(/under/);
    expect(validateContact({ ...valid, firstName: "x".repeat(101) }).firstName).toMatch(/under 100/);
  });
});

describe("sendContactMessage", () => {
  const payload = { ...valid, website: "" };
  const answer = (status: number, body: unknown) => vi.fn(async () => new Response(JSON.stringify(body), { status }));

  it("posts the fields and the honeypot to the backend, without cookies", async () => {
    const fetchImpl = answer(200, { ok: true });
    await sendContactMessage("https://api.test/api/contact", payload, fetchImpl);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.test/api/contact");
    expect(init.method).toBe("POST");
    expect(init.credentials).toBe("omit");
    expect(JSON.parse(String(init.body))).toEqual(payload);
  });

  it("surfaces rate limits and delivery failures in the API's words", async () => {
    await expect(sendContactMessage("u", payload, answer(429, { detail: "Try again in an hour." }))).rejects.toThrow("Try again in an hour.");
    await expect(sendContactMessage("u", payload, answer(502, { detail: "Your message could not be sent. Try again shortly." }))).rejects.toThrow(/could not be sent/);
  });

  it("maps validation errors to fields and hides other server detail", async () => {
    const rejected = await sendContactMessage("u", payload, answer(422, { detail: [{ loc: ["body", "email"] }] })).catch((error: ContactError) => error);
    expect((rejected as ContactError).fields.email).toBeTruthy();
    await expect(sendContactMessage("u", payload, answer(500, { detail: "Traceback: secret" }))).rejects.toThrow("Your message could not be sent. Please try again shortly.");
  });

  it("never reports success when the network fails", async () => {
    const offline = vi.fn(async () => {
      throw new TypeError("offline");
    });
    await expect(sendContactMessage("u", payload, offline)).rejects.toThrow(/could not be reached/);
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
