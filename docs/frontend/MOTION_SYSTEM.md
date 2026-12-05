# Motion System

> **Author:** ChamathDilshanC · **Last updated:** 2026-12-03
> Reference motion ids (8.x) refer to `REFERENCE_DESIGN_AUDIT.md §8`.

## 1. Principles

1. **Never hide content behind motion.** The server renders the final, readable state. Motion only
   adds transitions on top. With reduced motion, or without JavaScript, everything is visible.
2. **No React re-renders on scroll.** Scroll-linked effects write a CSS custom property or a
   transform directly on the element.
3. **One engine.** Every scroll-linked effect shares `lib/hooks/use-scroll-progress.ts`.
4. **CSS first.** Entrances, marquees, rotation, the menu wipe and text rolls are CSS keyframes or
   transitions.

## 2. The scroll engine

`useScrollProgress(ref, onProgress, { start, end })`:

- An `IntersectionObserver` (`rootMargin: 25%`) attaches the scroll listener only while the
  element is near the viewport.
- Updates are batched into one `requestAnimationFrame` per frame, and writes are skipped when
  progress changed by less than 0.001.
- `scrollProgress(top, height, viewport, range)` is a pure function, unit-tested in
  `tests/contact-seo.test.ts`. Progress is 0 when the element's top sits at `start × viewport`,
  and 1 when its bottom reaches `end × viewport`.
- Under `prefers-reduced-motion: reduce` the hook does nothing, leaving the static markup.

| Primitive | File | Writes | Reference |
|---|---|---|---|
| `ScrollProgress` | `components/motion/scroll-progress.tsx` | `--p` (0..1) on the element | base for 8.3, 8.4 |
| `RevealWords` / `RevealChars` | `components/motion/reveal-text.tsx` | per-unit opacity from `--p` | 8.3 word reveal, 8.4 char reveal |
| `Parallax` | `components/motion/parallax.tsx` | `translate3d(0, y, 0)` | 8.5 |
| `InView` | `components/motion/in-view.tsx` | `data-inview` for staggered fade-up | column staggers |
| `Marquee` | `components/motion/marquee.tsx` | CSS animation | 8.10 (404) |
| `RotatingRing` | `components/motion/rotating-ring.tsx` | CSS rotation of an SVG `textPath` | 8.9 |

### Reveal maths

Each unit `i` of `n` gets `--i` and `--n`. In CSS, its local progress is
`--t = clamp(0, --p × (n + lead) − i, 1)`, where `lead` sets how many units brighten at once (6
for words, 18 for characters). Opacity is `floor + (1 − floor) × t`, with `--floor` set per use
(0.14 for the project introduction, 0.15 for the quote, up to 0.35 for the closing hero). Accent words (`[[ ]]` markup) also blend
their colour towards lime with `color-mix`. Splitting happens on the server (`lib/text.ts`).
Grapheme-safe splitting (`Intl.Segmenter`) keeps emoji intact.

## 3. Entrances and interactions

| Effect | Implementation | Timing |
|---|---|---|
| Hero intro (8.1) | `.enter` with `--enter: from-left / from-top / from-bottom`; masked by `overflow-clip` rows; slogan lines staggered | 1.1–1.4 s, `--ease-editorial` `cubic-bezier(0.16,1,0.3,1)`, ≈120 ms steps |
| Phase rules and type-in labels | `.enter-draw-y`, `.enter-type` (`steps()` per character) | 1 s; 45 ms per character |
| Nav text roll (8.2) | `RollText`: two stacked copies; per-letter `transition-delay` | 300 ms, `--ease-swap` |
| Sticky splits and work rows (8.6) | `position: sticky` only | — |
| Frosted overlay (8.7) | `backdrop-blur-2xl` card pulled up with a negative margin over the sticky split | — |
| Mobile menu (8.8) | `clip-path` wipe from the top; `.menu-item` slide with per-item delays; the circle button splits into two dots | ≈500 ms |
| Footer back-to-top (8.11) | Native smooth scroll to `#top` (instant under reduced motion) | — |
| Article cover video | Autoplays muted and looped with a visible pause button (WCAG 2.2.2); never autoplays under reduced motion | — |

## 4. Reduced motion

With `prefers-reduced-motion: reduce`:

- `useScrollProgress` never subscribes, so reveals sit at their final state (`.reveal-unit`
  opacity is forced to 1).
- `.enter`, `.enter-draw-*` and `.enter-type` animations are removed outright. Shortening them was
  not enough, because their delays held content invisible for up to a second.
- `.inview-item` shows immediately with no transition. Marquees and rotation stop.
- Videos do not autoplay.
- A global rule shortens any remaining transition to 0.01 ms.

Verified by `tests/e2e/a11y-motion.spec.ts` on desktop and mobile: no reveal, entrance or in-view
element is below full opacity, and no video is playing.

## 5. Performance notes

- Only `opacity`, `transform`, `clip-path` and `color` are animated, so there are no
  layout-affecting animations.
- Effects off screen stop listening. One rAF per frame runs regardless of the number of effects.
- Lighthouse total blocking time on mobile simulation is 35–150 ms (`PERFORMANCE_REPORT.md`).
