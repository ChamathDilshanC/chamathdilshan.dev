/**
 * @file home-hero.tsx
 * @description First screen of the home page (reference home §1, intro
 * motion 8.1). Giant lime letters in three diagonal rows over a dark
 * portrait, a three-line slogan, four "phase" columns and the discipline
 * index.
 *
 * The intro is pure CSS keyframes on server markup, so it starts with the
 * first paint, never waits for hydration, and is skipped under reduced
 * motion (the final frame is shown).
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { CSSProperties } from "react";
import type { HomeContent, Profile, InterfaceText } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { LevelGlyph } from "@/components/ui/icons";

interface HomeHeroProps {
  text: InterfaceText["home"];
  profile: Profile;
  hero: HomeContent["hero"];
}

const enter = (keyframes: string, delay: number, duration = 1.1) =>
  ({ "--enter": keyframes, "--enter-delay": `${delay}s`, "--enter-duration": `${duration}s` }) as CSSProperties;

/** Where each giant row sits on tablet/desktop (fractions of the hero box). */
const ROWS = [
  { from: "from-left", left: "3.2%", top: "4.6%" },
  { from: "from-top", left: "40.6%", top: "35.8%" },
  { from: "from-bottom", left: "53.6%", top: "67%" },
] as const;

export function HomeHero({ profile, hero, text }: HomeHeroProps) {
  const [first, second, third] = hero.slogan;

  return (
    <section aria-labelledby="hero-title" className="hero-phases relative h-[100svh] min-h-[640px] overflow-hidden bg-ink text-white m:min-h-[720px]">
      <MediaImage
        asset={profile.portraits.hero}
        alt=""
        eager
        quality={85}
        sizes="(min-width: 810px) 68vw, 100vw"
        tone="mono-dark"
        frameClassName="enter absolute inset-y-0 right-0 w-full [--enter-duration:1.6s] [--enter:fade-in] m:w-[68%]"
        className="object-[50%_18%]"
      />
      {/* Fades the portrait into the black ground so the left column stays legible. */}
      <div aria-hidden="true" className="absolute inset-y-0 left-[32%] hidden w-[22%] bg-gradient-to-r from-ink to-transparent m:block" />

      {/* Phase columns: number, a hairline that draws down, mono label. */}
      <ol className="absolute inset-x-0 top-[38%] bottom-[28%] m:top-[39%] m:bottom-[32%]" aria-label="How I work">
        {hero.phases.map((phase, index) => (
          <li
            key={phase.number}
            className="absolute inset-y-0 flex flex-col"
            style={{ left: `var(--phase-left-${index})` } as CSSProperties}
          >
            <span className="enter text-label font-bold" style={enter("fade-in", 0.5 + index * 0.08, 0.6)}>
              {phase.number}
            </span>
            <span aria-hidden="true" className="enter-draw-y mt-2 ml-px w-px flex-1 bg-white/25" style={{ "--enter-delay": `${0.45 + index * 0.08}s` } as CSSProperties} />
            <span
              className="enter-type mt-2 font-plex text-[0.6875rem] tracking-[-0.04em] uppercase m:text-label"
              style={{ "--chars": phase.label.length + text.phasePrefix.length, "--enter-delay": `${0.8 + index * 0.1}s` } as CSSProperties}
            >
              <span className="max-m:hidden">{text.phasePrefix}</span>
              <span className="text-lime">{phase.label}</span>
            </span>
            <LevelGlyph className="mt-1 text-white" />
          </li>
        ))}
      </ol>

      {/* Giant letters: three masked rows on ≥810px, one fitted word below. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden font-bold text-lime m:block">
        {profile.heroLetters.map((row, index) => {
          const position = ROWS[index];
          if (!position) return null;
          return (
            <span
              key={row}
              className="absolute overflow-clip leading-[0.8] tracking-[-0.08em]"
              style={{ left: position.left, top: position.top, fontSize: "max(24.3vw, 39svh)" }}
            >
              <span className="enter block pr-[0.04em]" style={enter(position.from, 0.1 + index * 0.12, 1.2)}>
                {row}
              </span>
            </span>
          );
        })}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[47%] overflow-clip px-5 font-bold text-lime m:hidden">
        <span
          className="enter block text-center leading-[0.8] tracking-[-0.08em] whitespace-nowrap"
          style={{ ...enter("from-bottom", 0.15, 1.2), fontSize: `calc((100vw - 40px) / ${HERO_WORD_EM})` }}
        >
          {profile.heroLetters.join("")}
        </span>
      </div>

      {/* Slogan and signature: top-right on ≥810px, top-left on phones. */}
      <div className="absolute top-[88px] left-5 m:top-[100px] m:right-6 m:left-auto">
        <h1 id="hero-title" className="text-[clamp(2.375rem,1.7rem+2.1vw,3.625rem)] leading-[0.95] font-bold tracking-[-0.065em] uppercase">
          <span className="sr-only">{profile.name}, {profile.role.toLowerCase()}: </span>
          {[first, second, third].map((line, index) => (
            <span key={line} className="block overflow-clip">
              <span className={`enter block ${index === 0 ? "text-lime" : ""}`} style={enter(index % 2 ? "from-left" : "from-right", 0.35 + index * 0.1)}>
                {line}
              </span>
            </span>
          ))}
        </h1>
        <div className="enter mt-2 flex items-stretch gap-3" style={enter("fade-in", 0.9, 0.8)}>
          <span aria-hidden="true" className="w-1.5 bg-lime" />
          <p>
            <span className="block text-[1.25rem] leading-tight font-semibold tracking-[-0.06em] text-lime uppercase m:text-2xl">{profile.name}</span>
            <span className="block text-label font-bold tracking-[-0.03em] uppercase">
              {profile.role} / {profile.location}
            </span>
          </p>
        </div>
      </div>

      {/* Index label and discipline list. */}
      <div className="absolute bottom-[6%] left-5 flex gap-12 m:bottom-[8%] m:left-6 m:gap-[4.5rem]">
        <p className="enter font-plex text-label leading-tight uppercase" style={enter("fade-in", 1, 0.8)}>
          {hero.indexLabel}
          <span className="block font-inter text-body font-bold text-lime">{hero.year}</span>
        </p>
        <div className="flex gap-4">
          <span aria-hidden="true" className="enter-draw-y w-1.5 bg-graphite max-m:bg-lime" style={{ "--enter-delay": "0.9s" } as CSSProperties} />
          <ul className="text-[1.125rem] leading-[1.12] font-semibold tracking-[-0.06em] uppercase m:text-2xl" aria-label="What I build">
            {hero.disciplines.map((item, index) => (
              <li key={item} className="enter" style={enter("fade-up", 1 + index * 0.06, 0.8)}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Em width of the one-line phone wordmark ("CHAMATH" at -0.08em tracking). */
const HERO_WORD_EM = 4.7;

