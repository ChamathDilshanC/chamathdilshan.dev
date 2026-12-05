/**
 * @file sitemap.ts
 * @description sitemap.xml for the public site. Lists only public routes
 * under their canonical (post-redirect) URLs; the admin surface and API are
 * never included. Non-production deployments publish an empty sitemap so
 * preview content cannot be discovered through it.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-03
 */
import type { MetadataRoute } from "next";
import { getRepository } from "@/content/repositories";
import { absoluteUrl, indexable, STATIC_ROUTES } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!indexable()) return [];
  const repository = getRepository();
  const [projects, articles] = await Promise.all([repository.getProjects(), repository.getArticles()]);
  const pages = STATIC_ROUTES.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : path.includes("-") ? 0.3 : 0.8,
  }));
  const work = projects.map((project) => ({
    url: absoluteUrl(`/work/${project.slug}`),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  const thoughts = articles.map((article) => ({
    url: absoluteUrl(`/thoughts/${article.slug}`),
    lastModified: article.publishedAt,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...pages, ...work, ...thoughts];
}
