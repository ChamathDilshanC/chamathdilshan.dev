/**
 * @file settle-section.tsx
 * @description Home §5: full-bleed dark photograph with a lime tag, a
 * centred two-line headline, subline, source caption and four "module"
 * columns. Headline lines and columns enter in sequence on scroll.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { HomeContent } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { InView } from "@/components/motion/in-view";
import { vars } from "@/lib/style";

export function SettleSection({ settle }: { settle: HomeContent["settle"] }) {
  return (
    <section aria-labelledby="settle-title" className="relative overflow-hidden bg-ink px-6 pt-32 pb-12 text-white m:pt-[10.5rem]">
      <MediaImage asset={settle.image} sizes="100vw" tone="mono-dark" frameClassName="absolute inset-0" />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/35" />
      <InView className="relative text-center">
        <p className="inview-item mx-auto w-fit bg-lime px-0.5 text-small font-semibold text-ink uppercase">{settle.tag}</p>
        <h2 id="settle-title" className="mt-8 text-display-xl font-bold uppercase">
          {settle.title.map((line, index) => (
            <span key={line} className="inview-item block" style={vars({ "--i": index + 1 })}>
              {line}
            </span>
          ))}
        </h2>
        <p className="inview-item mt-10 text-heading-3 font-bold text-fog uppercase" style={vars({ "--i": 3 })}>
          {settle.subline[0]}
          <br />
          {settle.subline[1]}
        </p>
        <p className="inview-item mt-3 text-label font-semibold uppercase" style={vars({ "--i": 4 })}>
          {settle.source}
        </p>
      </InView>
      <InView as="ul" className="relative mt-24 grid gap-10 m:mt-36 m:grid-cols-2 l:grid-cols-4 l:gap-6">
        {settle.modules.map((module, index) => (
          // Each column sits a little lower than the last, as in the reference.
          <li key={module.label} className="inview-item l:pr-14" style={{ ...vars({ "--i": index }), marginTop: `calc(${index} * var(--stagger, 0px))` }}>
            <p className="text-[1.125rem] font-bold tracking-[-0.06em] uppercase">{module.label}</p>
            <span aria-hidden="true" className="relative mt-2 block h-1 bg-graphite">
              <span className="absolute inset-y-0 left-0 w-2.5 bg-lime" />
            </span>
            <p className="mt-4 font-plex text-label leading-[1.25] text-fog uppercase">{module.text}</p>
          </li>
        ))}
      </InView>
    </section>
  );
}
