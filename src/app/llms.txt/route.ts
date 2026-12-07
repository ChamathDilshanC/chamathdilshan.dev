/**
 * @file route.ts
 * @description GET /llms.txt: the site summarised in markdown for AI
 *              assistants and answer engines. Prerendered, and refreshed with
 *              the same cache tags as the pages when the admin publishes.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-08
 */

import { getRepository } from "@/content/repositories";
import { buildLlmsTxt } from "@/lib/llms";

export const dynamic = "force-static";

/**
 * Serves llms.txt.
 *
 * @returns A `text/plain` markdown response.
 * @example // GET /llms.txt → "# Chamath Dilshan\n\n> …"
 */
export async function GET(): Promise<Response> {
  const repository = getRepository();
  const [profile, seo, projects, articles, skills, credentials] = await Promise.all([
    repository.getProfile(),
    repository.getSeoContent(),
    repository.getProjects().catch(() => []),
    repository.getArticles().catch(() => []),
    repository.getSkills().catch(() => []),
    repository.getCredentials().catch(() => []),
  ]);
  return new Response(buildLlmsTxt({ profile, seo, projects, articles, skills, credentials }), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
