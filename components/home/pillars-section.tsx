/**
 * @file pillars-section.tsx
 * @description Home §11: three mono columns on black (frontend, backend,
 * cloud) that fade up in sequence.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { HomeContent } from "@/content/contracts";
import { InView } from "@/components/motion/in-view";
import { vars } from "@/lib/style";

export function PillarsSection({ pillars }: { pillars: HomeContent["pillars"] }) {
  return (
    <section aria-label="Services" className="bg-ink px-6 py-20 text-fog m:px-[7%] m:py-24">
      <InView as="ul" className="grid gap-12 m:grid-cols-3 m:gap-[7%]">
        {pillars.map((pillar, index) => (
          <li key={pillar.title} className="inview-item" style={vars({ "--i": index })}>
            <h3 className="font-plex text-label text-lime uppercase">{pillar.title}</h3>
            <p className="mt-3 font-plex text-body leading-[1.2] uppercase">{pillar.body}</p>
          </li>
        ))}
      </InView>
    </section>
  );
}
