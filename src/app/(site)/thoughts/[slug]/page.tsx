/**
 * @file page.tsx
 * @description Route `/thoughts/[slug]`: one article, read from the CMS.
 *              Rendered per request (CSP nonce, see SiteDocument); CMS reads
 *              are cached and revalidated when the admin publishes.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ThoughtDetailPage } from "@/components/pages/thought-detail/template/ThoughtDetailPage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import { getRepository } from "@/content/repositories";
import fx from "@/data/fx/thought-detail.json";
import type { FxData } from "@/lib/fx/types";
import { pageMetadata } from "@/lib/seo";
import "@/styles/pages/thought-detail.css";

/** Route parameters. */
interface Params {
  slug: string;
}

/**
 * SEO metadata of the requested article (title, excerpt, cover, publish date).
 *
 * @param {{ params: Promise<Params> }} props - Route props.
 * @returns {Promise<Metadata>} Page metadata.
 */
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getRepository().getArticleBySlug(slug);
  if (!article) return { title: "Article not found", robots: { index: false } };
  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/thoughts/${slug}`,
    image: article.cover.src || null,
    type: "article",
    publishedTime: article.publishedAt,
  });
}

/**
 * Renders an article.
 *
 * @param {{ params: Promise<Params> }} props - Route props.
 * @returns {Promise<React.JSX.Element>} The page.
 * @throws {Error} Triggers the 404 page (via `notFound()`) for unknown slugs.
 */
export default async function Page({ params }: { params: Promise<Params> }): Promise<React.JSX.Element> {
  const { slug } = await params;
  const articles = await getRepository().getArticles();
  const index = articles.findIndex((a) => a.slug === slug);
  if (index === -1) notFound();
  // Articles are newest first, so the one published before this is the next entry.
  const previous = articles[index + 1] ?? null;
  return (
    <>
      <ThoughtDetailPage article={articles[index]} more={articles.filter((a) => a.slug !== slug)} previous={previous} />
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
