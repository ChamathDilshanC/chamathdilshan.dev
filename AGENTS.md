<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project rules — chamathdilshan.dev frontend

`CLAUDE.md` imports this file, so these rules apply to every coding agent and contributor.

## Scope and safety

- The public site lives in `app/(public)`. The admin CMS (`app/ChamathDilshanC`, `components/admin`,
  `lib/admin`, `lib/api.ts`) is out of scope for public-site work. Do not remove or restyle it
  unless a task says so.
- Never work on `main` directly, force-push, rewrite history, or run destructive Git cleanup
  (`reset --hard`, `clean -fd`, `stash` of someone else's work). A push to `main` deploys to
  production.
- Never change backend code, the backend submodule pointer, Supabase data or schemas,
  production environment variables, or DNS/Cloudflare/Cloudinary/Vercel settings.
- Never commit secrets (`.env*` other than `.env.example`), third-party reference media, or
  screenshots with private browser content.
- Do not weaken `proxy.ts` (nonce CSP) or `lib/security-headers.ts` to make an effect or asset
  work. Public pages render per request (`connection()` in `PublicChrome`) so the nonce applies.

## Design fidelity

- The public design recreates the layout and motion of https://vertical.framer.media/ as
  documented in `docs/frontend/REFERENCE_DESIGN_AUDIT.md`. Map changes to a row in
  `docs/frontend/TRACEABILITY.md` and keep that table current.
- Never copy Framer bundles, CSS, photography, copy or illustrations. Never hotlink reference
  assets. Use the owner's content through the repository.
- Use the tokens in `app/globals.css` (`docs/frontend/DESIGN_SYSTEM.md`). Do not add ad-hoc
  colours. Text must meet WCAG 2.2 AA: use `steel`/`smoke` on light grounds, `ash`/`mist` on ink,
  and `mist` only for large text on paper.
- Breakpoints are `m` 810, `l` 1200, `xl` 1600. Check 320–1920 px for horizontal overflow (grid
  children with long words need `min-w-0`).
- Motion follows `docs/frontend/MOTION_SYSTEM.md`:
  - server-rendered final state;
  - scroll effects through `useScrollProgress` (no React state on scroll);
  - animate only transform, opacity, clip-path or colour;
  - every effect has a reduced-motion fallback that shows content immediately.
- Never claim pixel-perfect matching, test results or measurements without evidence. Evidence of
  this build only goes in `artifacts/frontend-redesign/`.

## Content

- Admin screens use the controls in `components/admin/ui.tsx` (shadcn/ui primitives live in
  `components/admin/shadcn`) and `lucide-react` icons. Do not import them into public pages.
- Edits to sections, projects, articles, experience and skills go through drafts
  (`components/admin/draft-editor.tsx`). Do not add an editor that overwrites published content
  as the owner types or saves.
- Pages read content only through `getRepository()` (`content/repositories`). Never import
  fixtures or call the API from a component.
- Do not invent qualifications, employers, projects, metrics or achievements. Report data
  problems to the owner instead of silently editing them (`docs/frontend/CONTENT_MODEL.md`).
- The contact form posts to the backend's `/api/contact`. It reports success only after the API
  accepts the message; never claim a message was sent otherwise.
- Rich article bodies are JSON, never HTML. Keep `lib/richtext.ts` and the API's allow-list
  (`app/schemas/richtext.py` in the backend) in step, and do not render them with
  `dangerouslySetInnerHTML`.
- Testimonials come only from the CMS. Never add placeholder or invented quotes.
- Protected experience documents are served by the API. Never put a storage address for them in
  markup, content or logs.

## Code conventions

- TypeScript strict. Server Components by default; add `"use client"` only for state, effects or
  browser APIs.
- Next.js 16: async `params`, `proxy.ts` (not middleware), and `next/image` with `loading="eager"`
  + `fetchPriority="high"` for the LCP image. `images.qualities` is `[75, 85]`.
- Tailwind v4 utilities; CSS variables via `m:top-(--gy)` syntax; shared effects live in
  `styles/editorial.css`.
- Accessibility: one `h1` per page, labelled landmarks, visible focus, `aria-hidden` on decorative
  or duplicated split text with an `sr-only` copy, and 24 px minimum targets.

## Documentation and authorship standard

Every source file starts with a JSDoc header:

```ts
/**
 * @file name.ts
 * @description What the file is for and why it exists.
 *
 * @author ChamathDilshanC
 * @created YYYY-MM-DD      (keep the original date when editing; find it in git history)
 * @lastModified YYYY-MM-DD (the actual date of this change)
 */
```

- Public functions and components get JSDoc. Comments explain *why*, not *what*.
- No AI attribution in file headers, comments, commits or PR descriptions. No `Co-Authored-By`
  trailers for AI tools and no "Generated with" footers. Hooks and CI reject them.
- Commits: author and committer `ChamathDilshanC`, using the configured local email. Use
  `.gitmessage` with types `feat|fix|docs|refactor|test|chore|perf|security`. Keep commits
  focused.

## Verify before claiming done

```bash
npm run lint && npm run typecheck && npm test
npm run build && npm run test:e2e        # Playwright against the production server on :3100
```

Record results honestly in `docs/frontend/TESTING_REPORT.md` and
`docs/frontend/PERFORMANCE_REPORT.md`, including failures and gaps.
