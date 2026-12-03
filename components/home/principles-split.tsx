/**
 * @file principles-split.tsx
 * @description Home §4: sticky split. The left photograph (label row,
 * inverted tag, giant heading) stays pinned while the right column scrolls:
 * a fog panel with a two-tone heading and two "CAT" cards, then a dark image
 * panel whose statement reveals word by word. Phones stack the panels.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { HomeContent } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { RevealWords } from "@/components/motion/reveal-text";
import { BarsGlyph } from "@/components/ui/icons";

export function PrinciplesSplit({ principles }: { principles: HomeContent["principles"] }) {
  const [darkLine, ...lightLines] = principles.panelTitle;
  return (
    <section aria-labelledby="principles-title" className="relative grid bg-ink m:grid-cols-[51.67%_1fr]">
      <div className="relative min-h-[100svh] m:sticky m:top-0 m:h-[100svh]">
        <MediaImage asset={principles.image} sizes="(min-width: 810px) 52vw, 100vw" frameClassName="absolute inset-0" className="object-[50%_30%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
        {/* Ruled strip along the image's inner edge. */}
        <div aria-hidden="true" className="tex-hlines absolute inset-y-0 right-0 hidden w-[13%] [--line-color:rgb(255_255_255/0.35)] [--line-gap:6px] m:block" />
        <div className="absolute inset-x-6 bottom-[12%] text-white">
          <p className="flex items-center gap-4 text-label font-semibold uppercase">
            <span>{principles.eyebrow[0]}</span>
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            <span>{principles.eyebrow[1]}</span>
          </p>
          <p className="mt-3 w-fit bg-white px-0.5 text-[1.25rem] leading-tight font-semibold tracking-[-0.06em] text-ink uppercase">
            {principles.tag}
          </p>
          <h2 id="principles-title" className="mt-4 text-display-l font-bold uppercase">
            {principles.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>
      </div>

      <div>
        <div className="bg-fog px-6 pt-24 pb-16 text-ink m:min-h-[50svh] m:pt-[6.5rem]">
          <h3 className="text-display-l font-bold uppercase">
            <span className="block">{darkLine}</span>
            {lightLines.map((line) => (
              <span key={line} className="block text-smoke">
                {line}
              </span>
            ))}
          </h3>
          <ul className="mt-16 grid gap-10 l:grid-cols-2 l:gap-20">
            {principles.cards.map((card) => (
              <li key={card.label}>
                <p className="flex items-center justify-between text-small font-semibold">
                  {card.label}
                  <BarsGlyph />
                </p>
                <span aria-hidden="true" className="mt-2 block h-1.5 bg-graphite" />
                <p className="mt-4 max-w-[22rem] font-plex text-label leading-[1.25] uppercase">{card.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative flex min-h-[100svh] items-end bg-ink px-6 pb-16">
          <MediaImage asset={principles.panelImage} sizes="(min-width: 810px) 48vw, 100vw" frameClassName="absolute inset-0" tone="mono-dark" />
          <RevealWords
            text={principles.panelStatement}
            className="relative text-heading-3 font-bold text-fog uppercase"
            floor={0.25}
            start={0.95}
            end={0.7}
          />
        </div>
      </div>
    </section>
  );
}
