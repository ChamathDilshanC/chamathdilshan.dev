/**
 * @file article-compact-row.tsx
 * @description Compact article row used under "More thoughts": thumbnail,
 * month, title and reading time, byline and arrow. The whole row is a link.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import Link from "next/link";
import type { Article, InterfaceText } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { ArrowRight } from "@/components/ui/icons";
import { formatMonthYear } from "@/lib/format";

export function ArticleCompactRow({ article, text }: { article: Article; text: InterfaceText["article"] }) {
  return (
    <article className="group relative grid gap-5 py-12 m:grid-cols-[17.4%_1fr_auto] m:items-center m:gap-8">
      <MediaImage asset={article.cover} alt="" sizes="(min-width: 810px) 250px, 100vw" tone="natural" frameClassName="aspect-[250/140] w-full bg-graphite" />
      <div>
        <p className="text-small font-semibold">
          <time dateTime={article.publishedAt}>{formatMonthYear(article.publishedAt)}</time>
        </p>
        <h3 className="mt-2 text-heading-2 font-bold uppercase">
          <Link href={`/thoughts/${article.slug}`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 text-small font-semibold">
          <span className="text-smoke">{text.readingTime}</span> {article.readingMinutes} {article.readingMinutes === 1 ? text.minute : text.minutes}
        </p>
      </div>
      <div className="flex items-center gap-8">
        <p className="text-small font-semibold m:text-right">
          <span className="block text-smoke">{text.writtenBy}</span>
          {article.author.name}
        </p>
        <ArrowRight className="size-9 transition-transform duration-500 ease-editorial group-hover:translate-x-2" />
      </div>
    </article>
  );
}
