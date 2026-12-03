/**
 * @file article-neighbours.tsx
 * @description End-of-article navigation: lime "Previous" / "Next" labels
 * with the neighbouring titles, then the pale "More thoughts" block of
 * compact rows.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import Link from "next/link";
import type { Adjacent } from "@/content/repositories";
import type { Article } from "@/content/contracts";
import { ArticleCompactRow } from "@/components/thoughts/article-compact-row";
import { FitText } from "@/components/ui/fit-text";

export function ArticleNeighbours({ adjacent }: { adjacent: Adjacent<Article> }) {
  const items = [
    { label: "Previous", article: adjacent.previous },
    { label: "Next", article: adjacent.next },
  ].filter((item): item is { label: string; article: Article } => item.article !== null);
  if (items.length === 0) return null;

  return (
    <nav aria-label="More articles" className="grid gap-10 bg-paper px-6 py-16 text-ink m:grid-cols-2 m:px-14">
      {items.map(({ label, article }) => (
        <Link key={label} href={`/thoughts/${article.slug}`} className={`group block ${label === "Next" ? "m:text-right" : ""}`}>
          <span className="inline-block bg-lime px-1 text-[clamp(2.5rem,1.5rem+3.5vw,5rem)] leading-[0.95] font-bold tracking-[-0.07em] uppercase transition-colors group-hover:bg-ink group-hover:text-lime">
            {label}
          </span>
          <span className="mt-3 block text-body font-semibold">{article.title}</span>
          <span className="block text-small text-steel">by {article.author.name}</span>
        </Link>
      ))}
    </nav>
  );
}

export function MoreThoughts({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;
  return (
    <section aria-labelledby="more-thoughts-title" className="bg-paper pt-24 text-ink">
      <h2 id="more-thoughts-title" className="px-6 text-mist">
        <FitText text="More thoughts" em={MORE_THOUGHTS_EM} className="uppercase" />
      </h2>
      <div aria-hidden="true" className="tex-vlines mt-6 h-24" />
      <div className="divide-y divide-ink/15 px-6 pb-16">
        {articles.map((article) => (
          <ArticleCompactRow key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}

/** Em width of "MORE THOUGHTS" in Inter 700 at -0.08em tracking. */
const MORE_THOUGHTS_EM = 7.9;
