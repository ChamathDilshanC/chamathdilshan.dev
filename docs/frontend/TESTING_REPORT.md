# Testing Report

> **Author:** ChamathDilshanC · **Run:** 2026-12-05 (Phase 02.1) on Windows 11, Node 24 locally
> (CI uses Node 22), Chrome 158 stable channel.

## 1. Summary

| Suite | Command | Result |
|---|---|---|
| Lint | `npm run lint` | clean |
| Types | `npm run typecheck` | clean |
| Unit and component (Vitest 5) | `npm test` | **23 files, 166 tests passed** |
| Production build | `npm run build` | passes, no warnings; public routes `ƒ` (per request, for the CSP nonce) |
| E2E, a11y, reduced motion (Playwright) | `npm run test:e2e` (after a build) | **58 passed, 0 skipped, 0 failed** |
| Visual regression | `VISUAL=1 npm run test:e2e -- visual.spec.ts` | **20 passed** |
| Dependency audit | `npm audit` | 0 vulnerabilities |
| Integration suites against a real API and PostgreSQL | scripted browser suites (§4) | all passed; see the backend `docs/TESTING.md` for what is blocked |

Playwright runs two projects: **desktop** (1440 × 900) and **mobile** (Pixel 7 profile at 390 × 844).

## 2. Vitest (`tests/*.test.ts[x]`)

| File | Tests | Covers |
|---|---|---|
| `richtext.test.tsx` | 20 | Rich text schema, cleaning (scripts, handlers, `javascript:` links, foreign embeds), Markdown conversion of classic articles, rendering without HTML parsing |
| `content-repository.test.ts` | 16 | Mappers, ordering, lookups, legal documents, redirects, sitemap and robots |
| `format-text.test.ts` | 15 | Dates, ranges, labels, text splitting and balancing |
| `contact-seo.test.ts` | 14 | Contact validation and limits, SEO metadata, JSON-LD escaping, scroll maths |
| `media.test.ts` | 11 | Cloudinary transforms, posters, placeholders, upload checks |
| `api-repository.test.ts` | 10 | API reads, cache tags, fallback to fixtures, preview reads |
| `cms-coverage.test.tsx` | 9 | Every CMS field reaches the rendered page |
| `restored-features.test.tsx` | 9 | Assistant visibility, testimonials, protected document viewer, backend contact states |
| `content-drafts.test.ts` | 7 | Draft, publish and restore state in the editor |
| `admin-inventory.test.ts` | 5 | Inventory filters, including the site and protected filters |
| `media-specs.test.ts` | 5 | Media requirement registry against the fields |
| `thesvg.test.ts` | 5 | Admin icon picker |
| `admin-operations`, `admin-schema`, `admin-sections`, `admin-shell`, `cache-tags`, `editorial-extras`, `experience` | 4 each | Admin operations, forms, sections, shell, cache tags, editorial extras, experience |
| `admin-navigation`, `analytics`, `chart`, `security-headers` | 3 each | Navigation, client analytics rules (DNT, GPC, webdriver, owner), the chart, security headers |

### Removed with the code it tested (release, 2026-12-05)

`content.test.ts` (5 tests) checked the old site's seed defaults (`content/projects.ts`, `site.ts`,
`skills.ts` and the article list in `posts.ts`), including that their images exist in `public/`.
Those defaults, their exporter and the images were removed because the images' rights are
unconfirmed (`RELEASE_AUDIT.md §6`). Nothing on the new site used them.

## 3. Playwright (`tests/e2e/`)

| Spec | Checks |
|---|---|
| `pages.spec.ts` | Each public route: HTTP 200, one `h1`, title, canonical, **no console or page errors**, no horizontal overflow. Legacy URLs 308 to their targets. Unknown URLs and slugs 404, `noindex` once. CSP has a nonce and no `unsafe-eval` |
| `interaction.spec.ts` | Desktop (`@desktop`): navigation and `aria-current`, the skip link. Mobile (`@mobile`): the menu opens, makes the page `inert`, traps focus, closes on Escape and after navigation. Contact form (both): 5 invalid fields reported and the first focused; when the backend cannot be reached, it says so, never claims the message was sent, and keeps the text |
| `a11y-motion.spec.ts` | axe (WCAG 2.0/2.1/2.2 A and AA) on 10 pages × 2 viewports: no serious or critical violations. With reduced motion, nothing is left below full opacity and no video plays |
| `visual.spec.ts` | First-viewport screenshots, 10 pages × 2 viewports. Runs only with `VISUAL=1`, because baselines depend on the machine's font rendering and are git-ignored |

### The 24 skipped tests (Phase 02 report), resolved

| Tests | Why they were skipped | Now |
|---|---|---|
| 20 visual snapshots | Opt-in with `test.skip(!process.env.VISUAL)`, so they were listed as skipped in every normal run | Still opt-in, but excluded with `testIgnore` instead of skipped. A normal run lists none; `VISUAL=1` runs all 20 (20 passed) |
| 4 viewport-specific interaction tests | The desktop navigation tests skipped themselves on the mobile project and vice versa | Tagged `@desktop` and `@mobile`, and each project leaves out the other's tag with `grepInvert`. All 4 still run, each in the project it applies to |

No assertion was removed or relaxed.

### The two browser resource errors

The Phase 02 run reported `net::ERR_INSUFFICIENT_RESOURCES` twice, from the console-error
check in `pages.spec.ts`. They could not be reproduced in three full runs, including 12
workers with `--repeat-each=2` (116 tests). This points to Chrome exhausting its request
pool on a busy machine, not a site defect. One real flake was found and fixed: the
`next start` server reused a Next.js fetch cache written by an earlier run against a test
API, which made a project page 404. The web server command now clears
`.next/cache/fetch-cache` before starting. If the resource error ever returns on a slow
machine, run with `--workers=1`; the check itself stays strict.

## 4. Integration suites (local API on PostgreSQL 18.2)

Scripted browser suites run against the production build and a local API on a throwaway
PostgreSQL cluster, with the browser's normal security (no CSP bypass).

| Suite | Result | Covers |
|---|---|---|
| Restored features | 9/9 | Testimonials from the CMS, protected documents through the API without a storage address, the About panel and floating assistant, contact through the backend (validation, honeypot, rate limit), phone layout, turning the assistant off in the CMS |
| Drafts and publishing | 12/12 | Projects, articles, skills and sections: a draft leaves the live site alone, owner-only preview, publish, restore into the draft, unsaved-changes warning, list switches, new items stay hidden, phone fit and axe |
| Rich text | 9/9 | Classic article conversion, shortcuts and toolbar, links, tables, images, video and YouTube, stripped scripts and unsafe links, undo and redo, preview, rendering, the API refusing an unsafe body, accessibility |
| Charts | 6/6 | Trend and period comparison, rankings of pages, source and device shares, the table view |
| Admin interactions | 9/9 | Phone sheet, command palette, dialog focus trap, confirm dialogs, switches, collapsed sidebar, media picker, filters, no admin styles on the public site |
| Inventory | 3/3 | Protected documents, site classification, recovery estimates |
| Interface text | 2/2 | Template wording edited in the CMS reaches the page |
| Analytics | 4/4 | Real visits into PostgreSQL, DNT, GPC, bots and foreign origins dropped, no address or user agent stored, admin aggregation |
| Security | 11/11 | CSP, injected markup cannot run, CORS, cross-origin writes refused, sessions, admin redirects, draft privacy, upload signing, protected documents, rate limits, no-store |
| Admin tour | 116/116 | Every admin screen in light and dark, desktop and phone, with no console errors |

## 5. Manual checks still recommended before launch

- A full keyboard-only walkthrough of every page.
- A screen-reader pass (NVDA or VoiceOver) over split text, the assistant and the document viewer.
- 200 % zoom and 400 % reflow at 1280 px.
- Browsers other than Chrome (Safari on iOS in particular).

## 6. How to run

```bash
npm test                                   # Vitest
npm run build                              # Playwright tests use the production server
npm run test:e2e                           # starts `next start -p 3100` unless PLAYWRIGHT_BASE_URL is set
VISUAL=1 npm run test:e2e -- visual.spec.ts --update-snapshots   # first time on a machine
VISUAL=1 npm run test:e2e -- visual.spec.ts                      # compare later
```

CI runs lint, typecheck, Vitest and the build on Node 22. It does not run Playwright yet;
adding a job needs `npx playwright install --with-deps chromium`.
