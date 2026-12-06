/**
 * @file route.ts
 * @description On-demand revalidation endpoint. The FastAPI backend calls this after
 *              every successful admin mutation, and with no tags and no paths to
 *              check that both projects share the secret. See CACHING.md §8.3 and §10.
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-07
 */

import { revalidatePath, revalidateTag } from "next/cache";
import { after, NextRequest, NextResponse } from "next/server";
import { getRepository } from "@/content/repositories";
import { detailPaths, warmPages } from "@/lib/warm";

export const dynamic = "force-dynamic";

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * Drops the cached data and pages the backend names, then rebuilds the
 * affected pages in the background (`after`).
 *
 * A request naming no tags and no paths is the API's secret check (its
 * admin "Page revalidation" status): it is answered 200 with `probe: true`
 * and drops or rebuilds nothing.
 *
 * @param req - JSON `{ tags, paths }` with the `x-revalidate-secret` header.
 * @returns `{ revalidated, tags, paths, at }`; 403 on a wrong secret, 400 on bad JSON,
 *          500 when no secret is configured.
 * @example
 * // POST /api/revalidate  { "tags": ["content"], "paths": ["/"] }
 */
export async function POST(req: NextRequest) {
  // Read per request, so a rotated secret applies without a rebuild.
  const secret = process.env.CACHE_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "not_configured" }, { status: 500 });
  }

  const provided = req.headers.get("x-revalidate-secret") ?? "";
  if (!timingSafeEqual(provided, secret)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  let body: { tags?: unknown; paths?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const tags = Array.isArray(body.tags) ? body.tags.filter((t): t is string => typeof t === "string") : [];
  const paths = Array.isArray(body.paths) ? body.paths.filter((p): p is string => typeof p === "string") : [];

  if (tags.length === 0 && paths.length === 0) {
    return NextResponse.json({ revalidated: false, probe: true, at: Date.now() }, { headers: { "Cache-Control": "no-store" } });
  }

  // { expire: 0 } — the content just changed, so drop the entries now rather
  // than letting them ride out a cacheLife profile. (Next 16 requires the
  // second argument.)
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
  for (const path of paths) revalidatePath(path);

  // Rebuild the affected pages now, after the response is sent, so the first
  // visitor gets a stored page instead of waiting for the rebuild (1-2 s).
  const origin = req.nextUrl.origin;
  after(async () => {
    let details: string[] = [];
    try {
      const repository = getRepository();
      const [projects, articles] = await Promise.all([repository.getProjects(), repository.getArticles()]);
      details = detailPaths(tags, { projects: projects.map((p) => p.slug), articles: articles.map((a) => a.slug) });
    } catch {
      // Lists unavailable: warm the paths the backend named only.
    }
    await warmPages(origin, [...paths, ...details]);
  });


  return NextResponse.json(
    { revalidated: true, tags, paths, at: Date.now() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
