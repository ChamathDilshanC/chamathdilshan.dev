/**
 * @file page.tsx
 * @description Route `/thoughts/[slug]`: one article, read from the CMS.
 *              Published slugs are prerendered at build; new ones render on
 *              first visit and are then cached (ISR). Pages revalidate when
 *              the admin publishes.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/layout/StructuredData";
import { ThoughtDetailPage } from "@/components/pages/thought-detail/template/ThoughtDetailPage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import { getRepository } from "@/content/repositories";
import fx from "@/data/fx/thought-detail.json";
import type { FxData } from "@/lib/fx/types";
import { pageMetadata } from "@/lib/seo";
import { articleNode, breadcrumbNode } from "@/lib/structured-data";
import "@/styles/pages/thought-detail.css";

/** Route parameters. */
interface Params {
  slug: string;
}

/**
 * Slugs to prerender at build: every published article. A slug published later
 * renders on its first visit and is cached from then on; an unknown one 404s.
 *
 * @returns {Promise<Params[]>} One entry per published article.
 * @example await generateStaticParams() // [{ slug: "my-article" }]
 */
export async function generateStaticParams(): Promise<Params[]> {
  const items = await getRepository().getArticles();
  return items.map(({ slug }) => ({ slug }));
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
      <StructuredData nodes={[articleNode(articles[index]), breadcrumbNode([["Thoughts", "/thoughts"], [articles[index].title, `/thoughts/${slug}`]])]} />
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
