# Performance Report

> **Author:** ChamathDilshanC · **Measured:** 2026-12-03
> **Build:** `npm run build` then `next start -p 3100` (production), on a local Windows 11 machine.
> **Tool:** Lighthouse 12.8.2 CLI, headless Chrome, default simulated throttling (mobile: slow 4G,
> 4× CPU; desktop preset where noted).
> **Raw numbers:** `artifacts/frontend-redesign/lighthouse-summary.json`. Full reports are not
> committed: they are large and regenerate in a minute.

## 1. Results

| Page | Form factor | Perf | A11y | Best practices | SEO | FCP | LCP (simulated) | CLS | TBT |
|---|---|---|---|---|---|---|---|---|---|
| `/` | mobile | 92 | 96 | 100 | 100 | 1.2 s | 3.1 s | 0 | 149 ms |
| `/` | desktop | 100 | 96 | 100 | 100 | 0.3 s | 0.8 s | 0 | 0 ms |
| `/work` | mobile | 96 | 100 | 100 | 100 | 0.9 s | 2.9 s | 0 | 42 ms |
| `/work/main-docmind-ai` | mobile | 96 | 100 | 100 | 100 | 0.9 s | 2.6 s | 0 | 95 ms |
| `/thoughts` | mobile | 95 | 100 | 100 | 100 | 0.9 s | 3.0 s | 0 | 49 ms |
| `/thoughts/how-lan-…` | mobile | 95 | 100 | 100 | 100 | 1.5 s | 2.8 s | 0 | 42 ms |
| `/about` | mobile | 96 | 100 | 100 | 100 | 0.9 s | 2.7 s | 0 | 35 ms |
| `/contact` | mobile | 98 | 100 | 100 | 100 | 0.9 s | 2.5 s | 0 | 49 ms |

Measured on the final build (after the contrast, target-size and reduced-motion fixes).

**Home accessibility 96.** Lighthouse runs with motion enabled and flags the word-reveal spans
(`.reveal-unit`), which are deliberately dim until scrolled through. That is the reference's
signature effect (8.3). The settled state passes, the dim spans are `aria-hidden` (screen readers
read one plain copy), and with reduced motion they are always at full contrast. axe with reduced
motion (the e2e suite) reports no violations. This is a known, documented exception, not a
regression.

## 2. Against the targets

| Target | Result |
|---|---|
| Performance ≥ 90 | **Met** on every page measured (92–100) |
| Accessibility ≥ 95 | **Met** (96–100) |
| Best practices ≥ 95 | **Met** (100) |
| SEO ≥ 95 | **Met** (100) |
| CLS ≤ 0.1 | **Met** (0 everywhere) |
| LCP ≤ 2.5 s | **Met on desktop (0.8 s) and on mobile `/contact` (2.5 s). Not met under mobile simulation on the other pages (2.6–3.1 s)** |

### Why mobile simulated LCP is above 2.5 s

- The observed (unthrottled) LCP equals FCP on every page: 0.17–0.35 s locally. The LCP element is
  server-rendered text (home hero word, work intro) or an eagerly loaded, `fetchpriority=high`
  image (thoughts).
- Lighthouse's simulation (Lantern) estimates LCP from every network and CPU task that started
  before the observed LCP. That includes Next.js's framework chunks (≈160 KB of JS) and the two
  self-hosted font files (58 KB) over simulated slow 4G.
- TTFB is ≈ 0.45 s because every public page renders per request. This is required for the CSP
  nonce (`FRONTEND_ARCHITECTURE.md §3`) and deliberately kept rather than weakening the CSP.

**No field data yet.** Real-user LCP should be read from Vercel Speed Insights or CrUX after a
preview has real traffic.

### Follow-ups (not done in Phase 01)

1. Phase 02: cache API reads with tagged `fetch` revalidation, so the per-request render does less
   work.
2. Consider `font-display: optional` for IBM Plex Mono (labels only) to drop one font from the
   critical path.
3. Re-measure on a Vercel preview, whose edge TTFB differs from a local `next start`.

## 3. What keeps it fast

- **No heavy runtime libraries.** Three.js, Lenis, Reshaped, Radix and `motion` were removed. The
  public JS is the Next.js runtime plus a few small client islands.
- **CSS.** About 17 KB transferred for the main stylesheet.
- **Images.**
  - Cloudinary returns exact widths in `f_auto` (AVIF/WebP) at `q_75` (`q_85` for heroes).
  - `sizes` matches each layout slot.
  - Only above-the-fold media is eager with `fetchPriority="high"`; everything else is lazy.
- **No layout shift.** Fit text uses measured em widths (no runtime measuring); media frames
  reserve their aspect ratio; fonts come through `next/font` with metric-matched fallbacks.
- **Scroll work.** One rAF per frame, only for elements near the viewport. Only `transform`,
  `opacity`, `clip-path` and `color` are animated.

## 4. Reproduce

```bash
npm run build && npx next start -p 3100
npx lighthouse http://localhost:3100/ --preset=desktop --view   # or omit --preset for mobile
```
