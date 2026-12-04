/**
 * @file quote-feature.tsx
 * @description Home §12 on lime: a large quote revealed word by word from 15%
 * opacity (reference motion 8.3, measured), a square portrait, and a video
 * feature row (play button, title, rule, lead, mono metadata) linking to the
 * owner's real demo video.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { HomeContent, MediaAsset, Project, InterfaceText } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { RevealWords } from "@/components/motion/reveal-text";
import { PlayCircle } from "@/components/ui/icons";

interface QuoteFeatureProps {
  quote: HomeContent["quote"];
  portrait: MediaAsset;
  /** A project with a demo video, or null to omit the feature row. */
  feature: Project | null;
  text: InterfaceText["home"];
}

export function QuoteFeature({ quote, portrait, feature, text }: QuoteFeatureProps) {
  return (
    <section aria-label="Quote" className="grid gap-12 bg-lime px-6 py-16 text-ink m:grid-cols-2 m:gap-6 m:py-[3.75rem]">
      <figure className="flex flex-col justify-center m:pl-[6%]">
        <blockquote>
          <RevealWords text={quote.text} className="text-heading-1 font-bold uppercase" floor={0.15} start={0.85} end={0.55} />
        </blockquote>
        <figcaption className="mt-4 text-heading-3 font-bold uppercase">{quote.attribution}</figcaption>
      </figure>

      <div>
        <MediaImage asset={portrait} sizes="(min-width: 810px) 45vw, 100vw" frameClassName="aspect-square w-full" className="object-[50%_30%]" />
        {feature?.links.video ? (
          <a href={feature.links.video} target="_blank" rel="noopener noreferrer" className="group mt-8 block">
            <span className="flex items-center gap-4">
              <PlayCircle className="size-9 shrink-0 text-ink transition-transform duration-500 ease-editorial group-hover:scale-110" />
              <span className="text-[clamp(1.25rem,1rem+0.6vw,1.75rem)] leading-none font-bold tracking-[-0.05em] uppercase">
                {feature.title} — {text.demoCaption}
              </span>
            </span>
            <span aria-hidden="true" className="mt-3 block h-2 bg-ink" />
            <span className="mt-4 block max-w-[32rem] text-small font-bold uppercase">{feature.summary}</span>
            <span className="mt-3 block font-plex text-body uppercase">
              {feature.category} — {feature.year} — YouTube
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        ) : null}
      </div>
    </section>
  );
}
