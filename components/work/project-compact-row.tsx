/**
 * @file project-compact-row.tsx
 * @description Compact project row used under "More projects": thumbnail,
 * title, tagline, tag block over a bar, year and an arrow. The whole row is
 * one link target; the arrow nudges on hover.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import { cardImage } from "@/lib/media";
import Link from "next/link";
import type { Project } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { ArrowRight } from "@/components/ui/icons";
import { firstSentence, shortTitle } from "@/lib/text";

export function ProjectCompactRow({ project }: { project: Project }) {
  return (
    <article className="group relative grid gap-5 py-10 m:grid-cols-[17.4%_1fr_auto] m:items-center m:gap-8 l:grid-cols-[17.4%_1fr_18rem]">
      <MediaImage asset={cardImage(project)} alt="" sizes="(min-width: 810px) 250px, 100vw" frameClassName="aspect-[250/140] w-full" />
      <div>
        <h3 className="text-heading-2 font-bold uppercase [overflow-wrap:anywhere]">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0">
            {shortTitle(project.title)}
          </Link>
        </h3>
        <p className="mt-3 max-w-[40rem] text-body font-semibold uppercase">{firstSentence(project.summary)}</p>
      </div>
      <div className="flex items-center justify-between gap-6">
        <div>
          <ul className="text-small leading-[1.05] font-semibold">
            {project.tech.slice(0, 3).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <span aria-hidden="true" className="mt-1.5 block h-1 w-[6.5rem] bg-graphite" />
          <p className="mt-2 text-label font-semibold text-steel">{project.year}</p>
        </div>
        <ArrowRight className="size-9 transition-transform duration-500 ease-editorial group-hover:translate-x-2" />
      </div>
    </article>
  );
}
