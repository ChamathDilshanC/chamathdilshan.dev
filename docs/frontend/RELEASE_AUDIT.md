# Release audit: privacy, licensing and Git history

<!--
@file RELEASE_AUDIT.md
@description Phase 02.1 audit of the privacy policy against the code, the
licences of third-party code, fonts and media, and what the public Git history
would publish.
@author ChamathDilshanC
@created 2026-12-05
@lastModified 2026-12-05
-->

Audited on 2026-12-05 on branch `feat/vertical-cms-integration` (frontend) and
`feat/portfolio-v2-cms-backend` (backend). Nothing here has been pushed.

## 1. Privacy policy against the implementation

The policy text is CMS content (`content/fixtures/pages.ts`, seeded into the API
from `app/seed/v2.json`), updated to `2026-12-05`.

| Policy statement | Implementation | Status |
|---|---|---|
| Page views are counted without cookies | `lib/analytics` sends `pageview` events with a per-tab session id in `sessionStorage`; no cookie is set for visitors | Verified (analytics.mjs) |
| No IP address or browser details are stored | `analytics_events` has no IP, user-agent or address column; only a device and browser family ("phone", "Safari") is kept, and the visitor id is a keyed HMAC-SHA256 of day, address and browser that cannot be reversed | Verified on PostgreSQL (analytics.mjs step 3) |
| Do Not Track and Global Privacy Control are honoured | Client `mayTrack` skips DNT/GPC; the collector also drops requests carrying `DNT: 1` or `Sec-GPC: 1` | Verified (analytics.mjs step 2) |
| Bots and the owner are not counted | Collector drops bot user agents (including headless browsers); the admin sets an owner flag | Verified |
| Campaign tag (`utm_source`) is recorded as the traffic source | The first page view sends `utm_source` (sanitised, 60 characters); the collector classifies it with the referrer host (`source_of`) | Verified (`test_classification`) |
| Analytics are kept 13 months | `PRUNE_EVERY` removes expired events from the collector once a day (backend `e52215a`) | Verified (unit test) |
| Contact messages are emailed, not stored; sends are counted | `/api/contact` forwards through Resend and records a `contact` event without its contents | Code verified; real delivery blocked (no Resend key) |
| The chat assistant keeps no transcripts | `/api/chat` holds nothing server-side; the conversation lives in the visitor's tab | Verified by reading the code |
| Embedded videos use YouTube's privacy-enhanced mode | The rich-text renderer and editor write `youtube-nocookie.com` embed URLs | Verified (richtext e2e) |
| No third-party scripts or fonts load from other hosts | Fonts are self-hosted by `next/font`; CSP `script-src 'self' 'nonce-…' 'strict-dynamic'`; public pages make no thesvg.org requests | Verified (security.mjs, network logs) |

The LinkedIn URL is kept exactly as provided (`…/in/chamathdilsahnc`) in
`profile.ts` and `app/seed/v2.json`. It was not corrected.

## 2. Third-party code

| Area | Licences | Notes |
|---|---|---|
| Frontend runtime dependencies (direct) | MIT (Next.js, React, Tiptap, lowlight, Radix, SWR, goey-toast, clsx, tailwind-merge), ISC (lucide-react), Apache-2.0 (class-variance-authority), BSD-3-Clause (highlight.js) | All allow redistribution |
| Frontend transitive (production) | MIT 172, Apache-2.0 20, LGPL-3.0-or-later 14, BSD-3-Clause 3, ISC 3, 0BSD 1, CC-BY-4.0 1 | LGPL comes from sharp's prebuilt libvips, which is dynamically linked and not modified. CC-BY-4.0 is `caniuse-lite` data. |
| Copied source | `components/admin/charts/line-chart.tsx` from `@spell/chart` (MIT, Spell UI) | Copyright notice kept in the file header |
| shadcn/ui components | MIT, copied in by the CLI | Modified locally |
| Backend (Python) | MIT, BSD, Apache-2.0, PSF, MPL-2.0 (certifi) | No GPL or AGPL packages |
| Framer "Vertical" template | Not included | The integration branch contains no template source code or assets. `REFERENCE_DESIGN_AUDIT.md` lists what was studied, and nothing was copied. The separate static-port branch (`feat/vertical-portfolio-port`, local only) does contain the template's code and fonts and must stay unpublished. |

## 3. Fonts

| Font | Licence | Delivery |
|---|---|---|
| Inter | SIL OFL 1.1 | `next/font/google`, self-hosted at build time |
| IBM Plex Mono | SIL OFL 1.1 | `next/font/google`, self-hosted at build time |
| Geist (admin only) | SIL OFL 1.1 | `next/font/google`, self-hosted at build time |
| SpaceX.ttf | **Unknown, probably not redistributable** | Deleted from the tree in `2484559`, but still in `main` history (added in `b1f24e6`, 2026-11-16) |

## 4. Images and video

| Asset | Origin | Rights | Status |
|---|---|---|---|
| Owner's Cloudinary uploads (portraits, project media, service images) | The owner's live site | Owner's | OK |
| `public/images/brand/logo.png`, `signature.svg` | Owner's brand | Owner's | OK |
| `public/images/journal/*` (30 files) | `342bf2f`, "generated artwork" | Generated for this site. The owner should confirm the tool's terms allow publishing them. | Owner to confirm |
| `public/images/placeholders/*.jpg` (30 files) | `fe80bf9`, no embedded metadata, no source recorded | **Unknown.** `content/fixtures/media.ts` calls them "project-owned abstract renders", but nothing in the repo records where they came from. | **Unresolved**: needs the owner's confirmation or replacement before launch |
| `artifacts/frontend-redesign/screenshots/*.jpg` | Screenshots of this site | Owner's, but some show the placeholder images above | Inherit the placeholder question |
| Deleted files still in history: `public/images/chatbot-robot.png`, `public/Logo.png`, `public/brand-logo.png`, `app/(public)/Logo.png` | Earlier versions of the site | Owner's brand marks as far as can be told; the robot illustration's origin is unknown | Owner to confirm |

Placeholder images are used by `content/fixtures/media.ts` (`foldLight`,
`streaks`, `paleForm`, `darkForm`, `horizon`) and by
`lib/admin/article-template.ts`. Once the CMS holds the owner's own media,
these fixtures are only the offline fallback. They can then be replaced with
owner uploads, or removed, without changing the design.

## 5. Git history

- `main` is an ancestor of the integration branch, so publishing this branch
  publishes all of `main`'s history. That includes `SpaceX.ttf` and the
  placeholder images, which are **already public** on GitHub, because `main` is
  pushed.
- The integration branch itself adds no third-party assets. Of the 218 files
  it adds, the only binaries are the owner's brand files and screenshots of
  this site. No file the branch adds was later deleted while staying in its
  history.
- The secret scan of every added line found 0 findings: 274 frontend commits
  and 126 backend commits (`scratchpad/t09/secret_scan.py`).

**Owner decision needed before release:**

1. Confirm the licence of `SpaceX.ttf`. If it cannot be redistributed, removing
   it from public history needs a history rewrite of `main` (for example
   `git filter-repo --path public/fonts/SpaceX.ttf --invert-paths`) and a force
   push. Both need explicit approval, and every clone and fork keeps the old
   history anyway.
2. Confirm or replace the 30 placeholder images and the robot illustration.
3. Confirm the terms of the tool that generated the journal artwork.

Until these are resolved, do not treat the public history as cleared for
redistribution.

## 6. Resolution for the release (2026-12-05)

The owner approved the production release on the condition that assets with unresolved
rights are not published, and without rewriting history. So the release branch no longer
ships them:

- `public/images/placeholders/` (30 files) and `public/images/journal/` (30 files) are removed
  from the tree, so the deployed site does not serve them. The new site referenced only one of
  them: the home principles panel in the default content.
- That panel now defaults to the owner's own studio portrait on Cloudinary
  (`sections/home-services/ys254nmblhqryfb7wbom-21.png`, 1152×2048, cropped to 4:5). It is
  in both the fixtures and the API's `v2.json` seed, and the owner can replace it in the CMS.
- The old site's seed defaults that pointed at these files (`content/projects.ts`, `site.ts`,
  `skills.ts`, the article list in `posts.ts`), their exporter (`npm run export:seed`) and
  their test are removed. The API's classic seed (`app/seed/content.json`) is unchanged; the
  new site never draws it.
- The import sample (`lib/admin/article-template.ts`) uses `https://example.com/...` addresses.
- `SpaceX.ttf` is not in the tree and is not deployed.

**Still open (needs a separate approval):** these files, and `SpaceX.ttf`, remain in the
public Git history of `main`. Removing them from history needs a rewrite and a force push.
