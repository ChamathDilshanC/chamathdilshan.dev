/**
 * @file cache-invalidation.test.ts
 * @description The site's half of cache invalidation: /api/revalidate accepts
 *              only the shared secret, answers the API's secret check without
 *              dropping anything, and drops exactly the tags and paths it is
 *              sent; and every CMS read behind the JSON-LD and llms.txt is
 *              tagged, so a skills (or profile, project, article, experience)
 *              save refreshes them.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const nextCache = vi.hoisted(() => ({ revalidateTag: vi.fn(), revalidatePath: vi.fn() }));
const scheduled = vi.hoisted(() => ({ after: vi.fn() }));

vi.mock("next/cache", () => nextCache);
vi.mock("next/server", async (original) => ({ ...(await original<typeof import("next/server")>()), after: scheduled.after }));

import { NextRequest } from "next/server";

import { POST } from "../src/app/api/revalidate/route";
import { ApiPortfolioRepository } from "../src/content/repositories/api-repository";
import type { apiGet } from "../src/lib/api";
import { refreshSummary } from "../src/lib/admin/operations";
import { TAG } from "../src/lib/cache-tags";

const SECRET = "test-secret";

function request(body: unknown, secret: string | null = SECRET): NextRequest {
  return new NextRequest("https://www.chamathdilshan.com/api/revalidate", {
    method: "POST",
    headers: { "content-type": "application/json", ...(secret === null ? {} : { "x-revalidate-secret": secret }) },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("/api/revalidate", () => {
  beforeEach(() => {
    vi.stubEnv("CACHE_REVALIDATE_SECRET", SECRET);
    vi.clearAllMocks();
  });
  afterEach(() => vi.unstubAllEnvs());

  it("refuses a missing or different secret and drops nothing", async () => {
    for (const secret of [null, "", "test-secreT", "test-secret-2", "x"]) {
      const res = await POST(request({ tags: ["skills"], paths: ["/"] }, secret));
      expect(res.status).toBe(403);
    }
    expect(nextCache.revalidateTag).not.toHaveBeenCalled();
    expect(nextCache.revalidatePath).not.toHaveBeenCalled();
  });

  it("reports a missing configuration instead of accepting anything", async () => {
    vi.stubEnv("CACHE_REVALIDATE_SECRET", "");
    expect((await POST(request({ tags: ["skills"] }))).status).toBe(500);
    expect(nextCache.revalidateTag).not.toHaveBeenCalled();
  });

  it("answers the API's secret check without dropping or rebuilding anything", async () => {
    const res = await POST(request({ tags: [], paths: [] }));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ revalidated: false, probe: true });
    expect(nextCache.revalidateTag).not.toHaveBeenCalled();
    expect(nextCache.revalidatePath).not.toHaveBeenCalled();
    expect(scheduled.after).not.toHaveBeenCalled();
  });

  it("drops the tags and paths a skills save names, at once, then rebuilds them", async () => {
    const res = await POST(request({ tags: ["skills"], paths: ["/", "/llms.txt"] }));
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(nextCache.revalidateTag).toHaveBeenCalledWith("skills", { expire: 0 });
    expect(nextCache.revalidatePath.mock.calls.map(([path]) => path)).toEqual(["/", "/llms.txt"]);
    expect(scheduled.after).toHaveBeenCalledTimes(1);
  });

  it("rejects a body that is not JSON", async () => {
    expect((await POST(request("{not json"))).status).toBe(400);
  });
});

describe("tagged CMS reads behind JSON-LD and llms.txt", () => {
  it("tags every resource they read with the tag the API flushes on save", async () => {
    const calls: Array<{ path: string; options?: { tags?: string[] } }> = [];
    const get = (async (path: string, options?: { tags?: string[] }) => {
      calls.push({ path, options });
      return path === "/api/content" ? { sections: {} } : [];
    }) as typeof apiGet;
    const repository = new ApiPortfolioRepository({ get, previewToken: async () => null });

    // What StructuredData and /llms.txt read.
    await Promise.all([
      repository.getProfile(),
      repository.getSeoContent(),
      repository.getSkills(),
      repository.getExperience(),
      repository.getProjects(),
      repository.getArticles(),
    ]);

    const tagsOf = (path: string) => calls.find((c) => c.path === path)?.options?.tags;
    expect(tagsOf("/api/content")).toEqual([TAG.content]);
    expect(tagsOf("/api/skills")).toEqual([TAG.skills]);
    expect(tagsOf("/api/experience")).toEqual([TAG.experience]);
    expect(tagsOf("/api/projects")).toEqual([TAG.projects]);
    expect(tagsOf("/api/posts")).toEqual([TAG.blog]);
  });
});

describe("refresh caches result", () => {
  const base = { refreshedAt: "2026-12-07T00:00:00Z", tags: ["skills"] };

  it("reports success only when no layer failed", () => {
    expect(refreshSummary({ ...base, redis: "ok", site: "ok" }).ok).toBe(true);
    expect(refreshSummary({ ...base, redis: "skipped", site: "ok" })).toMatchObject({ ok: true, description: expect.stringContaining("API cache") });
  });

  it("names the layer that failed", () => {
    expect(refreshSummary({ ...base, redis: "ok", site: "error" })).toMatchObject({ ok: false, description: expect.stringContaining("website cache") });
    expect(refreshSummary({ ...base, redis: "error", site: "ok" }).description).toContain("Redis");
  });
});