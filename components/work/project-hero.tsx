/**
 * @file project-hero.tsx
 * @description Case-study hero (reference detail §1 and §7): full-viewport
 * cover with an INDX label and tagline, a giant two-tone title (white, then
 * lime), side labels, an indented paragraph and a faded giant year. The
 * `closing` variant repeats it at the end of the page with the live-project
 * action and a word reveal instead of the entrance animation.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Project, InterfaceText } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { RevealWords } from "@/components/motion/reveal-text";
import { HighlightLink } from "@/components/ui/highlight-link";
import { vars } from "@/lib/style";
import { afterFirstSentence, firstSentence, shortTitle, splitLines } from "@/lib/text";

interface ProjectHeroProps {
  project: Project;
  variant?: "opening" | "closing";
  text: InterfaceText["project"];
}

/** The best public link for a project: live site, then demo video, then source. */
export function primaryLink(project: Project, text: InterfaceText["project"]): { href: string; label: string } | null {
  if (project.links.live) return { href: project.links.live, label: text.liveLink };
  if (project.links.video) return { href: project.links.video, label: text.demoLink };
  if (project.links.repository) return { href: project.links.repository, label: text.sourceLink };
  return null;
}

export function ProjectHero({ project, variant = "opening", text }: ProjectHeroProps) {
  const [top, bottom] = splitLines(shortTitle(project.title));
  const opening = variant === "opening";
  const link = primaryLink(project, text);
  const TitleTag = opening ? "h1" : "p";
  // A one-sentence summary would print twice (tagline and paragraph), so the
  // tagline falls back to the category in that case.
  const rest = afterFirstSentence(project.summary);
  const tagline = rest ? firstSentence(project.summary) : project.category;
  const paragraph = rest || project.summary;

  return (
    <section
      aria-label={opening ? undefined : `${project.title} — summary`}
      aria-labelledby={opening ? "project-title" : undefined}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-ink px-6 py-28 text-white"
    >
      <MediaImage
        asset={project.cover}
        alt=""
        eager={opening}
        quality={85}
        sizes="100vw"
        tone="mono-dark"
        frameClassName={opening ? "enter absolute inset-0 [--enter-duration:1.4s] [--enter:fade-in]" : "absolute inset-0"}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/25 to-transparent" />

      <div className="relative m:ml-[14%]">
        {opening ? (
          <>
            <p className="enter flex items-center gap-3 text-label font-semibold text-lime uppercase" style={vars({ "--enter-delay": "0.2s" })}>
              {text.index} <span aria-hidden="true" className="h-px w-8 bg-white/70" />
            </p>
            <p className="enter mt-2 text-body font-semibold tracking-[-0.05em]" style={vars({ "--enter-delay": "0.3s" })}>
              {tagline}
            </p>
          </>
        ) : null}
        <TitleTag id={opening ? "project-title" : undefined} className="mt-8 text-[clamp(3.25rem,1.6rem+7vw,8.75rem)] leading-[0.82] font-extrabold tracking-[-0.075em] uppercase [overflow-wrap:anywhere]">
          <span className="block overflow-clip">
            <span className={opening ? "enter block [--enter:from-bottom]" : "block"} style={vars({ "--enter-delay": "0.15s" })}>
              {top}
            </span>
          </span>
          {bottom ? (
            <span className="block overflow-clip pl-[8%]">
              <span className={opening ? "enter block text-lime [--enter:from-bottom]" : "block"} style={vars({ "--enter-delay": "0.28s" })}>
                {bottom}
              </span>
            </span>
          ) : null}
          <span className="sr-only"> — {project.title}</span>
        </TitleTag>
        {opening ? (
          <p className="enter mt-8 max-w-[44rem] indent-[6rem] text-lead font-semibold tracking-[-0.05em]" style={vars({ "--enter-delay": "0.5s" })}>
            {paragraph}
          </p>
        ) : (
          <RevealWords text={paragraph} className="mt-10 max-w-[48rem] indent-[10rem] text-heading-3 font-bold uppercase" floor={0.35} />
        )}
        {!opening && link ? <HighlightLink href={link.href} label={link.label} className="mt-8" /> : null}
      </div>

      {opening ? (
        <>
          <p className="absolute top-[64%] left-6 hidden text-small font-semibold m:block">
            {project.category}
          </p>
          <p className="absolute top-[64%] right-6 hidden text-right text-small font-semibold m:block">
            {text.released} <span className="block font-normal opacity-80">{project.year}</span>
          </p>
          <p aria-hidden="true" className="absolute right-6 -bottom-[0.18em] text-[clamp(6rem,4rem+10vw,17rem)] leading-none font-bold tracking-[-0.08em] text-white/15">
            {project.year}
          </p>
        </>
      ) : null}
    </section>
  );
}
