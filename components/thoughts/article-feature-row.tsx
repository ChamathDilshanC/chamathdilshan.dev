/**
 * @file article-feature-row.tsx
 * @description Thoughts index row (reference "Thoughts index"): mono date,
 * large title, rule, uppercase excerpt and byline on the left; the cover
 * pinned on the right (with a ruled edge) while the row scrolls.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import Link from "next/link";
import type { Article, InterfaceText } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { formatDate } from "@/lib/format";

interface ArticleFeatureRowProps {
  text: InterfaceText["article"];
  article: Article;
  eager?: boolean;
}

export function ArticleFeatureRow({ article, eager = false, text }: ArticleFeatureRowProps) {
  return (
    <article className="group relative grid gap-10 px-6 py-16 m:grid-cols-[minmax(0,48.3%)_1fr] m:gap-6 m:py-0">
      <div className="flex flex-col m:min-h-[115svh] m:py-14">
        <p className="font-plex text-body text-steel uppercase">
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </p>
        <h2 className="mt-6 text-heading-1 font-bold uppercase">
          <Link href={`/thoughts/${article.slug}`} className="after:absolute after:inset-0 group-hover:text-steel">
            {article.title}
          </Link>
        </h2>
        <span aria-hidden="true" className="mt-3 block h-1.5 bg-graphite" />
        <p className="mt-5 max-w-[38rem] text-lead font-semibold text-graphite uppercase">{article.excerpt}</p>
        <div className="mt-12 m:mt-auto">
          <MediaImage asset={article.author.avatar} alt="" sizes="52px" frameClassName="h-16 w-[3.25rem]" className="object-[50%_20%]" />
          <p className="mt-4 text-small font-semibold text-steel uppercase">
            {text.by} {article.author.name} · {article.readingMinutes} {text.minRead}
          </p>
        </div>
      </div>
      <div className="relative -order-1 m:order-none">
        <div className="relative m:sticky m:top-[60px]">
          <MediaImage
            asset={article.cover}
            alt=""
            eager={eager}
            sizes="(min-width: 810px) 50vw, 100vw"
            tone="natural"
            frameClassName="aspect-[696/540] w-full bg-graphite transition-[filter] duration-700 group-hover:brightness-110"
          />
          <div aria-hidden="true" className="tex-vlines absolute inset-y-0 right-0 w-[8.5%] [--line-color:rgb(255_255_255/0.45)] [--line-gap:6px]" />
        </div>
      </div>
    </article>
  );
}
