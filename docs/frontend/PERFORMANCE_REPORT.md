# Performance Report

> **Author:** ChamathDilshanC · **Measured:** 2026-12-05 (Phase 02.1). Phase 01 figures from
> 2026-12-03 are summarised in §6 for comparison.

**All figures here are laboratory measurements.** There is no real-user (field) data: the
site is not deployed, and the analytics collector does not record Web Vitals. Field LCP,
CLS and INP have to come from CrUX or Vercel Speed Insights after launch.

## 1. Method

| Item | Setting |
|---|---|
| Build | `npm run build`, then `next start -p 3100` (production) on a local Windows 11 machine |
| Content | Bundled fixtures (no API running), so pages render the same content as the seed. Images and videos come from the real Cloudinary CDN over this machine's connection |
| Tool | Lighthouse 12.8.2 CLI, headless Chrome 158, categories performance, accessibility, best practices, SEO |
| Mobile profile | Lighthouse default: Moto G Power-class screen, **simulated** throttling (Lantern), RTT 150 ms, 1.6 Mbps down / 675 kbps up, **4× CPU slowdown** |
| Desktop profile | `--preset=desktop`: simulated throttling, RTT 40 ms, 10 Mbps, no CPU slowdown |
| Runs | 3 per page and profile; the tables show the **median** |
| Pages | `/`, `/work`, `/work/upscalee`, `/about`, `/thoughts`, `/thoughts/how-lan-devices-…`, `/contact` |
| Interaction latency | Playwright, Pixel 7 emulation, CDP `Emulation.setCPUThrottlingRate` 4× (phone) or 1× (desktop), Event Timing API grouped by `interactionId` (the method web-vitals uses for INP) |

Commands:

```bash
npm run build && npx next start -p 3100
npx lighthouse http://localhost:3100/ --only-categories=performance,accessibility,best-practices,seo
npx lighthouse http://localhost:3100/ --preset=desktop --only-categories=performance,accessibility,best-practices,seo
```

## 2. Results (median of 3)

### Mobile (simulated slow 4G, 4× CPU)

| Page | Perf | A11y | BP | SEO | FCP | LCP | CLS | TBT | SI | JS | Images | Video | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | 92 | 96 | 100 | 100 | 1.38 s | 3.15 s | 0 | 44 ms | 1.95 s | 167 KB | 230 KB | 0 | 529 KB |
| `/work` | 95 | 100 | 100 | 100 | 1.22 s | 2.92 s | 0 | 46 ms | 1.22 s | 165 KB | 321 KB | 0 | 602 KB |
| `/work/upscalee` | 96 | 100 | 100 | 100 | 1.22 s | 2.80 s | 0 | 55 ms | 1.76 s | 166 KB | 110 KB | 0 | 395 KB |
| `/about` | 95 | 100 | 100 | 100 | 1.22 s | 2.85 s | 0 | 47 ms | 1.22 s | 167 KB | 42 KB | 0 | 316 KB |
| `/thoughts` | 94 | 100 | 100 | 100 | 1.22 s | 3.11 s | 0 | 44 ms | 1.50 s | 165 KB | 91 KB | 0 | 368 KB |
| article, before fix | 95 | 100 | 100 | 100 | 1.22 s | 2.98 s | 0 | 32 ms | 1.28 s | 166 KB | 30 KB | **1,718 KB** | 2,040 KB |
| article, after fix (`82c1f6e`) | 95 | 100 | 100 | 100 | 1.22 s | 2.82 s | 0 | 62 ms | 1.23 s | 166 KB | 29 KB | 0 | 322 KB |
| `/contact` | 88 | 100 | 100 | 100 | 1.22 s | 2.76 s | 0 | 42 ms | 8.62 s | 168 KB | 152 KB | 0 | 423 KB |

### Desktop (preset)

| Page | Perf | A11y | BP | SEO | FCP | LCP | CLS | TBT | SI |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 99 | 96 | 100 | 100 | 0.39 s | 0.82 s | 0 | 0 ms | 0.84 s |
| `/work` | 100 | 100 | 100 | 100 | 0.34 s | 0.74 s | 0 | 0 ms | 0.39 s |
| `/work/upscalee` | 90 | 100 | 100 | 100 | 0.34 s | 0.64 s | 0 | 0 ms | 4.76 s |
| `/about` | 100 | 96 | 100 | 100 | 0.34 s | 0.63 s | 0 | 0 ms | 0.34 s |
| `/thoughts` | 100 | 100 | 100 | 100 | 0.34 s | 0.65 s | 0 | 0 ms | 0.41 s |
| article | 100 | 100 | 100 | 100 | 0.34 s | 0.69 s | 0 | 0 ms | 0.59 s |
| `/contact` | 100 | 100 | 100 | 100 | 0.34 s | 0.74 s | 0 | 0 ms | 0.44 s |

### Interaction latency (lab proxy for INP)

| Profile | Interaction | Worst interaction |
|---|---|---|
| Phone, 4× CPU | Open the menu on `/`, first time after a cold load | 184–320 ms (four cold loads: 304, 280, 320, 184) |
| Phone, 4× CPU | Open the menu on `/`, later times | 96–136 ms |
| Phone, 4× CPU | Open the menu on `/work` and `/about` | 56–104 ms |
| Phone, 4× CPU | Close the menu with Escape | 48–152 ms |
| Phone, 4× CPU | Submit the empty contact form, type a name | 152 ms |
| Phone, 4× CPU | Open an article card on `/thoughts` | 48 ms |
| Desktop, 1× CPU | Follow a nav link, contact form, open an article | 24–96 ms |

## 3. Against the targets

| Target | Result |
|---|---|
| Mobile LCP ≤ 2.5 s | **Not met in the simulation** (2.76–3.15 s). Met on desktop (0.63–0.82 s). See §4 |
| CLS ≤ 0.1 | **Met**: 0 on every page and profile |
| INP ≤ 200 ms | **Met for every measured interaction but one**, in the lab. The first menu open on the home page after a cold load measured 184–320 ms at 4× CPU in headless (software-rendered) Chrome. Later opens and every other interaction stayed at 152 ms or below. No field INP exists |
| Performance ≥ 90 | Met on 13 of 14 page/profile pairs; `/contact` mobile is 88 (see §4) |
| Accessibility, best practices, SEO ≥ 95 | Met (96–100) |

## 4. Findings

**Mobile LCP (simulated).** The LCP element is server-rendered text on every page. In each
run the browser actually painted it at first paint: the observed (unthrottled) LCP equals FCP
(309–362 ms). Lantern's simulated LCP reports a render delay of about 2.7 s (85 % of LCP).
That delay is the Next.js runtime (about 165 KB of JavaScript in nine chunks) downloading
over simulated slow 4G and evaluating at 4× CPU before the moment of the observed paint. The
largest chunks are the React and Next.js runtimes; app code is small, and Lighthouse
attributes only about 50 KB as unused. Getting below 2.5 s in this model would mean shipping
less framework JavaScript before first paint, for example by making the public pages static.
The nonce-based CSP rules that out (`FRONTEND_ARCHITECTURE.md §3`), and it is kept on
purpose. This matches the Phase 01 baseline (2.5–3.1 s).

**Article cover video (fixed in `82c1f6e`).** The cover started playing at hydration, so the
whole 1.7 MB video downloaded during the page's first load. Playback now starts after the
`load` event and an idle callback, only while the cover is in view, and never with Save-Data
or reduced motion. The poster is still the first frame, so the page looks the same. Video
bytes during load went from 1,718 KB to 0, and total weight from 2,040 KB to 322 KB. The
visual-regression suite still passes.

**`/contact` mobile Speed Index (8.6 s), `/work/upscalee` desktop (4.8 s).** Both are
network variance, not page defects. The full-bleed contact background (148 KB at `w_750`,
`f_auto`) took 8.0, 8.2 and 4.1 s to arrive from Cloudinary over this machine's connection.
Lantern carries the observed last visual change into Speed Index. The project page varied
the same way: run 1 scored 99, and runs 2 and 3 waited about 9 s for gallery images. Neither
image is the LCP element. Re-measure from a deployed preview with a normal connection.

**Menu first open (lab INP).** About 75 % of the 280–320 ms is presentation: building and
rasterising the full-screen menu layer for the first time, under software rendering with
4× CPU. Turning off the menu's `backdrop-blur` in a diagnostic run did not remove it
(192 ms). The design was left unchanged. Check on a real mid-range phone after deployment
before changing anything.

**Home accessibility 96 and About desktop 96.** The word-reveal spans are deliberately dim
until scrolled through, and Lighthouse runs with motion on. axe with reduced motion (the e2e
suite) reports no violations. This is the exception documented in Phase 01.

## 5. What keeps it fast

- **JavaScript.** The public bundle is the Next.js runtime plus small client islands, 165–168
  KB transferred on every page. Admin code (Tiptap, Radix, charts) is not loaded on public
  pages.
- **Images.** Cloudinary `f_auto` (AVIF/WebP), `q_75` (`q_85` for heroes), widths matched to
  each slot through `sizes`. Only above-the-fold media is eager. Original 2K uploads are kept;
  only the delivered variant is resized.
- **Video.** Every inline and gallery video uses `preload="none"`. Cover videos start after
  load (above). No video autoplays with reduced motion or Save-Data.
- **No layout shift.** Media frames reserve their aspect ratio, and fonts come through
  `next/font` with metric-matched fallbacks. CLS is 0 everywhere.
- **Caching.** API reads are cached under tags and revalidated on publish (verified against
  PostgreSQL). Static chunks are content-hashed and served
  `public, max-age=31536000, immutable`.

## 6. Phase 01 baseline (2026-12-03)

Mobile LCP (simulated) was 2.5–3.1 s, CLS 0, Performance 92–98; desktop Performance 100.
Phase 02.1 added the CMS client, the assistant launcher, testimonials, protected documents and
the backend contact form. Mobile JavaScript stayed at about 165 KB, and the scores are within
run-to-run variance of Phase 01, apart from the network-bound Speed Index outliers above.
