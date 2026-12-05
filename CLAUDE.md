# CLAUDE.md

Instructions for Claude Code in this repository. Read `AGENTS.md` too: its
rules apply to every coding agent, including you.

## What this project is

Chamath Dilshan's portfolio: a Next.js 16 port of the "Vertical" editorial
layout (originally built in Framer), filled with content from the portfolio
CMS, plus the CMS admin at `/ChamathDilshanC`. Public routes: `/`, `/work`,
`/work/[slug]`, `/thoughts`, `/thoughts/[slug]`, `/contact`,
`/privacy-policy`, `/terms-of-use` and the 404 page. The goal is **visual and
motion parity** with the original layout at three breakpoints:

- desktop ≥ 1200 px
- tablet 810–1199.98 px
- phone ≤ 809.98 px

Treat any change that shifts layout, timing or easing away from the original as
a regression, unless the user asks for it.

## Commands

```bash
npm run dev         # dev server (Turbopack)
npm run build       # production build; must stay clean (no warnings)
npm run lint        # ESLint; must report 0 problems
npm run typecheck   # next typegen + tsc --noEmit
npm test            # Vitest unit tests
```

Run `lint`, `typecheck`, `test` and `build` before you report a task as done.
The app needs `NEXT_PUBLIC_API_URL` (the CMS backend); see `.env.example`.

## Where things live

- `src/components/sections/<name>/variants/{Desktop,Tablet,Phone}.tsx`:
  server-rendered markup of the home page for each breakpoint.
- `src/components/pages/<page>/`: markup of every other page
  (`sections/*.tsx` + `<Name>Page.tsx`). Detail pages share one template
  each: `pages/work-detail/template/` and `pages/thought-detail/template/`,
  filled from a project or article record.
- `src/app/(site)/`: public routes; `src/app/ChamathDilshanC/`: the admin;
  `src/app/global-not-found.tsx`: the 404 page.
- `src/content/`: the content layer. `repositories` read the CMS API (cached
  and tagged for revalidation); `site.ts` has `getHomeData`, `toImage`,
  `toMedia` and the other helpers the markup uses. `contracts` holds the
  types. `docs/frontend/CMS_MAPPING.md` lists which CMS field fills which
  block.
- Class names (`framer-xxxxxx`) are styling hooks for the stylesheets, so
  never rename them. All markup is maintained by hand now; the generator is
  not part of the repo.
- `src/app/(site)/layout.tsx` (through `SiteDocument`) holds the persistent
  chrome (navigation, footer, smooth scroll). Each route renders its page
  body and `<EffectsRuntime data={fx} />`.
- `src/components/framer/BreakpointSwitch.tsx` renders all three layouts on
  the server; CSS in `breakpoints.css` shows one of them. After hydration
  (and on client-side navigation) only the active layout stays mounted, so
  anchors such as `#about-me` and DOM queries find the visible copy.
  `EffectsRuntime` re-initialises the effects after a breakpoint change.
- `src/lib/fx/`: the client effects runtime, booted by
  `providers/EffectsRuntime.tsx`. `index.ts` wires every module.
- `src/data/fx/<page>.json` (`layout.json` for nav and footer): effect
  configs `{ effects, appear }`. `effects` is keyed by `data-fx` with the
  shape `{ default, tablet?, phone? }`, and `null` turns the effect off at
  that breakpoint.
- `src/lib/seo.ts`: page metadata built from the CMS SEO fields.
- `src/data/component-variants.json`: smart-component variant classes and
  their transitions, used by `effects/variants.ts`.
- `src/styles/framer/framer.css`: styles shared by every page.
  `src/styles/pages/<page>.css`: styles of one page, imported by its route.
- `src/styles/framer/runtime.css`: styles for DOM that the runtime creates.
  Put new hand-written CSS here, not in `framer.css`.
- Contact form: `src/lib/fx/effects/contact-form.ts` posts from the browser
  to the backend's `POST /api/contact`, which validates, rate-limits and
  emails it.
- `src/proxy.ts`: the admin's per-request nonce Content Security Policy
  (matched to `/ChamathDilshanC` only). Public pages get the static policy
  from `publicContentSecurityPolicy` via `next.config.ts`. Don't weaken either.

## Rules for changes

- **Edit every breakpoint.** A text or image change normally touches all
  three variant files.
- **Starting styles must match the effect.** An element with an appear effect
  is server-rendered in its `enter` state (inline opacity/transform). If you
  change one, change the other.
- **Compose transforms through `FxNode`.** Never write `style.transform`
  directly on an element that `FxNode` manages, or the effects will overwrite
  each other. For an independent offset, use the CSS `translate`, `scale` or
  `rotate` properties, as `phone-menu.ts` does for the icon bars.
- **Respect reduced motion.** Every effect receives `reduced`. In that mode,
  jump to the final state.
- **Clean up.** Each `init*` function returns a cleanup that removes
  listeners, observers and inserted nodes.
- **Use `next/link`** for internal links. Add `prefetch` to links that point
  to `[slug]` detail pages, so navigation to them is instant.
- **Content comes from the CMS.** Don't hard-code copy or media that the CMS
  models; map it from `src/content` and update `CMS_MAPPING.md`. Handle empty
  fields and short lists (the slot stays empty, nothing throws).
- **No template media.** The repository is public: never commit the original
  template's photos, videos, icons or copy. Owner assets live in
  `public/images/brand`; fonts in `public/fonts`.
- **Public pages are static.** They are prerendered (`○`/`●` in the build
  output), served from the CDN and revalidated when the admin publishes.
  Never read the request (`headers()`, `connection()`, cookies outside draft
  mode) in public pages, their layout or the chrome: one call makes every
  page dynamic and slow again.
- **Keep it fast.** Don't add `autoPlay`/eager preloading to videos, and use
  `loading="lazy"` on images below the fold. Cloudinary images go through
  `optimizedImage` (`src/lib/media.ts`); client components take the width
  from `useMediaWidth()` (set per layout by BreakpointSwitch).

## Documentation standard (required)

Every file starts with this header. Update `@lastModified` when you edit the
file.

```ts
/**
 * @file FileName.ts
 * @description One or two sentences on what the file contains.
 * @author ChamathDilshanC
 * @created YYYY-MM-DD
 * @lastModified YYYY-MM-DD
 */
```

Document code as follows:

- **Exported functions:** JSDoc/TSDoc with `@param`, `@returns`, `@throws`
  (when the function can throw) and `@example`.
- **React components:** document their purpose, every prop and their
  behaviour, including what is client-only.
- **Hooks:** document the state they hold and the side effects they run.
- **Non-obvious logic:** add inline comments that explain *why*, especially
  values ported from the original (eases, delays, magic offsets).

## Verifying visual parity

Run the dev server and compare each route against the same path on
https://vertical.framer.media/ at 1440, 900 and 390 px wide (layout and
motion only: the content differs). Many sections are `100vh` tall, so compare
at the same viewport height, or differences will show up that are not bugs.
