# Frontend Architecture — Phase 01 editorial rebuild

> **Author:** ChamathDilshanC · **Last updated:** 2026-12-05
> **Scope:** the public site. The admin CMS (`/ChamathDilshanC`), `/api/revalidate`, `proxy.ts`
> and the security headers are unchanged by Phase 01.

## 1. Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 16.3 App Router (Turbopack) | Async `params`; `proxy.ts` instead of `middleware.ts` |
| UI | React 19.2, TypeScript (strict, `noUncheckedIndexedAccess`) | Server Components by default; client components only where state or scroll is needed |
| Styling | Tailwind CSS v4 (`@theme` tokens in `app/globals.css`) plus `styles/editorial.css` | Custom breakpoints `m` 810 px, `l` 1200 px, `xl` 1600 px |
| Fonts | Inter and IBM Plex Mono through `next/font/google` (self-hosted at build) | Geist is loaded only inside the admin layout |
| Images | `next/image` with a Cloudinary loader (`lib/media.ts`) | `images.qualities: [75, 85]` |
| Motion | A small in-house scroll engine plus CSS keyframes | No GSAP, Lenis or `motion` at runtime (see `MOTION_SYSTEM.md`) |
| Tests | Vitest 2 (unit and integration), Playwright 1.65 with axe-core (e2e, a11y, visual) | See `TESTING_REPORT.md` |

Runtime dependencies were reduced. `three`, `@react-three/fiber`, `lenis`, `reshaped`,
`@animate-ui/react` and `motion` served only the removed public UI and were uninstalled. The admin
uses shadcn/ui (`radix-ui`, `class-variance-authority`), `lucide-react`, Tiptap, `swr`,
`goey-toast`, `clsx` and `tailwind-merge`; `@tabler/icons-react` was replaced by `lucide-react`.

## 2. Directory layout

```text
app/
├── (public)/                 public routes; layout.tsx wraps every page in <PublicChrome>
│   ├── page.tsx              home (14 sections + footer)
│   ├── work/ , work/[slug]/  work index and project detail
│   ├── thoughts/ , thoughts/[slug]/
│   ├── about/ , contact/ , privacy-policy/ , terms-of-use/
├── ChamathDilshanC/          admin CMS (unchanged apart from loading Geist locally)
├── api/revalidate/           on-demand revalidation (unchanged)
├── not-found.tsx             editorial 404 (inside PublicChrome)
├── sitemap.ts , robots.ts    environment-aware indexing
└── layout.tsx , globals.css  root layout, fonts, tokens
components/
├── layout/    site-header, site-footer, public-chrome, back-to-top
├── home/      one file per home section
├── work/      project rows, hero, case study, more-projects
├── thoughts/  article rows, cover, body, neighbours
├── about/ contact/ legal/ media/
├── motion/    scroll-progress, reveal-text, parallax, in-view, marquee, rotating-ring
└── ui/        icons, roll-text, highlight-link, mono-label, fit-text
content/
├── contracts/            typed content model (the Phase 01/02 boundary)
├── fixtures/             snapshot of the public API plus editorial copy
├── mappers/from-api.ts   API → contract mapping (used by the snapshot script)
└── repositories/         PortfolioContentRepository + LocalPortfolioRepository
lib/          seo, format, text, contact, nav, style, media, hooks/use-scroll-progress
styles/editorial.css      motion keyframes, textures and effect classes
tests/        Vitest suites; tests/e2e Playwright specs
```

## 3. Rendering and the CSP

`proxy.ts` sets a per-request nonce and a strict `script-src 'nonce-…' 'strict-dynamic'` policy.
Next.js reads the nonce from that header and applies it to its own scripts, but only when a page is
rendered for the request. A statically prerendered page would have scripts without the nonce, and
the policy would block them.

So `PublicChrome` (shared by every public page and the 404) calls `await connection()` from
`next/server`. Every public page is therefore rendered per request (`ƒ` in the build output). The
CSP was **not** weakened: there is no `unsafe-inline` and no `unsafe-eval` for scripts. JSON-LD
scripts carry the same nonce (`lib/seo.ts → JsonLd`).

Consequences:

- Time to first byte includes a server render. Fixture reads are in-memory, so it is small
  (≈ 0.45 s TTFB locally under Lighthouse, mostly framework work).
- Phase 02 can add `fetch` caching (`next.revalidate` and tags) inside the API repository without
  changing this model. See `BACKEND_INTEGRATION_PLAN.md`.

In development the console shows "eval() is not supported…". React wants `eval` for dev-only
debugging, and the CSP correctly refuses it. Production React never uses `eval`, and the
Playwright CSP check runs against a production build.

## 4. Data flow

```text
page.tsx (Server Component)
  └─ getRepository()  ── React cache(): one instance per request
       └─ LocalPortfolioRepository  ── content/fixtures/*  (Phase 01)
            ↳ Phase 02: ApiPortfolioRepository implements the same interface
```

Pages never import fixtures or call the API directly. Components receive plain typed props, and
the repository returns deep copies, so no page can mutate shared content.

## 5. Client components

Only these run in the browser:

- `site-header.tsx`: menu state, focus trap, scroll lock, `inert` page.
- `back-to-top.tsx`.
- `selected-work.tsx`: hover or focus swaps the large image.
- `contact-form.tsx`: validation and delivery through the backend.
- `chat-panel.tsx`, `chat-launcher.tsx`: the streamed assistant conversation.
- `protected-documents.tsx`, `testimonial-carousel.tsx`: dialog and quote stepping.
- `article-cover.tsx`: video pause and play.
- `media-image.tsx`: the `next/image` loader function.
- Motion primitives: `scroll-progress`, `parallax`, `in-view`.

Everything else, including text splitting for reveals, renders on the server, so the browser
receives finished markup.

## 6. SEO and indexing

- `lib/seo.ts → pageMetadata()` builds the canonical URL, Open Graph and Twitter fields for every
  route. Detail pages use `generateMetadata`.
- JSON-LD: `WebSite` and `Person` (home), `CollectionPage` (work), `CreativeWork` (project),
  `ProfilePage` (about), `Blog` (thoughts), `BlogPosting` (article) and `ContactPage` (contact).
- `indexable()` is true only when `VERCEL_ENV` is `production` or unset (self-hosting). Preview and
  development deployments serve `robots.txt: Disallow: /` and an empty sitemap, so fixture-backed
  previews are never indexed.
- The sitemap lists the static routes, every project and every article, and never the admin
  routes. `robots.txt` disallows `/ChamathDilshanC` and `/api/` in production.
- The legacy URLs `/projects`, `/projects/:slug`, `/blog` and `/blog/:slug` answer with 308
  permanent redirects (`next.config.ts`).

## 7. Accessibility architecture

- A skip link targets `main#main-content` (`tabIndex=-1`), and back-to-top targets `#top`.
- Split text (reveals, roll text): screen readers get one `sr-only` copy, and the split copy is
  `aria-hidden`.
- Mobile menu: `aria-expanded` and `aria-controls`; the page behind is `inert`. It traps focus,
  closes on Escape and returns focus to the toggle. Scroll is locked while it is open.
- Reduced motion turns off scroll-linked effects, entrances, marquees, rotation and video autoplay.
  Content is never hidden behind motion.
- Text colours meet WCAG 2.2 AA (axe-verified). See `DESIGN_SYSTEM.md §2` for the tokens adjusted
  away from the reference for contrast.

## 8. What Phase 01 removed

The previous public UI and its helpers were deleted. The admin CMS, the revalidation endpoint and
`lib/api.ts` (used by admin) are untouched. Removed public features with no counterpart in the
reference design:

- the AI "about chat" (`lib/chat.ts`, `components/sections/about-chat.tsx`)
- the API contact sender (`lib/contact.ts` was rewritten as a validated `mailto:` hand-off)
- the protected document viewer
- the paginated card grids
- the WebGL and 3D components
- the Lenis smooth scroll
- the public API reader `lib/content.ts`

Its caching behaviour (tagged `revalidate: 600`, tolerating 5xx) is recorded in
`BACKEND_INTEGRATION_PLAN.md` so Phase 02 restores it.
