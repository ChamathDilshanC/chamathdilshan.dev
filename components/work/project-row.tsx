/**
 * @file project-row.tsx
 * @description One full-viewport row of the work index (reference §6 "Work
 * index"): label, giant two-line title, tagline and a category/year block on
 * the left, a ruled strip, and the cover image on the right. Rows are sticky
 * cards, so each one slides over the pinned row before it. On phones the
 * cover becomes the row's background with white type on top.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import { cardImage } from "@/lib/media";
import Link from "next/link";
import type { Project, InterfaceText } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { firstSentence, shortTitle } from "@/lib/text";

interface ProjectRowProps {
  project: Project;
  /** The first row's image is above the fold. */
  eager?: boolean;
  text: InterfaceText["project"];
}

export function ProjectRow({ project, eager = false, text }: ProjectRowProps) {
  const title = shortTitle(project.title);
  return (
    <article className="relative grid h-[100svh] min-h-[560px] overflow-hidden bg-paper text-ink m:sticky m:top-0 m:grid-cols-[44.7%_7%_1fr]">
      <MediaImage
        asset={cardImage(project)}
        alt=""
        eager={eager}
        sizes="(min-width: 810px) 49vw, 100vw"
        frameClassName="absolute inset-0 m:relative m:order-3 m:mt-[60px] m:h-[min(80svh,720px)]"
        tone="mono"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/55 m:hidden" />
      <div aria-hidden="true" className="tex-hlines order-2 hidden m:mt-[60px] m:block" />

      <div className="relative order-1 flex flex-col px-5 pt-[8.5rem] pb-8 text-white m:px-6 m:pt-[8.5rem] m:text-ink">
        <p className="text-label font-semibold opacity-70">({text.overview})</p>
        <h2 className="mt-8 text-display-l font-bold uppercase [overflow-wrap:anywhere]">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 hover:text-steel max-m:hover:text-lime">
            {title}
          </Link>
        </h2>
        <p className="mt-8 max-w-[34rem] text-body font-semibold uppercase">{firstSentence(project.summary)}</p>
        <div className="mt-16 flex gap-3">
          <span aria-hidden="true" className="w-2 bg-current" />
          <div className="text-body leading-[1.15] font-semibold tracking-[-0.04em]">
            <p>{project.category}</p>
            <p>{project.tech.slice(0, 2).join(" · ")}</p>
            <p className="mt-2 text-small opacity-75">{project.year}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
