/**
 * @file case-study.tsx
 * @description The body of a project page between the two heroes (reference
 * detail §2–§6): intro statement with the live action, a vertical-lines band,
 * the metadata row, the pinned character-reveal introduction on grain, and
 * the purpose / challenge / approach / architecture / features blocks.
 * Blocks without data (e.g. no recorded challenge) are skipped rather than
 * padded with invented copy.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { InterfaceText, Project } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { InView } from "@/components/motion/in-view";
import { RevealChars } from "@/components/motion/reveal-text";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { DoubleArrow } from "@/components/ui/icons";
import { primaryLink } from "@/components/work/project-hero";
import { indexLabel } from "@/lib/format";
import { videoPoster, videoSrc } from "@/lib/media";
import { vars } from "@/lib/style";
import { afterFirstSentence, breakAfterSlashes, firstSentence, shortTitle } from "@/lib/text";

type Words = { project: Project; text: InterfaceText["project"] };

function SectionLabel({ children }: { children: string }) {
  return <p className="text-label font-semibold opacity-60">({children})</p>;
}

/** White intro: title line, tagline, dotted rule, statement and the primary action. */
export function CaseIntro({ project, text }: Words) {
  const link = primaryLink(project, text);
  return (
    <section aria-label="Overview" className="bg-white px-6 pt-28 pb-6 text-ink">
      <SectionLabel>{text.overview}</SectionLabel>
      <p className="mt-10 text-display-l font-bold uppercase [overflow-wrap:anywhere]">{shortTitle(project.title)}</p>
      <p className="mt-10 text-body font-semibold uppercase">{project.category}</p>
      <hr className="rule-dotted mt-16 border-0 text-ink/40" />
      <div className="mt-8 grid gap-10 m:grid-cols-[1fr_22rem] m:gap-16">
        <p className="max-w-[42rem] text-heading-2 font-bold uppercase">{firstSentence(project.purpose ?? project.introduction)}</p>
        {link ? (
          <div className="flex flex-col justify-between gap-6">
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between text-[1.5rem] font-semibold tracking-[-0.05em] uppercase"
            >
              {link.label}
              <DoubleArrow className="transition-transform duration-500 ease-editorial group-hover:translate-x-2" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="text-label font-semibold uppercase">
              {text.exploreFirst}
              <br />
              {text.exploreSecond}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Four-up facts row: value over hairline over label. */
export function CaseMeta({ project, text }: Words) {
  const facts = [
    { label: text.typeOfWork, value: [project.category] },
    { label: text.builtWith, value: project.tech.slice(0, 3) },
    { label: text.source, value: [project.links.repository ? text.openSource : text.privateSource] },
    { label: text.released, value: [project.year] },
  ];
  return (
    <section aria-label="Project facts" className="bg-white text-ink">
      <div aria-hidden="true" className="tex-vlines h-60 [--line-color:rgb(5_6_9/0.1)]" />
      <dl className="grid grid-cols-2 gap-x-6 gap-y-12 px-6 pt-20 pb-28 [overflow-wrap:break-word] l:flex l:justify-between">
        {facts.map((fact, index) => (
          // Label first in the DOM (valid <dl> order); shown under the value.
          <div key={fact.label} className={`flex flex-col-reverse ${index === 3 ? "l:text-right" : ""}`}>
            <dt className="mt-3 border-t border-ink/30 pt-5 text-label font-semibold text-steel uppercase">{fact.label}</dt>
            <dd className="text-body leading-[1.12] font-semibold tracking-[-0.05em]">
              {fact.value.map((line) => (
                <span key={line} className="block">
                  {breakAfterSlashes(line)}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Dark grain panel whose introduction reveals letter by letter while pinned. */
export function CaseIntroduction({ project, text }: Words) {
  return (
    <ScrollProgress as="section" aria-label={text.introduction} start={0} end={1} className="tex-grain relative bg-gradient-to-b from-ink to-[#2a2a2a] text-paper m:h-[230svh]">
      <div className="relative z-[1] flex flex-col justify-center px-6 py-24 m:sticky m:top-0 m:h-[100svh]">
        <SectionLabel>{text.introduction}</SectionLabel>
        <RevealChars driven text={project.introduction} className="mt-10 text-heading-1 font-bold uppercase m:ml-[6.7%] m:max-w-[80rem]" floor={0.14} />
      </div>
    </ScrollProgress>
  );
}

interface StoryBlockProps {
  label: string;
  text: string;
  image?: Project["cover"];
  align?: "left" | "right";
}

function StoryBlock({ label, text, image, align = "left" }: StoryBlockProps) {
  const lead = firstSentence(text);
  const rest = afterFirstSentence(text);
  return (
    <section aria-label={label} className="grid gap-12 bg-white px-6 py-24 text-ink m:grid-cols-2 m:gap-6">
      <InView className={align === "right" ? "m:order-2 m:pl-6" : undefined}>
        <div className="inview-item">
          <SectionLabel>{label}</SectionLabel>
        </div>
        <p className="inview-item mt-10 text-heading-2 font-bold uppercase" style={vars({ "--i": 1 })}>
          {lead}
        </p>
        {rest ? (
          <p className="inview-item mt-10 max-w-[48rem] text-body font-semibold uppercase" style={vars({ "--i": 2 })}>
            {rest}
          </p>
        ) : null}
      </InView>
      {image ? (
        <MediaImage asset={image} alt="" sizes="(min-width: 810px) 50vw, 100vw" tone="natural" frameClassName="aspect-[3/2] w-full bg-paper self-start" className="object-top" />
      ) : null}
    </section>
  );
}

/** Purpose, challenge and approach, then architecture and features. */
export function CaseStory({ project, text }: Words) {
  const results = project.results ?? [];
  // The first gallery picture illustrates the challenge; the rest get their own grid.
  const gallery = project.challenge ? project.gallery.slice(1) : project.gallery;
  return (
    <>
      {project.audience ? <StoryBlock label={text.audience} text={project.audience} /> : null}
      {project.challenge ? <StoryBlock label={text.challenge} text={project.challenge} image={project.gallery[0] ?? project.cover} align="right" /> : null}
      {project.approach ? <StoryBlock label={text.solution} text={project.approach} /> : null}

      {results.length > 0 ? (
        <section aria-labelledby="results-title" className="bg-ink px-6 py-24 text-fog">
          <h2 id="results-title" className="text-label font-semibold opacity-70">
            ({text.results})
          </h2>
          <dl className="mt-12 grid gap-x-6 gap-y-12 m:grid-cols-2 l:grid-cols-4">
            {results.map((result) => (
              // Label first in the DOM (valid <dl> order); shown under the value.
              <div key={result.label} className="flex min-w-0 flex-col-reverse justify-end">
                <dt className="mt-3 border-t border-white/30 pt-5 text-label font-semibold uppercase">{result.label}</dt>
                <dd className="text-display-m font-bold uppercase [overflow-wrap:anywhere]">{result.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {project.architecture.length > 0 ? (
        <section aria-labelledby="architecture-title" className="bg-paper px-6 py-24 text-ink">
          <SectionLabel>{text.architecture}</SectionLabel>
          <h2 id="architecture-title" className="mt-10 text-display-m font-bold uppercase">
            {text.architectureHeading}
          </h2>
          <InView as="ol" className="mt-16 grid gap-12 l:grid-cols-3 l:gap-6">
            {project.architecture.map((part, index) => (
              <li key={part.title} className="inview-item min-w-0" style={vars({ "--i": index })}>
                <p className="font-plex text-label text-steel uppercase">
                  {text.part} {indexLabel(index + 1, 2)}
                </p>
                <span aria-hidden="true" className="relative mt-2 block h-1 bg-graphite/20">
                  <span className="absolute inset-y-0 left-0 w-2.5 bg-ink" />
                </span>
                <h3 className="mt-5 text-[1.5rem] leading-none font-bold tracking-[-0.05em] uppercase">{part.title}</h3>
                <p className="mt-4 font-plex text-small leading-[1.35] [overflow-wrap:anywhere]">{part.body}</p>
              </li>
            ))}
          </InView>
        </section>
      ) : null}

      {project.features.length > 0 || project.techStack.length > 0 ? (
        <section aria-labelledby="features-title" className="grid gap-16 bg-white px-6 py-24 text-ink m:grid-cols-2 m:gap-6">
          {project.features.length > 0 ? (
            <div>
              <SectionLabel>{text.achievements}</SectionLabel>
              <h2 id="features-title" className="mt-10 text-heading-2 font-bold uppercase">
                {text.features}
              </h2>
              <ul className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
                {project.features.map((feature) => (
                  <li key={feature} className="py-4 text-body font-semibold">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <h2 id="features-title" className="sr-only">
              {text.technologies}
            </h2>
          )}
          <div className="m:pl-6">
            <SectionLabel>{text.stack}</SectionLabel>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 [overflow-wrap:break-word]">
              {(project.techStack.length > 0 ? project.techStack : [{ group: text.technologies, items: project.tech }]).map((group) => (
                <div key={group.group}>
                  <dt className="font-plex text-label text-steel uppercase">{group.group}</dt>
                  <dd className="mt-2 border-t-4 border-graphite pt-3 text-body leading-[1.25] font-semibold">
                    {group.items.map((item) => (
                      <span key={item} className="block">
                        {breakAfterSlashes(item)}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      {gallery.length > 0 ? (
        <section aria-labelledby="gallery-title" className="bg-paper px-6 py-24 text-ink">
          <h2 id="gallery-title" className="text-label font-semibold opacity-70">
            ({text.gallery})
          </h2>
          <ul className="mt-12 grid gap-6 m:grid-cols-2">
            {gallery.map((item, index) => (
              <li key={`${item.src}-${index}`} className="min-w-0">
                {item.kind === "video" ? (
                  <video
                    controls
                    playsInline
                    preload="none"
                    src={videoSrc(item.src)}
                    poster={item.poster ?? videoPoster(item.src)}
                    aria-label={item.alt}
                    className="aspect-[3/2] w-full bg-ink"
                  />
                ) : (
                  <MediaImage asset={item} sizes="(min-width: 810px) 50vw, 100vw" tone="natural" frameClassName="aspect-[3/2] w-full bg-white" className="object-top" />
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
