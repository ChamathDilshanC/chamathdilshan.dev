<!--
@file CMS_INTEGRATION.md
@description How the new site and admin use the API, and what was verified.
@author ChamathDilshanC
@created 2026-12-04
@lastModified 2026-12-05
-->

# CMS integration and admin

## Content flow

`getRepository()` returns `ApiPortfolioRepository` when `NEXT_PUBLIC_API_URL` is set.
Reads are cached under the tags the API revalidates through `POST /api/revalidate`.
Failures fall back to bundled fixtures and are logged. `content/mappers/sections.ts`
converts the `v2.*` sections to the typed contracts and back.

## Preview

The admin asks the API for a short-lived pass and posts it to `/api/preview`, which enables
Next.js draft mode with an HttpOnly cookie. While previewing, sections, projects, articles,
experience and skills come from the preview endpoints, uncached. Device previews are sized
windows, so the CSP and frame rules are unchanged.

## Drafts and publishing

Sections, projects, articles, experience entries and skills share one editor
(`components/admin/draft-editor.tsx`): save a draft, preview it, publish, discard, unpublish
(not sections or skills) and restore an earlier version into the draft. The published version
stays on the site until a publish. New projects, articles and companies start hidden.

Applied at once, without a draft: list order, the featured, archive and skill visibility
switches in lists (the change is also merged into a waiting draft), media alt text, and
deletion. Turning a hidden item visible from a list asks first if it has unpublished edits.

Leaving with unsaved edits warns on reload, tab close, admin links, search commands and sign
out. The browser's Back button inside the admin is not intercepted.

## Article editor

Articles are written in a Tiptap editor (`components/admin/rich-text/`): headings, bold,
italic, underline, strikethrough, inline and highlighted code blocks, lists, quotes, links,
tables, library images and videos, YouTube embeds, undo and redo, keyboard shortcuts and a
preview that uses the public renderer. Tiptap, lowlight and Lucide are MIT or ISC licensed.

- Storage is the editor's JSON tree (`posts.body`), cleaned by `lib/richtext.ts` and checked
  again by the API. The page builds React elements from it and never parses HTML.
- Classic articles are unchanged. "Convert classic sections" copies their headings,
  Markdown paragraphs, images and videos into the editor; the sections are kept, and
  removing the body brings them back.
- While a body exists the new site shows it instead of the sections. The current production
  frontend shows sections only.
- Pasting HTML with event handlers makes the browser report a blocked inline handler while
  the editor's inert parser reads the clipboard. Nothing runs and the handler is dropped.

## Coverage

`CMS_COVERAGE.md` lists every CMS field of the new site: the page and element it drives, its
API endpoint and database location, media requirements, draft support and how it was
verified. Words built into the layouts (labels, headings, buttons, the contact form and the
404 page) are edited in **Design → Interface text** (`v2.interface`).

## Admin map (`/ChamathDilshanC`)

| Group | Screens |
|---|---|
| Overview | Overview, Analytics |
| Content | Pages, Sections, Projects (duplicate, archive), GitHub AI Studio, Thoughts |
| Profile | Experience, Skills, Education and recognition (in the About section) |
| Design | Media library and storage cleanup, Branding, SEO, Navigation, Interface text |
| System | Site settings, Integrations, Activity logs, Security |

Collapsible sidebar, mobile drawer, breadcrumbs, `Ctrl+K` palette, light, dark and system
themes. Admin styles are scoped to the admin (`styles/admin.css`).

## Media fields

Each upload field shows the registry entry from `GET /api/admin/media/specs`, split into
enforced and recommended. Fields that take an image or a video (article covers, project hero
and gallery) show both entries, because videos there are checked against
`video.landscape`. Files are checked in the browser before anything is signed, and again by
the API against what Cloudinary measured; uploads can be cancelled and retried. New-site
images add a framed preview and a focal point. Specifications are listed in the backend's
`docs/MEDIA_REQUIREMENTS.md`.

On 2026-12-05 every image and video frame of the public pages was measured at 1440, 900 and
390 px and compared with its entry. The card image now has its own entry
(`project.thumbnail`, 1:1) because cards crop it to shapes between 9:16 and 16:9, and the
crops of tall panels on phones and tablets are stated. Recommended sizes stay at 2K or above
(for example 2560×1440 for full-screen images), so originals are not downscaled.

## Charts

`components/admin/charts/line-chart.tsx` is adapted from `@spell/chart` (MIT, no runtime
dependencies, attribution in the file header).

## Verified on 2026-12-05 (local machine)

Production build against a local API on a throwaway PostgreSQL 18.2 cluster, with an
in-memory Cloudinary stand-in and a stand-in mailer. The browser ran with its normal
security policies; the site's CSP lists the local API origin for this build, so nothing was
bypassed.

- Integration suites, all passing: restored features 9/9, drafts and publishing 12/12, rich
  text 9/9, charts 6/6, admin interactions 9/9, interface text 2/2, storage inventory 3/3,
  analytics 4/4, security 11/11, and an admin tour of 116 screens (light and dark, desktop
  and phone) with no console errors. Details are in `TESTING_REPORT.md §4`.
- Playwright on the fixtures build: 58 passed, 0 skipped. Visual regression (`VISUAL=1`):
  20 passed.
- Lighthouse (lab, simulated throttling): see `PERFORMANCE_REPORT.md`. CLS is 0 everywhere;
  mobile simulated LCP is 2.76–3.15 s, above the 2.5 s target, for the reasons given there.
- Axe on the public pages was measured with reduced motion; mid-animation text is faint by
  design.

## Not verified

Real Google sign-in, email codes and contact delivery (Resend), Cloudinary uploads and
deletion, AI providers and their fallback, Redis, revalidation on a deployed site, field Core
Web Vitals, and browsers other than Chrome. Each needs credentials or a deployment that was
not available; none of them is reported as passed.

## Admin interface

| Layer | Where | Rule |
|---|---|---|
| shadcn/ui primitives (MIT) | `components/admin/shadcn/` | Added with the shadcn CLI (`components.json` points its `ui` alias here). Local changes are listed in each header |
| Shared controls | `components/admin/ui.tsx` | Pages use these, so a change of look happens in one place |
| Icons | `lucide-react` | The only icon set |
| Tokens | `styles/admin.css`, `@theme inline` in `app/globals.css` | Colour names get values only while an admin page is mounted; the public site receives none |
| Theme | `lib/admin/theme.ts` | `html[data-admin-theme]`; `dark:` utilities follow it, not the system setting |

Dialogs are Radix dialogs: confirmations use an alert dialog (an outside click does not dismiss it),
and focus returns to the control that opened them (`lib/admin/return-focus.ts`). The select is the
platform's own (shadcn `native-select`).

Do not run `shadcn add` over an existing file without reading the diff, and replace its `cn` import
with `@/lib/utils` if the CLI adds the separate `cn` package.

## Analytics chart (`@spell/chart`)

| Check | Result (2026-12-05) |
|---|---|
| Registry | `https://spell.sh/r/{name}.json`, declared in `components.json`; item `chart` |
| Licence | MIT, Copyright (c) 2025 Spell UI (`github.com/xxtomm/spell-ui`); notice kept in the file header |
| Source | One file, 12 kB; imports only `react` and the project's `cn`; no network, storage or `eval` |
| Dependencies | None |
| Compatibility | Builds and runs on Next.js 16 and React 19 under the nonce CSP |
| Package manager | The repository uses npm, so the shadcn CLI is run with `npx`, not `pnpm dlx` |

It lives at `components/admin/charts/line-chart.tsx` with local changes listed in its header.

| Data | Drawn as | Why |
|---|---|---|
| Visitor trend, page views, sessions | Spell chart | A value over time |
| Period comparison | Spell chart with the previous period dashed, plus the change under each headline number | Two periods on one scale |
| Traffic sources, devices | Ranked bars with each row's share | Categories have no order along an axis, and the component draws only lines |
| Popular projects and articles, pages, referrers, browsers, countries | Ranked bars | The same reason |

The comparison needs `previousSeries` from `GET /api/admin/analytics?compare=true`. Against an older
API the chart draws the current period alone.

