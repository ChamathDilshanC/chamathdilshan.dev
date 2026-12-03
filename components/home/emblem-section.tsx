/**
 * @file emblem-section.tsx
 * @description Home §10 on paper: two justified side paragraphs (the last
 * line darker), an original line-drawn terminal emblem inside slowly
 * rotating circular text, a giant ink wordmark and a monogram rule.
 * The reference's rabbit illustration is proprietary and is not used.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { HomeContent, Profile } from "@/content/contracts";
import { RotatingRing } from "@/components/motion/rotating-ring";
import { FitText } from "@/components/ui/fit-text";

interface EmblemSectionProps {
  emblem: HomeContent["emblem"];
  monogram: Profile["monogram"];
}

/** Original emblem: a terminal window with a prompt and a blinking cursor. */
function TerminalEmblem() {
  return (
    <svg viewBox="0 0 120 100" className="w-[46%] text-ink" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="8" width="108" height="84" rx="10" />
      <path d="M6 26h108" />
      <circle cx="20" cy="17" r="1.5" fill="currentColor" />
      <circle cx="30" cy="17" r="1.5" fill="currentColor" />
      <path d="M26 46l14 12-14 12" />
      <path className="cursor-blink" d="M50 72h22" />
    </svg>
  );
}

export function EmblemSection({ emblem, monogram }: EmblemSectionProps) {
  return (
    <section aria-labelledby="emblem-title" className="bg-paper px-6 pt-24 pb-20 text-ink m:pt-[6.5rem]">
      <div className="grid items-start gap-10 m:grid-cols-[1fr_minmax(0,30%)_1fr] m:gap-6">
        <p className="text-lead font-semibold text-smoke uppercase">
          {emblem.left.body} <span className="text-ink">{emblem.left.emphasis}</span>
        </p>
        <RotatingRing text={emblem.ring} className="mx-auto w-64 text-ink/15 m:-mt-16 m:w-full m:max-w-[26rem]">
          <TerminalEmblem />
        </RotatingRing>
        <p className="text-lead font-semibold text-smoke uppercase m:pt-0 m:text-right">
          {emblem.right.body} <span className="text-ink">{emblem.right.emphasis}</span>
        </p>
      </div>
      <h2 id="emblem-title" className="mt-16 m:mx-[11%] m:mt-10">
        <FitText text={emblem.word} em={EMBLEM_WORD_EM} inset="calc(48px + 22vw)" className="max-m:hidden" />
        <FitText text={emblem.word} em={EMBLEM_WORD_EM} className="m:hidden" />
      </h2>
      <p className="mt-6 flex items-end gap-3 m:mx-[10%]">
        <span className="font-serif text-[2.75rem] leading-[0.8] tracking-[-0.08em] italic">{monogram}</span>
        <span aria-hidden="true" className="mb-1 h-2 flex-1 bg-ink" />
        <span className="font-plex text-label uppercase">{emblem.caption}</span>
      </p>
    </section>
  );
}

/** Em width of "CHAMATH" in Inter 700 at -0.08em tracking. */
const EMBLEM_WORD_EM = 4.7;
