# Testing Report

> **Author:** ChamathDilshanC · **Run:** 2026-12-03 on Windows 11, Node 22, Chrome stable channel.

## 1. Summary

| Suite | Command | Result |
|---|---|---|
| Lint | `npm run lint` | clean |
| Types | `npm run typecheck` | clean |
| Unit and integration (Vitest) | `npm test` | **11 files, 79 tests passed** |
| Production build | `npm run build` | passes; every public route `ƒ` (per request) |
| E2E + a11y + reduced motion (Playwright) | `npm run test:e2e` (after a build) | **58 passed, 0 failed**; 24 visual tests skipped by default (opt-in) |
| Visual regression | `VISUAL=1 npm run test:e2e -- visual.spec.ts` | 20 baselines created, then **20 passed** on a second run |

Playwright runs two projects: **desktop** (1440 × 900) and **mobile** (Pixel 7 profile at 390 × 844).

## 2. Vitest (`tests/*.test.ts`)

| File | Covers |
|---|---|
| `format-text.test.ts` (new) | dates (UTC-stable, malformed input), month ranges, index labels, Roman numerals, host labels; accent parsing, word and grapheme splitting, sentences, short titles, balanced lines, slash breaks; `isActive`, `vars` |
| `contact-seo.test.ts` (new) | contact validation (each field and its limits); `mailto:` encoding; `indexable()` per environment; static routes exclude admin; `pageMetadata`; JSON-LD escaping; `scrollProgress` maths and the zero-range edge case |
| `content-repository.test.ts` (new) | mappers (`completeSentences`, `plainText`, `cleanFeatures`, `readingMinutes`); ordering and adjacency; repository lookups, copies, newest-first; no Framer domains in content; legal documents; 308 redirects; sitemap (all projects and articles, no admin); robots in preview and production |
| `admin-schema.test.ts` (kept) | admin brand-picker `siblingValue` (moved out of the removed `toolbox.test.tsx`) |
| `content.test.ts` (kept) | admin and seed defaults in `content/*.ts`: unique slugs, testimonial links, images exist in `public/`, home layout blocks, article dates |
| `admin-navigation`, `cache-tags`, `experience`, `media`, `security-headers`, `thesvg` (kept) | unchanged admin and shared suites |

### Tests removed with the code they tested

These files tested modules deleted with the previous public UI. Each was checked first: the module
it imports no longer exists, or the assertion describes the old UI.

| Removed file | Reason |
|---|---|
| `contact.test.ts` | `sendContactMessage`/`contactError` (API contact sender) were replaced by the `mailto:` hand-off, now covered in `contact-seo.test.ts` |
| `project-cache.test.ts` | `lib/content.ts` (public API reader) was removed. Its behaviour (tagged `revalidate: 600`, 5xx tolerance) is a Phase 02 requirement in `BACKEND_INTEGRATION_PLAN.md` |
| `engineering-circuits`, `journal-carousel`, `paginated-card-grid`, `pagination`, `placeholders`, `selected-work-gallery`, `tech-icons`, `youtube` | Their modules (`lib/engineering-circuits`, `lib/journal-carousel`, `components/sections/paginated-card-grid`, `lib/pagination`, `lib/placeholders`, `lib/selected-work-gallery`, `lib/tech-icons`, `lib/youtube`) were removed |
| `toolbox.test.tsx` | The public Toolbox marquee was removed. Its admin `siblingValue` cases were **kept** in `admin-schema.test.ts` |
| `content.test.ts`, two cases | "ships the SpaceX font" (the font was removed with the old hero) and "links the navigation to existing routes" (the old `/projects` and `/blog` nav now redirect). The other five cases are kept |
| `thesvg.test.ts`, one case | `technologyIcon` from the removed `lib/tech-icons.ts`. The admin theSVG cases are kept |

No CI step was disabled or skipped. `.github/workflows/ci.yml` still runs lint, typecheck, test and
build.

## 3. Playwright (`tests/e2e/`)

| Spec | Checks |
|---|---|
| `pages.spec.ts` | Each of the 9 public routes: HTTP 200, exactly one `h1`, title, canonical, **no console errors or page errors** (how CSP violations and hydration errors surface), no horizontal overflow. The four legacy URLs return **308** to the right target. Unknown URL → 404 with exactly one `noindex` robots tag and a working "Take me home". Unknown slugs → 404. CSP has a nonce and no `unsafe-eval`; `nosniff` is present |
| `interaction.spec.ts` | Desktop nav navigates and sets `aria-current`; the skip link focuses `#main-content`. The mobile menu opens, makes the page `inert`, keeps focus inside, closes on Escape, returns focus, and closes after navigation. The contact form reports 3 invalid fields and focuses the first; a valid form shows the "email app should now be open" status, never claims success, and stays on `/contact` |
| `a11y-motion.spec.ts` | axe (WCAG 2.0/2.1/2.2 A and AA tags) on 10 pages × 2 viewports: **no serious or critical violations**. With reduced motion, no reveal, entrance or in-view element is below full opacity, and no video plays |
| `visual.spec.ts` | First-viewport screenshots of 10 pages × 2 viewports (reduced motion, video masked). Opt-in, because baselines depend on the OS font renderer and live per machine (git-ignored) |

### Defects the suites found (all fixed)

- axe colour contrast: white on fog, pale "More projects" titles, steel on ink, ash on white. The
  token changes are listed in `DESIGN_SYSTEM.md §2`.
- axe target size: footer links were 22.4 px tall; now 24 px.
- The "next article" title inherited white text on a paper background, so it was invisible. Fixed
  with `text-ink`.
- Two robots meta tags on the 404 page (Next.js adds `noindex` itself); the duplicate was removed.
- Reduced motion on phones: entrance delays held content at opacity 0. Entrances are now removed
  under reduced motion.

## 4. Manual checks

Automated coverage above includes keyboard paths for the skip link, the mobile menu (Tab, Escape,
focus return) and the contact form (focus to the first invalid field). These manual checks were
**not performed in Phase 01** and are recommended before launch:

- a full keyboard-only walkthrough of every page (focus order, visible lime focus ring)
- a screen-reader pass (NVDA or VoiceOver) over split text (reveals, roll text, fit text), which
  is built as one `sr-only` copy plus an `aria-hidden` visual copy
- 200 % zoom and 400 % reflow at 1280 px
- the article cover video control (an `aria-label` that toggles between pause and play)

## 5. How to run

```bash
npm test                                   # Vitest
npm run build                              # Playwright tests use the production server
npm run test:e2e                           # starts `next start -p 3100` unless PLAYWRIGHT_BASE_URL is set
VISUAL=1 npm run test:e2e -- visual.spec.ts --update-snapshots   # first time on a machine
VISUAL=1 npm run test:e2e -- visual.spec.ts                      # compare later
```

CI does not run Playwright yet; adding a job needs `npx playwright install --with-deps chromium`.
That is proposed as a follow-up so this PR does not change the CI pipeline.
