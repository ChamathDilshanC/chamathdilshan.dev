/**
 * @file warm.ts
 * @description Rebuilds pages right after an on-demand revalidation, so the
 *              first visitor after an admin save gets a ready page from the
 *              edge instead of waiting for the rebuild.
 * @author ChamathDilshanC
 * @created 2026-12-06
 * @lastModified 2026-12-06
 */

/** Most pages one revalidation warms (the site has far fewer). */
export const WARM_LIMIT = 40;

/** Pages rebuilt at the same time, to keep the API load small. */
const CONCURRENCY = 3;

/** Longest wait for one page; a slow rebuild still finishes on its own. */
const TIMEOUT_MS = 20_000;

/** Tags whose change touches every case study (`/work/<slug>`). */
const PROJECT_TAGS = new Set(["content", "projects"]);

/** Tags whose change touches every article (`/thoughts/<slug>`). */
const ARTICLE_TAGS = new Set(["content", "blog"]);

/**
 * Keeps only same-site page paths, once each, at most `WARM_LIMIT`.
 *
 * @param paths - Candidate paths (from the backend and the content lists).
 * @returns Clean, de-duplicated paths such as `/work/jobmail-studio`.
 * @example
 * warmablePaths(["/", "/", "//evil.test", "https://x.test/", "/work"]); // ["/", "/work"]
 */
export function warmablePaths(paths: readonly string[]): string[] {
  const seen = new Set<string>();
  for (const path of paths) {
    // A leading "//" or "/\" would leave the site's origin.
    if (!path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\")) continue;
    seen.add(path);
    if (seen.size >= WARM_LIMIT) break;
  }
  return [...seen];
}

/**
 * The detail pages a set of revalidated tags makes stale. Section saves
 * (`content`) touch every page; project and article saves touch their own.
 *
 * @param tags - Tags just revalidated.
 * @param slugs - Published project and article slugs.
 * @returns Paths of the affected detail pages.
 * @example
 * detailPaths(["projects"], { projects: ["mediqueue"], articles: ["evals"] }); // ["/work/mediqueue"]
 */
export function detailPaths(
  tags: readonly string[],
  slugs: { projects: readonly string[]; articles: readonly string[] },
): string[] {
  const projects = tags.some((tag) => PROJECT_TAGS.has(tag) || tag.startsWith("project:"));
  const articles = tags.some((tag) => ARTICLE_TAGS.has(tag) || tag.startsWith("post:"));
  return [
    ...(projects ? slugs.projects.map((slug) => `/work/${slug}`) : []),
    ...(articles ? slugs.articles.map((slug) => `/thoughts/${slug}`) : []),
  ];
}

/**
 * Requests each page once so the host rebuilds and stores it. Never throws:
 * a page that fails to warm is rebuilt by its first visitor, as before.
 *
 * @param origin - The site's own origin, e.g. `https://www.chamathdilshan.com`.
 * @param paths - Page paths to rebuild (see `warmablePaths`).
 * @param fetcher - `fetch`, replaceable in tests.
 * @returns How many pages answered 200.
 * @example
 * after(() => warmPages(req.nextUrl.origin, ["/", "/work"]));
 */
export async function warmPages(
  origin: string,
  paths: readonly string[],
  fetcher: typeof fetch = fetch,
): Promise<number> {
  const queue = warmablePaths(paths);
  let ok = 0;
  const worker = async () => {
    for (let path = queue.shift(); path !== undefined; path = queue.shift()) {
      try {
        const res = await fetcher(new URL(path, origin), {
          cache: "no-store",
          // Redirecting routes (/about, /blog) have nothing to rebuild.
          redirect: "manual",
          signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        if (res.status === 200) ok += 1;
        // Read the body so the connection is released.
        await res.arrayBuffer().catch(() => undefined);
      } catch {
        // Timed out or unreachable: the first visitor rebuilds it instead.
      }
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  return ok;
}
