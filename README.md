# chamathdilshan.dev — Frontend

Next.js 16 (App Router) application serving the public portfolio and the
owner-only admin UI.

This repository is a **submodule** of
[ChamathDilshanC/chamathdilshan](https://github.com/ChamathDilshanC/chamathdilshan).
It deploys on its own, with the repo root as the app root.

---

## Run locally

```bash
npm install
cp .env.example .env.local     # NEXT_PUBLIC_API_URL etc. (needed by the admin UI)
npm run dev                    # http://localhost:3000
```

With `NEXT_PUBLIC_API_URL` set, the **public site** reads the API and falls
back to bundled content if it is unreachable; without it, it runs on the
bundled content alone. The **admin UI** (`/ChamathDilshanC`) still needs the backend
(default `http://localhost:8000`).

---

## Structure

```text
app/
├── (public)/          home, work, work/[slug], about, thoughts, thoughts/[slug],
│                      contact, privacy-policy, terms-of-use (per-request render)
├── ChamathDilshanC/   admin UI — force-dynamic, no-store, noindex
├── api/revalidate/    on-demand cache invalidation endpoint (secret-protected)
├── not-found.tsx      editorial 404
├── layout.tsx         root layout, fonts (Inter + IBM Plex Mono), metadata
├── globals.css        design tokens (Tailwind v4 @theme)
├── sitemap.ts         environment-aware (empty on previews)
└── robots.ts
components/
├── layout/   header (blend mode + mobile menu), footer, public chrome
├── home/     one file per home section
├── work/ thoughts/ about/ contact/ legal/ media/
├── motion/   scroll engine primitives: reveals, parallax, in-view, marquee
└── ui/       icons, roll text, highlight link, fit text
content/
├── contracts/     typed content model
├── fixtures/      snapshot of the public API + editorial copy
├── mappers/       API → contract mapping
└── repositories/  PortfolioContentRepository: API-backed, with a local fallback
lib/          seo, text, format, contact, media, api client (admin), cache tags
styles/editorial.css   motion keyframes, textures, effect classes
tests/        Vitest suites; tests/e2e Playwright specs
docs/frontend/        design, architecture, QA and integration documents
```

---

## Design

The public site is an independent recreation of the layout and motion of the
"Vertical" editorial template (https://vertical.framer.media/), adapted to this
portfolio's own content. No template code or media is used. Start with
`docs/frontend/IMPLEMENTATION_PLAN.md`, which indexes every design document.

- **Tokens:** `app/globals.css`, documented in `docs/frontend/DESIGN_SYSTEM.md`.
- **Breakpoints:** `m:` 810 px, `l:` 1200 px, `xl:` 1600 px.
- **Motion:** CSS keyframes plus one small scroll engine
  (`lib/hooks/use-scroll-progress.ts`). Everything respects
  `prefers-reduced-motion`. See `docs/frontend/MOTION_SYSTEM.md`.
- **Contact:** validates the form and posts it to the backend's `/api/contact`,
  which emails it to the owner. Success is shown only once the API accepts it.
- **Assistant, testimonials and documents:** the AI assistant (`v2.chat`) and
  testimonials (`v2.home.testimonials`) are controlled from the CMS. Protected
  experience documents are viewed through the API; their storage address is
  never sent to the browser.

## Content

Pages read content only through `getRepository()`
(`content/repositories/index.ts`). It uses the API when configured; the bundled
fixtures are the fallback and the offline default:

```bash
npm run snapshot:content   # refresh content/fixtures/*.json from the public API (GET only)
```

Edit content in the admin CMS; saves revalidate the affected pages.
`npm run export:seed:v2` writes the new-site section defaults for the API.
The CMS integration is described in `docs/frontend/CMS_INTEGRATION.md`.

## Rendering, caching and SEO

- Public pages render per request so the nonce-based CSP in `proxy.ts`
  applies to every script. The CSP is not relaxed.
- Admin pages: `force-dynamic` + `force-no-store`. Admin server reads go
  through `lib/api.ts`; tags in `lib/cache-tags.ts` match the backend's.
- Only production deployments are indexable. Previews serve `Disallow: /`
  and an empty sitemap. The old `/projects…` and `/blog…` URLs redirect
  (308) to `/work…` and `/thoughts…`.

---

## API types

Types are generated from the backend OpenAPI schema — never hand-written:

```bash
npm run gen:api        # writes lib/api-types.ts (gitignored)
```

---

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest (unit and integration) |
| `npm run test:e2e` | Playwright e2e, axe and reduced motion (run `npm run build` first) |
| `npm run snapshot:content` | Refresh public content fixtures from the API |
| `npm run export:seed` | Export `content/*.ts` defaults as the database seed |
| `npm run gen:api` | Regenerate API types from OpenAPI |

Visual regression is opt-in:
`VISUAL=1 npm run test:e2e -- visual.spec.ts` (create baselines once with
`--update-snapshots`).

---

## Commit policy

Author and committer must be `ChamathDilshanC`. No AI attribution trailers.
Source files carry the JSDoc header described in `AGENTS.md`. See `GITPUSH.md`
in the main repo.
