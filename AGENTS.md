<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Coding-agent instructions

## Project

Chamath Dilshan's portfolio: a Next.js 16 (App Router, React 19, TypeScript)
port of the "Vertical" editorial layout, filled from the portfolio CMS, plus
the CMS admin at `/ChamathDilshanC`. Every public page keeps pixel and motion
parity with the original layout at three breakpoints:

- desktop ≥ 1200 px
- tablet 810–1199.98 px
- phone ≤ 809.98 px

See `README.md` for how it works and `docs/frontend/CMS_MAPPING.md` for
which CMS field fills which block.

## Setup and checks

```bash
npm install
npm run dev
npm run lint && npm run typecheck && npm test && npm run build   # all must pass cleanly
```

## Conventions

- **Markup:** home sections live in `src/components/sections/<name>/variants/`.
  Other pages live in `src/components/pages/<page>/`. Keep the `framer-*`
  class names (CSS depends on them) and edit all three breakpoint copies
  together.
- **Effects:** effects are declarative. Tag an element with `data-fx="key"`
  and configure it in `src/data/fx/<page>.json` (`layout.json` for nav and
  footer). Component behaviour goes in its own module under
  `src/lib/fx/effects/`, and that module must be registered in
  `src/lib/fx/index.ts`.
- **Transforms:** don't write `element.style.transform` for elements managed
  by `FxNode`. Use `FxNode` layers or the CSS `translate`, `scale` or `rotate`
  properties.
- **Effect requirements:** every effect must honour `prefers-reduced-motion`
  and return a cleanup function.
- **CSS:** put hand-written CSS in `src/styles/framer/runtime.css`. Styles
  used by one page only belong in `src/styles/pages/<page>.css`.
- **Links:** use `next/link` for internal links, with `prefetch` on links to
  `[slug]` routes.
- **Content:** text and media come from the CMS through
  `src/content` (repositories, `getHomeData`, `toImage` / `toMedia`). Never
  commit template photography, video, icons or copy: the repository is public.
  Owner assets live in `public/images/brand`.
- **Security:** do not weaken `src/lib/security-headers.ts`. The admin gets a
  per-request nonce CSP from `src/proxy.ts` (matched to `/ChamathDilshanC`
  only); public pages are prerendered and get the static
  `publicContentSecurityPolicy` from `next.config.ts`.
- **Static public pages:** public routes must stay `○`/`●` in the build output
  (served from the CDN, revalidated when the admin publishes). Don't read the
  request (`headers()`, `cookies()` outside draft mode, `connection()`) in
  public pages, layouts or the chrome.
- **Performance:** don't autoplay or preload videos eagerly; keep CMS reads
  cached (the repositories tag them for revalidation). Pass Cloudinary image URLs
  through `optimizedImage` (`src/lib/media.ts`); inside client components use
  `useMediaWidth()` for the layout's width.

## Documentation (required for every file)

- **File header:** start each file with a header containing `@file`,
  `@description`, `@author ChamathDilshanC`, `@created` and `@lastModified`.
  Update `@lastModified` on every edit.
- **Functions and methods:** use JSDoc/TSDoc with `@param`, `@returns`,
  `@throws` (when relevant) and `@example`.
- **Components and hooks:** components document their purpose, props and
  behaviour. Hooks document their state and side effects.
- **Inline comments:** explain complex logic, including any values ported
  from the original (eases, delays, offsets).
