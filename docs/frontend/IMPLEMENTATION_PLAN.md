# Implementation Plan — Vertical editorial rebuild (Phase 01)

**Branch:** `feat/vertical-frontend-rebuild` (frontend) · `feat/portfolio-vertical-redesign` (umbrella)
**Baseline for rollback:** frontend `a6891b2`, umbrella `d211566`, backend pointer `81601e3` (unchanged).

## Scope rules

- Public site only. Admin (`/ChamathDilshanC`), `/api/revalidate`, `proxy.ts` (CSP nonce) and
  security headers are kept as they are.
- Content comes from a typed local repository (a snapshot of the public API), so the site runs
  without the backend.
- No backend, database, DNS or production configuration changes.

## Stages

| Stage | Deliverable | Status |
|---|---|---|
| 1 | Worktrees and branches; baseline hashes recorded | done |
| 2 | Reference research and audit (`REFERENCE_DESIGN_AUDIT.md`) | done |
| 3 | Remove the legacy public UI while keeping admin dependencies | done |
| 4 | Design tokens, fonts, global styles (`styles/editorial.css`) | done |
| 5 | Content contracts, fixtures snapshot, local repository | done |
| 6 | Layout shell: header (blend mode), mobile menu, footer, skip link | done |
| 7 | Home page: 14 sections + footer in reference order | done |
| 8 | Work index and project detail | done |
| 9 | About, Thoughts index, article, Contact, Legal, 404 | done |
| 10 | Motion primitives (intro, roll, word/char reveal, parallax, marquee) | done |
| 11 | SEO: metadata, JSON-LD, sitemap, robots, 308 redirects | done |
| 12 | Tests: Vitest unit/integration; Playwright e2e, a11y and visual | done — see `TESTING_REPORT.md` |
| 13 | Visual QA against the reference | done — see `VISUAL_QA_REPORT.md` |
| 14 | Performance (Lighthouse, production build) | done — see `PERFORMANCE_REPORT.md` |
| 15 | Docs, PRs (frontend, then the umbrella pointer bump) | see PRs |

## Key decisions

1. **Keep the stack** (Next.js 16 App Router, React 19, Tailwind v4). No GSAP or Lenis: every
   observed effect is built with CSS (sticky, keyframes, backdrop-filter) plus a small in-house
   scroll engine (`lib/hooks/use-scroll-progress.ts`). That engine replaced the planned
   `motion/react` scroll values, so `motion` was uninstalled. No new runtime dependencies were
   added.
2. **Fonts:** Inter + IBM Plex Mono, the same OFL families the reference uses, self-hosted
   through `next/font`.
3. **Routes:** `/work` and `/thoughts` follow the reference. The old indexed URLs (`/projects…`,
   `/blog…`) answer with permanent (308) redirects.
4. **Content:** a `PortfolioContentRepository` interface with a local fixture implementation. The
   fixtures are a normalized snapshot of the live public API, made by
   `scripts/snapshot-content.mts` (a GET-only script), so the copy is real rather than invented.
5. **Contact:** client-side validation, then a real `mailto:` hand-off. Nothing claims a message
   was "sent".
6. **Rendering:** public pages render per request (`connection()` in `PublicChrome`) so the
   existing nonce-based CSP applies to Next.js scripts. The CSP was not relaxed.
7. **Indexing:** only production (`VERCEL_ENV=production`, or unset when self-hosted) is
   indexable. Previews of the fixture-backed site serve `Disallow: /`.

## Rollback

Revert the frontend PR, or reset the umbrella submodule pointer to its previous commit (`a6891b2`).
The backend pointer (`81601e3`) and all data are untouched, so no backend rollback is needed.

## Document index

`REFERENCE_DESIGN_AUDIT` · `TRACEABILITY` · `FRONTEND_ARCHITECTURE` · `DESIGN_SYSTEM` ·
`MOTION_SYSTEM` · `COMPONENT_INVENTORY` · `CONTENT_MODEL` · `RESPONSIVE_DESIGN` ·
`PERFORMANCE_REPORT` · `TESTING_REPORT` · `VISUAL_QA_REPORT` · `BACKEND_INTEGRATION_PLAN`
