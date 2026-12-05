/**
 * @file related.ts
 * @description Picks the articles suggested under an article.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import type { Article } from "@/content/contracts";

/**
 * @param current - The article being read.
 * @param all - Every article, newest first.
 * @param limit - How many to suggest.
 * @returns Others ranked by shared tags, then same category; ties keep the
 * newest-first order, so untagged sites simply see the latest articles.
 */
export function relatedArticles(current: Article, all: readonly Article[], limit = 3): Article[] {
  const tags = new Set((current.tags ?? []).map((tag) => tag.toLowerCase()));
  const score = (other: Article) =>
    (other.tags ?? []).filter((tag) => tags.has(tag.toLowerCase())).length * 2 +
    (current.category && other.category === current.category ? 1 : 0);
  return all
    .filter((other) => other.slug !== current.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}
