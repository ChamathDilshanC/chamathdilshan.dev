/**
 * @file page.tsx
 * @description Article page (/thoughts/[slug], formerly /blog/[slug]).
 * Unknown slugs render the 404 page.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleContent, ArticleHeader } from "@/components/thoughts/article-body";
import { ArticleNeighbours, MoreThoughts } from "@/components/thoughts/article-neighbours";
import { getRepository } from "@/content/repositories";
import { videoPoster } from "@/lib/media";
import { relatedArticles } from "@/lib/related";
import { absoluteUrl, JsonLd } from "@/lib/seo";
import { siteMetadata } from "@/lib/site-metadata";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

function coverImage(cover: { kind: string; src: string; poster?: string | null }): string {
  if (cover.kind === "image") return cover.src;
  return cover.poster ?? videoPoster(cover.src) ?? cover.src;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getRepository().getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  return siteMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/thoughts/${article.slug}`,
    image: coverImage(article.cover),
    type: "article",
    publishedTime: article.publishedAt,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const repository = getRepository();
  const article = await repository.getArticleBySlug(slug);
  if (!article) notFound();
  const [adjacent, all, text] = await Promise.all([repository.getAdjacentArticles(slug), repository.getArticles(), repository.getInterfaceText()]);
  const more = relatedArticles(article, all);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          image: coverImage(article.cover),
          url: absoluteUrl(`/thoughts/${article.slug}`),
          mainEntityOfPage: absoluteUrl(`/thoughts/${article.slug}`),
          author: { "@type": "Person", name: article.author.name, url: absoluteUrl("/about") },
          articleSection: article.category,
          ...(article.tags?.length ? { keywords: article.tags.join(", ") } : {}),
        }}
      />
      <article className="bg-white text-ink">
        <ArticleHeader article={article} text={text.article} />
        <ArticleContent article={article} />
      </article>
      <ArticleNeighbours adjacent={adjacent} text={text.article} />
      <MoreThoughts articles={more} text={text.article} />
    </>
  );
}
