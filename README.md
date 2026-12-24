# chamathdilshan.dev

Chamath Dilshan's portfolio: a Next.js 16 site with an editorial layout ported
from the "Vertical" Framer template, filled entirely from the portfolio CMS,
plus the CMS admin panel at `/ChamathDilshanC`.

The layout keeps visual and motion parity with the original at three
breakpoints:

| Breakpoint | Width            |
| ---------- | ---------------- |
| Desktop    | ≥ 1200 px        |
| Tablet     | 810 – 1199.98 px |
| Phone      | ≤ 809.98 px      |

> **Content & licensing.** The repository ships none of the template's
> photography, video, copy or icons. All content and media come from the CMS
> (backend API + Cloudinary). Bundled assets are the owner's logo and
> signature (`public/images/brand`), generated line patterns
> (`public/patterns`) and open-licensed fonts (Inter, Figtree, Fragment Mono,
> IBM Plex Mono — SIL Open Font License 1.1). The footer keeps a text credit to
> the template's designer.

## Routes

| Route                | Page                                                     |
| -------------------- | -------------------------------------------------------- |
| `/`                  | Home (About section at `/#about-me`)                     |
| `/work`              | Every published project                                  |
| `/work/[slug]`       | Case study of one project                                |
| `/thoughts`          | Every published article                                  |
| `/thoughts/[slug]`   | One article                                              |
| `/contact`           | Contact form (posts to the backend's `/api/contact`)     |
| `/privacy-policy`    | Privacy policy                                           |
| `/terms-of-use`      | Terms of use                                             |
| `/ChamathDilshanC`   | CMS admin (sign-in required, not indexed)                |
| anything else        | 404 page                                                 |

`/projects`, `/blog` and `/about` (the previous site's URLs) redirect
permanently to `/work`, `/thoughts` and `/`.

Public pages are prerendered (`○`/`●` in the build output) and served from the
CDN; they revalidate every 10 minutes and as soon as the admin publishes
(`/api/revalidate`). A work or thought published later renders on its first
visit and is cached from then on. Their Content Security Policy is static
(`publicContentSecurityPolicy`); the admin keeps a per-request nonce policy
(`src/proxy.ts`).

## Quick start

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_API_URL
npm run dev                  # http://localhost:3000
```

| Script              | What it does                                             |
| ------------------- | -------------------------------------------------------- |
| `npm run dev`       | Development server (Turbopack)                           |
| `npm run build`     | Production build                                         |
| `npm run start`     | Serve the production build                               |
| `npm run lint`      | ESLint (must report 0 problems)                          |
| `npm run typecheck` | Route types + `tsc --noEmit`                             |
| `npm test`          | Unit tests (Vitest)                                      |
| `npm run gen:api`   | Regenerate `src/lib/api-types.ts` from the backend spec  |

Without `NEXT_PUBLIC_API_URL` the site renders the bundled fallback content
(profile and copy, no projects or articles) and the admin cannot sign in. See
`.env.example` for the other variables.

## Project structure

```
public/
  fonts/              self-hosted open-licensed fonts (woff2)
  images/brand/       owner logo and signature (fallbacks when the CMS has none)
  patterns/           line patterns used as section backgrounds
src/
  app/
    (site)/           public routes; layout.tsx renders SiteDocument (nav, footer, smooth scroll)
    ChamathDilshanC/  admin panel (its own <html>, Tailwind)
    api/              preview and revalidate endpoints
    global-not-found.tsx, sitemap.ts, robots.ts
  components/
    sections/<name>/variants/*.tsx   home sections: Desktop / Tablet / Phone markup
    pages/<page>/                    other pages; work-detail/template and thought-detail/template render any CMS item
    layout/                          SiteDocument, navigation, footer
    framer/                          BreakpointSwitch, Words / Chars / Highlighted
    media/Media.tsx                  image/video with reveal, hover and caption
    admin/                           admin UI
  content/            contracts, repositories (API with fallback), mappers, site.ts (home data and media helpers)
  lib/fx/             declarative effects runtime (see below)
  lib/                api client, SEO, security headers, contact client, rich text
  data/fx/            effect configs per page; social.ts holds fallback social URLs
  styles/framer/      fonts, shared styles, breakpoints, runtime.css (hand-written)
  styles/pages/       per-page styles
tests/                Vitest unit tests
docs/frontend/CMS_MAPPING.md   which CMS field fills which block
```

## How it works

### Markup: one server-rendered layout per breakpoint

Each section renders its desktop, tablet and phone layouts side by side.
The `.hidden-*` classes in `breakpoints.css` hide two of them with media
queries, so the HTML is correct before any JavaScript runs and there is no
layout shift on hydration. Once hydrated, `BreakpointSwitch` keeps only the
active layout mounted (client-side navigations mount only that one), which
keeps page switches light and makes in-page anchors resolve to the visible
copy.

The markup is a faithful port of the original pages. It keeps their class
names (`framer-xxxxxx`), which the stylesheets target, and their inline
starting styles (for example `opacity: 0; transform: translateY(…)` for
elements that animate in). It was generated once by a conversion script and
is now maintained by hand like any other source file.

Text and media in that markup come from the CMS. Word- and letter-split text
is rendered by `Words` / `Chars` (`src/components/framer/Words.tsx`), which
produce exactly the spans the effects animate, so CMS text keeps the original
motion. `docs/frontend/CMS_MAPPING.md` lists which field fills which block.

### Motion: a small declarative runtime (`src/lib/fx`)

Each route renders `<EffectsRuntime data={pageFx} />` with its
`data/fx/<page>.json`. The runtime merges it with `fx/layout.json` and reads
these hooks after hydration (and again after every client-side navigation):

| Hook                       | Meaning                                                                 |
| -------------------------- | ----------------------------------------------------------------------- |
| `data-fx="<key>"`          | looks up `effects[key]` for the active breakpoint                       |
| `data-fx-variant='{…}'`    | "variant appear": switch a component's variant class when in view      |
| `data-fx-hover-variant`    | add a `hover` class on pointer-enter (nav links, buttons)              |
| `data-fx-ticker='{…}'`     | endless marquee (`velocity` px/s, `gap`, `direction`)                   |
| `data-framer-appear-id`    | on-load appear animation from `appear[id]`                              |

`effects` entries are `{ default, tablet?, phone? }`. A breakpoint value of
`null` means that effect is off at that breakpoint. Supported effect types:

| Effect            | Module                        | Behaviour                                                        |
| ----------------- | ----------------------------- | ---------------------------------------------------------------- |
| `styleAppear`     | `effects/style-appear.ts`     | animate from an `enter` state when in view / on scroll direction |
| `parallax`        | `effects/parallax.ts`         | scroll speed relative to the page                                |
| `scrollTransform` | `effects/scroll-transform.ts` | spring-smoothed keyframes driven by scroll progress              |
| `loop`            | `effects/loop.ts`             | mirrored/repeating loop, paused off-screen                       |
| `text`            | `effects/text-reveal.ts`      | per word/character/line staggered text reveal                    |
| `hover`           | `effects/hover.ts`            | `whileHover`-style transform                                     |

Several transforms can drive the same element (an appear plus a parallax, for
example). `FxNode` (`fx-node.ts`) composes them into one `transform`/`opacity`
write per frame: translations and rotations add, scale and opacity multiply.
A percentage translate in the server-rendered style (Framer's
`translate(-50%, -50%)` centring) is kept in front of the composed transform.

Component behaviours of the original are ported as dedicated modules:

| Module                          | Behaviour                                                              |
| ------------------------------- | ---------------------------------------------------------------------- |
| `effects/variants.ts`           | FLIP-animated variant switching (marker lines, arrows, buttons)        |
| `effects/variant-content.ts`    | elements that exist only in one variant (Work Types arrow icon)         |
| `effects/phone-menu.ts`         | phone navigation open/close                                            |
| `effects/scroll-text-reveal.ts` | characters light up while scrolling (home quote, case-study overview)  |
| `effects/stroke-draw.ts`        | SVG icon stroke draw-in                                                |
| `effects/image-fade.ts`         | logo sizing to its aspect ratio + fade-in                              |
| `effects/scroll-to-top.ts`      | footer "back to top" button                                            |
| `effects/contact-form.ts`       | contact form: Disabled / Default / Loading / Success / Error button    |
| `effects/share-buttons.ts`      | "share this" icons: share dialogs, spring hover / focus                |
| `effects/ticker.ts`             | 404 page "404 404 …" marquees                                          |

`prefers-reduced-motion` is respected: elements jump to their final state and
scroll-linked motion is disabled.

### Performance

- **Pages**: static HTML from the CDN; the main pages are prefetched once the
  first one is idle (`PrefetchRoutes`), so switching pages needs no request.
- **Media**: images and videos are served by Cloudinary; images are resized
  for the layout that shows them (`MEDIA_WIDTH`), in AVIF/WebP at automatic
  quality.
  `<img>` tags are lazy, and media inside hidden breakpoint layouts is not
  downloaded.
- **Video**: `preload="none"`; a video loads only when it first scrolls into
  view.
- **Fonts**: `font-display: swap`; the two Inter weights used by most headings
  are preloaded. `/fonts` is served with `Cache-Control: immutable`.
- **Data**: one cached read per CMS resource per request
  (`getHomeData` is memoised with React `cache`).

### Search, answer and generative engines (SEO, AEO, GEO)

- **One canonical origin:** `siteUrl` is `https://www.chamathdilshan.com`,
  the host Vercel serves (the bare domain redirects there). Canonical links,
  Open Graph URLs, the sitemap and JSON-LD all use it.
- **Structured data:** every public page prints one JSON-LD `@graph`
  (`src/components/layout/StructuredData.tsx`, built by
  `src/lib/structured-data.ts`): the WebSite and the owner as a Person under
  stable `@id`s (`/#website`, `/#person`), with `sameAs` links to his
  profiles elsewhere, plus what the page is about: ProfilePage (home),
  CollectionPage (work), Blog (thoughts), CreativeWork (a project),
  BlogPosting (an article), ContactPage and BreadcrumbList. All of it comes
  from the CMS.
- **AI crawlers:** `robots.txt` names the crawlers of AI assistants and
  answer engines (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, …) and
  allows them the public site, so they can cite it. The admin and API stay
  disallowed for every crawler.
- **`/llms.txt`:** a markdown summary of the owner, his profiles, projects,
  articles and skills for language models (`src/lib/llms.ts`), prerendered
  and refreshed when the admin publishes.
- **Social card:** `/og.png` (`src/app/og.png/route.tsx`) is generated from
  the profile and used whenever a page and the CMS's SEO settings have no
  image, so every shared link gets a large preview.

After a deploy, submit `https://www.chamathdilshan.com/sitemap.xml` in
Google Search Console and Bing Webmaster Tools.

### Christmas season (1–31 December)

Every December, public pages get falling snow, a Lottie Santa in the
bottom-right corner, Santa's sleigh flying across the top, and looping music
with a mute button (`src/components/seasonal`, mounted in `SiteDocument`).

- **Gate:** `isChristmasSeason` (`src/lib/christmas.ts`) runs in the browser
  against the visitor's local calendar, because pages are prerendered. An open
  tab drops the decorations at New Year without a reload.
- **Cost:** none outside December. In December everything waits for the
  page's `load` event and an idle moment, then loads as one lazy chunk. Santa
  and the sleigh render in a shared Web Worker (off the main thread), and are
  skipped with Data Saver on or on 2G-class connections.
- **Assets:** everything is self-hosted in `public/seasonal`: the three
  dotLottie animations (`santa.lottie`, `santa-sleigh.lottie` and the
  greeting toast's `christmas-greeting.lottie`), the dotLottie wasm, the
  snow script (vendored with its full-screen glow removed) and the music.
  Don't link animations
  from `lottie.host` again: in December 2026 those links started answering
  403 and Santa and the sleigh vanished without an error. A test fails if an
  animation file is missing. The public CSP carries `'wasm-unsafe-eval'` so
  the player can compile its wasm; the admin policy doesn't. After bumping
  `@lottiefiles/dotlottie-react`, copy the new `dotlottie-player.wasm` into
  `public/seasonal` (a test fails until you do).
- **Music:** it tries to play as soon as the decorations load. Browsers decide
  whether sound may start before the visitor interacts; when they refuse, it
  starts on the first click, tap or key press. It pauses in background tabs,
  and a mute is remembered in `localStorage`.
- **Reduced motion:** no snow and no sleigh, and Santa stands still.

## Editing guide

- **Change content:** sign in at `/ChamathDilshanC` and edit Profile,
  Sections (home blocks, page copy, SEO), Projects or Blog. Publishing
  revalidates the site.
- **Change layout or motion:** edit the section markup (all three breakpoint
  copies) or its entry in `src/data/fx/<page>.json`.
- **Wire a new CMS field into the markup:** pass it as a prop or read it with
  `getHomeData()`; render split text with `Words` / `Chars` so effects keep
  working; use `toImage` / `toMedia` for media.
- **Add an effect to an element:** add `data-fx="my-key"` and a matching entry
  in the page's fx file, with a starting inline style equal to its `enter`
  state.

## Documentation conventions

Every source file starts with a header:

```ts
/**
 * @file Name.tsx
 * @description What the file contains.
 * @author ChamathDilshanC
 * @created YYYY-MM-DD
 * @lastModified YYYY-MM-DD
 */
```

Exported functions, components and hooks use JSDoc/TSDoc with `@param`,
`@returns`, `@throws` (when relevant) and `@example`. Component docs describe
purpose, props and behaviour; hook docs describe state and side effects.
Non-obvious logic carries inline comments. See `CLAUDE.md` and `AGENTS.md` for
the instructions given to coding agents.
