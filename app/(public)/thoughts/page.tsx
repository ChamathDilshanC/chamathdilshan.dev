/**
 * @file page.tsx
 * @description Thoughts index (/thoughts, formerly /blog): giant heading,
 * mono label rule, black statement band and one feature row per article.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Metadata } from "next";
import { ArticleFeatureRow } from "@/components/thoughts/article-feature-row";
import { FitText } from "@/components/ui/fit-text";
import { getRepository } from "@/content/repositories";
import { absoluteUrl, JsonLd } from "@/lib/seo";
import { siteMetadata } from "@/lib/site-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { thoughts } = await getRepository().getPageContent();
  return siteMetadata({ ...thoughts.meta, path: "/thoughts" });
}

export default async function ThoughtsPage() {
  const repository = getRepository();
  const [articles, { thoughts }, text, seo] = await Promise.all([
    repository.getArticles(),
    repository.getPageContent(),
    repository.getInterfaceText(),
    repository.getSeoContent(),
  ]);
  const heading = thoughts.heading.toUpperCase();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${thoughts.meta.title} — ${seo.siteName}`,
          url: absoluteUrl("/thoughts"),
          blogPost: articles.map((article) => ({
            "@type": "BlogPosting",
            headline: article.title,
            datePublished: article.publishedAt,
            url: absoluteUrl(`/thoughts/${article.slug}`),
          })),
        }}
      />
      <div className="bg-paper text-ink">
        <header className="px-[0.6rem] pt-[8rem] pb-6 m:pt-[8.5rem]">
          <h1>
            <FitText text={heading} em={THOUGHTS_EM * (heading.length / "THOUGHTS".length)} inset="20px" className="enter [--enter:from-bottom]" />
          </h1>
          <p className="mt-8 flex items-center gap-2 px-[0.9rem] font-plex text-label uppercase">
            <span aria-hidden="true" className="grid size-3 grid-cols-3 gap-px">
              {[1, 0, 1, 0, 1, 0, 1, 1, 0].map((on, index) => (
                <span key={index} className={on ? "bg-ink" : ""} />
              ))}
            </span>
            <span className="shrink-0">{thoughts.kicker}</span>
            <span aria-hidden="true" className="h-2 flex-1 bg-graphite" />
          </p>
        </header>
        <section aria-label="About this journal" className="bg-ink px-6 py-20 text-paper">
          <p className="text-display-l font-bold uppercase">
            {thoughts.statement[0]}
            <br />
            {thoughts.statement[1]}
          </p>
        </section>
        <div className="divide-y divide-ink/10">
          {articles.map((article, index) => (
            <ArticleFeatureRow key={article.slug} article={article} eager={index === 0} text={text.article} />
          ))}
        </div>
      </div>
    </>
  );
}

/** Em width of "THOUGHTS" in Inter 700 at -0.08em tracking. */
const THOUGHTS_EM = 5.1;
