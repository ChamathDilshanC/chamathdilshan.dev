/**
 * @file discipline-index.tsx
 * @description Home §8: the module index. Each row pairs a title block
 * (mono code, title, line glyph, //00n index) with a paragraph that reveals
 * word by word as it crosses the viewport; `[[accent]]` words resolve to lime
 * (reference motion 8.3, recorded colour changes).
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Discipline, Profile, InterfaceText } from "@/content/contracts";
import { RevealWords } from "@/components/motion/reveal-text";
import { ArrowRight, LinesGlyph } from "@/components/ui/icons";
import { indexLabel } from "@/lib/format";

interface DisciplineIndexProps {
  text: InterfaceText["home"];
  disciplines: Discipline[];
  monogram: Profile["monogram"];
}

export function DisciplineIndex({ disciplines, monogram, text }: DisciplineIndexProps) {
  return (
    <section aria-label="What I build" className="bg-ink px-6 pb-24 text-fog">
      <ol>
        {disciplines.map((discipline, index) => (
          <li key={discipline.index} className="grid gap-8 border-b border-white/20 py-12 m:grid-cols-[minmax(0,53.5%)_1fr] m:gap-10 m:py-14">
            <div className="relative flex min-h-[10rem] flex-col m:min-h-0">
              <p className="font-plex text-[0.6875rem] text-fog/80 uppercase">
                {text.modulePrefix} {discipline.index}/{monogram}
              </p>
              <h3 className="mt-3 text-heading-2 font-bold uppercase">{discipline.title}</h3>
              <LinesGlyph className="mt-4 text-fog" active={(index + 2) % 5} />
              <p className="mt-auto pt-8 text-small font-bold">
                <span className="text-fog/50">{"//"}</span>
                {indexLabel(index + 1)}
              </p>
              <ArrowRight aria-hidden="true" className="absolute top-0 right-0 text-fog/80" />
            </div>
            <div className="border-l-8 border-graphite pl-6 m:pl-8">
              <RevealWords text={discipline.description} className="text-heading-3 font-bold uppercase" floor={0.18} start={0.9} end={0.6} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
