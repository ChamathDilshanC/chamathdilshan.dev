/**
 * @file unknown-split.tsx
 * @description Home §9: a pinned portrait on the left (keyword list, and a
 * statement that changes half-way through the section) while a fog panel of
 * headings, copy and a second image scrolls on the right. Phones stack it.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { HomeContent } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { ScrollProgress } from "@/components/motion/scroll-progress";

export function UnknownSplit({ unknown }: { unknown: HomeContent["unknown"] }) {
  return (
    <ScrollProgress as="section" aria-labelledby="unknown-title" start={0} end={1} className="grid bg-fog m:grid-cols-[48.3%_1fr]">
      <div className="relative min-h-[100svh] overflow-hidden m:sticky m:top-0 m:h-[100svh]">
        <MediaImage asset={unknown.image} sizes="(min-width: 810px) 49vw, 100vw" frameClassName="absolute inset-0" className="object-[50%_20%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/20" />
        <div aria-hidden="true" className="tex-vlines absolute inset-y-0 right-[2%] hidden w-[13%] [--line-color:rgb(255_255_255/0.4)] [--line-gap:7px] m:block" />
        <ul className="absolute top-20 left-6 text-[1.125rem] leading-[1.1] font-semibold tracking-[-0.05em] text-white uppercase" aria-label="What I measure">
          {unknown.keywords.map((keyword) => (
            <li key={keyword}>{keyword}</li>
          ))}
        </ul>
        {/* Two statements share the corner; --p (section progress) cross-fades them. */}
        <p className="swap-first absolute right-6 bottom-12 left-6 text-[clamp(2.25rem,0.8rem+4vw,5.25rem)] leading-[0.98] font-bold tracking-[-0.065em] text-white uppercase">
          {unknown.imageStatement.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <p className="swap-second absolute right-6 bottom-12 left-6 text-heading-1 font-bold text-white uppercase">
          {unknown.closingImageStatement.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>

      <div className="min-w-0 px-6 pt-20 pb-24 text-graphite m:pt-14">
        <h2 id="unknown-title" className="font-bold uppercase">
          <span className="block text-heading-1">{unknown.titleTop}</span>
          <span className="block text-[clamp(2.75rem,calc(19vw-10px),6rem)] m:text-[clamp(3.5rem,calc(9.6vw-10px),8.75rem)] leading-[0.9] tracking-[-0.065em]">{unknown.titleBottom}</span>
        </h2>
        <span aria-hidden="true" className="mt-4 block h-2 bg-graphite" />
        <p className="mt-6 max-w-[48rem] text-lead font-semibold text-steel uppercase">{unknown.intro}</p>
        <p className="mt-[40svh] max-w-[26rem] font-plex text-label leading-[1.3] text-steel uppercase">{unknown.mono}</p>
        <MediaImage asset={unknown.secondImage} sizes="(min-width: 810px) 19vw, 60vw" frameClassName="mt-24 aspect-[5/6] w-3/5 m:w-[38%]" />
        <p className="mt-8 text-heading-1 font-bold uppercase">
          {unknown.closingStatement[0]}
          <br />
          {unknown.closingStatement[1]}
        </p>
        <p className="mt-8 font-plex text-body leading-[1.25] uppercase">
          {unknown.closingMono[0]}
          <br />
          {unknown.closingMono[1]}
        </p>
      </div>
    </ScrollProgress>
  );
}
