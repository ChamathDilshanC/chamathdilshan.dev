/**
 * @file preview-route.test.ts
 * @description Unit tests for POST /api/preview: draft mode must end with the
 *              preview pass. Next.js sets its draft-mode cookie as a session
 *              cookie; left that way, the owner's browser kept bypassing the
 *              CDN (and rendering every public page on the server) for days.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */

import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** A cookie as the mutable response jar stores it. */
type Cookie = { name: string; value: string; [attribute: string]: unknown };

/** Stand-in for the response cookie jar `cookies()` returns in a route handler. */
const jar = new Map<string, Cookie>();
const store = {
  get: (name: string) => jar.get(name),
  set: (nameOrCookie: string | Cookie, value?: string, options?: Record<string, unknown>) => {
    const cookie = typeof nameOrCookie === "string" ? { name: nameOrCookie, value: value ?? "", ...options } : nameOrCookie;
    jar.set(cookie.name, cookie);
  },
};

vi.mock("next/headers", () => ({
  cookies: async () => store,
  // Exactly what Next.js writes in production: no maxAge, no expires.
  draftMode: async () => ({
    enable: () =>
      jar.set("__prerender_bypass", { name: "__prerender_bypass", value: "preview-id", httpOnly: true, sameSite: "none", secure: true, path: "/" }),
  }),
}));
vi.mock("@/lib/api", () => ({ API_URL: "https://api.example.test" }));

const { POST } = await import("@/app/api/preview/route");
const { DRAFT_MODE_COOKIE, PREVIEW_COOKIE, PREVIEW_MAX_AGE } = await import("@/lib/preview");

/** A same-origin form post carrying a preview pass. */
function previewRequest(token = "pass"): NextRequest {
  const body = new FormData();
  body.set("token", token);
  body.set("path", "/work");
  return new NextRequest("https://site.test/api/preview", { method: "POST", body, headers: { origin: "https://site.test", host: "site.test" } });
}

describe("POST /api/preview", () => {
  beforeEach(() => jar.clear());
  afterEach(() => vi.unstubAllGlobals());

  it("expires draft mode together with the preview pass, keeping Next.js's attributes", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 200 })));
    const response = await POST(previewRequest());

    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe("/work");
    expect(jar.get(DRAFT_MODE_COOKIE)).toEqual({
      name: DRAFT_MODE_COOKIE,
      value: "preview-id",
      httpOnly: true,
      sameSite: "none",
      secure: true,
      path: "/",
      maxAge: PREVIEW_MAX_AGE,
    });
    expect(jar.get(PREVIEW_COOKIE)).toMatchObject({ value: "pass", httpOnly: true, maxAge: PREVIEW_MAX_AGE });
  });

  it("leaves draft mode off when the API rejects the pass", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 401 })));
    const response = await POST(previewRequest());

    expect(response.status).toBe(401);
    expect(jar.size).toBe(0);
  });
});
