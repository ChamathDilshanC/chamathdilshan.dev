/**
 * @file spotlight-section.tsx
 * @description Home §13: a pinned split (project image | paper panel with
 * title, rule, summary, date and an outline action) that a frosted-glass case
 * card scrolls over (reference motion 8.6 and 8.7). The card carries a ruled
 * strip, a two-tone heading with a lime slash, the introduction, an image,
 * a giant code and the technology list.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import Link from "next/link";
import type { HomeContent, Project, InterfaceText } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { RollText } from "@/components/ui/roll-text";

interface SpotlightSectionProps {
  text: InterfaceText["home"];
  spotlight: HomeContent["spotlight"];
  project: Project;
}

export function SpotlightSection({ spotlight, project, text }: SpotlightSectionProps) {
  const detail = project.gallery[0] ?? project.cover;
  return (
    <section aria-labelledby="spotlight-title" className="relative bg-paper text-ink">
      <div className="grid m:sticky m:top-0 m:h-[100svh] m:grid-cols-2">
        <MediaImage asset={project.cover} sizes="(min-width: 810px) 50vw, 100vw" frameClassName="min-h-[60svh] m:min-h-0" />
        <div className="flex flex-col px-6 pt-12 pb-10 m:pt-10">
          <h2 id="spotlight-title" className="text-display-m font-bold uppercase">
            {project.title}
          </h2>
          <span aria-hidden="true" className="mt-4 block h-1 bg-graphite" />
          <p className="mt-4 max-w-[38rem] text-lead font-semibold text-graphite/85 uppercase">{project.summary}</p>
          <div className="mt-10 m:mt-auto">
            <p className="text-small font-semibold text-steel">{text.shippedIn} {project.year}</p>
            <p className="text-[1.25rem] font-bold tracking-[-0.05em] uppercase">{project.category}</p>
            <Link
              href={`/work/${project.slug}`}
              className="mt-4 inline-flex border border-ink px-5 py-3 text-small font-bold uppercase transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              <RollText text={text.caseStudyLink} />
            </Link>
          </div>
        </div>
      </div>

      {/* The frosted card: pulled up over the pinned split on tablet/desktop. */}
      <div className="relative z-10 m:-mt-[42svh]">
        <article
          aria-labelledby="spotlight-card-title"
          className="grid gap-10 bg-white/60 px-6 py-16 backdrop-blur-2xl m:grid-cols-[9%_1fr] m:gap-[4%] m:pt-14 m:pb-20"
        >
          <div aria-hidden="true" className="tex-hlines hidden h-[24rem] [--line-color:rgb(5_6_9/0.25)] [--line-gap:9px] m:block" />
          <div className="min-w-0">
            <p className="text-label font-semibold uppercase">
              {spotlight.label[0]} <span className="text-lime">/</span> <span className="text-smoke">{spotlight.label[1]}</span>
            </p>
            <h3 id="spotlight-card-title" className="mt-3 text-heading-2 font-bold uppercase">
              {spotlight.heading[0]}
              <span className="text-lime">/</span>
              <br />
              <span className="text-smoke">{spotlight.heading[1]}</span>
            </h3>
            <p className="mt-6 max-w-[38rem] indent-6 text-small font-bold text-graphite uppercase">{project.introduction}</p>
            <p className="mt-6 flex items-center gap-4 text-[1.75rem] font-semibold tracking-[-0.05em]">
              <span>{project.year}</span>
              <span aria-hidden="true" className="h-px w-10 shrink bg-current m:w-24" />
              <span>{project.tech.length} {text.technologies}</span>
            </p>
            <div className="mt-16 grid gap-8 m:grid-cols-[minmax(0,38%)_1fr]">
              <MediaImage asset={detail} alt="" sizes="(min-width: 810px) 30vw, 100vw" frameClassName="aspect-[4/5] w-full" />
              <div className="flex flex-col">
                <p className="text-[1.25rem] font-semibold tracking-[-0.05em] uppercase">{project.title}</p>
                <p aria-hidden="true" className="mt-auto text-[clamp(5rem,2rem+12vw,15rem)] leading-[0.8] font-bold tracking-[-0.08em]">
                  {spotlight.code}
                </p>
                <ul className="mt-8 text-small font-bold uppercase" aria-label="Technologies">
                  {project.tech.slice(0, 6).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
