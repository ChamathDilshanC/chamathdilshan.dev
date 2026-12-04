/**
 * @file article-body.tsx
 * @description Article layout (reference "Article"): a byline column with
 * portrait and ruled lines beside the date, title, rule, dek and reading
 * time; the cover; then either the rich text body, or the classic sections:
 * opening paragraphs set large and uppercase, followed by sections that
 * alternate text and offset media across two columns.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Article, ArticleSection, MediaAsset, InterfaceText } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { ArticleCover } from "@/components/thoughts/article-cover";
import { inlineMarkdown } from "@/components/thoughts/inline-markdown";
import { RichBody } from "@/components/thoughts/rich-body";
import { formatDate } from "@/lib/format";
import { videoPoster, videoSrc } from "@/lib/media";
import { cn } from "@/lib/utils";

export function ArticleHeader({ article, text }: { article: Article; text: InterfaceText["article"] }) {
  return (
    <header className="grid gap-8 px-6 pt-24 pb-14 m:grid-cols-[13.8%_1fr] m:gap-10 m:pt-[6.25rem]">
      <div className="flex items-center gap-4 m:block">
        <MediaImage asset={article.author.avatar} alt="" sizes="200px" frameClassName="aspect-[200/250] w-20 m:w-full" className="object-[50%_20%]" />
        <p className="text-small font-semibold m:mt-4">
          <span className="block text-smoke">{text.writtenBy}</span>
          {article.author.name}
        </p>
        <div aria-hidden="true" className="tex-hlines mt-6 hidden h-60 [--line-gap:11px] m:block" />
      </div>
      <div>
        <p className="font-plex text-body text-steel uppercase">
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time> — {article.category}
        </p>
        <h1 className="mt-4 text-display-l font-bold uppercase">{article.title}</h1>
        <span aria-hidden="true" className="mt-4 block h-2 bg-graphite" />
        <p className="mt-5 max-w-[56rem] text-heading-3 font-bold uppercase">{article.excerpt}</p>
        <p className="mt-6 text-small font-semibold">
          <span className="text-smoke">{text.readingTime}</span> {article.readingMinutes} {article.readingMinutes === 1 ? text.minute : text.minutes}
        </p>
        {article.tags?.length ? (
          <p className="mt-1 text-small font-semibold">
            <span className="text-smoke">{text.tags}</span> {article.tags.join(", ")}
          </p>
        ) : null}
      </div>
    </header>
  );
}

export function ArticleContent({ article }: { article: Article }) {
  return (
    <div className="pb-24">
      <div className="px-6">
        <ArticleCover asset={article.cover} label={`${article.title} — cover video`} />
      </div>

      {article.body ? <RichBody document={article.body} /> : <ClassicSections sections={article.sections} />}
    </div>
  );
}

function ClassicSections({ sections: all }: { sections: ArticleSection[] }) {
  const [opening, ...sections] = all;
  return (
    <>
      {opening ? (
        <section aria-labelledby="section-0" className="px-6 pt-20">
          <h2 id="section-0" className="text-label font-semibold text-steel uppercase">
            {opening.title}
          </h2>
          <div className="mt-6 space-y-10 text-heading-3 font-bold uppercase">
            {opening.paragraphs.map((paragraph, index) => (
              <p key={index}>{inlineMarkdown(paragraph)}</p>
            ))}
          </div>
          {opening.images.length + opening.videos.length > 0 ? (
            // One full-width picture, or two side by side, as the editor promises.
            <div className="mt-14 grid gap-6 m:grid-cols-2 m:px-8">
              {opening.images.map((image) => (
                <MediaImage
                  key={image.src}
                  asset={image}
                  sizes={opening.images.length > 1 ? "(min-width: 810px) 50vw, 100vw" : "100vw"}
                  tone="natural"
                  frameClassName={cn("w-full bg-paper", opening.images.length > 1 ? "aspect-square" : "aspect-[16/9] m:col-span-2")}
                />
              ))}
              {opening.videos.map((video) => (
                <SectionVideo key={video.src} video={video} title={opening.title} />
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      {sections.map((section, index) => {
        const flip = index % 2 === 1;
        return (
          <section key={section.title} aria-labelledby={`section-${index + 1}`} className="grid gap-10 px-6 pt-24 m:grid-cols-2 m:gap-[7%] m:px-14">
            <div className={cn(flip && "m:order-2")}>
              <h2 id={`section-${index + 1}`} className="text-heading-3 font-bold text-graphite uppercase">
                {section.title}
              </h2>
              <div className="mt-6 max-w-[38rem] space-y-5 text-body leading-[1.4] font-medium tracking-[-0.02em] text-graphite">
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{inlineMarkdown(paragraph)}</p>
                ))}
              </div>
            </div>
            {section.images.length + section.videos.length > 0 ? (
              <div className={cn("space-y-6", flip ? "m:order-1" : "m:pt-0")}>
                {section.images.map((image, imageIndex) => (
                  <MediaImage
                    key={image.src}
                    asset={image}
                    sizes="(min-width: 810px) 40vw, 100vw"
                    tone="natural"
                    frameClassName={cn("aspect-square w-full bg-paper m:w-1/2", imageIndex % 2 === 1 && "m:ml-auto")}
                  />
                ))}
                {section.videos.map((video) => (
                  <SectionVideo key={video.src} video={video} title={section.title} />
                ))}
              </div>
            ) : null}
          </section>
        );
      })}
    </>
  );
}

function SectionVideo({ video, title }: { video: MediaAsset; title: string }) {
  return (
    <video
      controls
      playsInline
      preload="none"
      src={videoSrc(video.src)}
      poster={video.poster ?? videoPoster(video.src)}
      aria-label={video.alt || `${title} — video`}
      className="aspect-video w-full bg-ink"
    />
  );
}
