# Component Inventory

> **Author:** ChamathDilshanC · **Last updated:** 2026-12-03
> **S** = Server Component, **C** = Client Component. Reference ids point to
> `REFERENCE_DESIGN_AUDIT.md`.

## Layout

| Component | Type | Purpose | Reference |
|---|---|---|---|
| `layout/public-chrome.tsx` | S | Per-request render (`connection()`), `#top` anchor, skip link, header, `main#main-content`, footer | — |
| `layout/site-header.tsx` | C | Blended fixed header (`mix-blend-difference`), RollText wordmark, desktop nav with `aria-current`, mobile circle button and full-screen menu (focus trap, Escape, `inert`, scroll lock) | §7, 8.2, 8.8 |
| `layout/site-footer.tsx` | S | Lime footer: barcode band, FitText name, contact grid, link columns, wordmark, copyright, back-to-top | §5 row 15 |
| `layout/back-to-top.tsx` | C | Smooth scroll to `#top`, then focus | 8.11 |

## Motion and UI primitives

| Component | Type | Purpose |
|---|---|---|
| `motion/scroll-progress.tsx` | C | Publishes `--p` (0..1) on any element (`as` prop) |
| `motion/reveal-text.tsx` | S + C | `RevealWords`, `RevealChars` (`driven` takes `--p` from a parent); accessible single copy |
| `motion/parallax.tsx` | C | Scroll-linked translate |
| `motion/in-view.tsx` | C | `data-inview` toggle for staggered fade-up children |
| `motion/marquee.tsx` | S | CSS marquee (404 background) |
| `motion/rotating-ring.tsx` | S | SVG `textPath` ring, unique `useId` path id; clipped to its box |
| `ui/roll-text.tsx` | S | Per-letter roll on hover and focus (two copies; one hidden from AT) |
| `ui/highlight-link.tsx` | S | Lime label link with double arrow; internal, external (`rel=noopener`) and `mailto` |
| `ui/mono-label.tsx` | S | IBM Plex Mono label |
| `ui/fit-text.tsx` | S | One-line giant word sized to the viewport by measured em width; `decorative` hides it from AT |
| `ui/icons.tsx` | S | Original inline SVG icon set |
| `media/media-image.tsx` | C | `next/image` with the Cloudinary or video-poster loader, tones, eager/priority for LCP |

## Home (`components/home/`), in page order

| # | Component | Reference §5 row |
|---|---|---|
| 1 | `home-hero.tsx` | 1 Hero (giant diagonal letters, slogan, phases, disciplines) |
| 2 | `statement-section.tsx` | 2 Statement |
| 3 | `floating-gallery.tsx` | 3 Floating gallery (project covers, parallax) |
| 4 | `principles-split.tsx` | 4 Split "Nothing stays untouched" → "Nothing ships untested" |
| 5 | `settle-section.tsx` | 5 "Some pieces settle." |
| 6 | `selected-work.tsx` (C) | 6 Selected work (thumbnails swap the large image) |
| 7 | `archive-header.tsx` | 7 Archive header (giant wordmark) |
| 8 | `discipline-index.tsx` | 8 Module index (word reveal) |
| 9 | `unknown-split.tsx` | 9 Split "Embracing the unknown" → "Debugging the unknown" |
| 10 | `emblem-section.tsx` | 10 Emblem (original terminal SVG emblem in a rotating ring) |
| 11 | `pillars-section.tsx` | 11 Three disciplines |
| 12 | `quote-feature.tsx` | 12 Quote + feature (word reveal; feature = project with a video link) |
| 13 | `spotlight-section.tsx` | 13 Exhibition → project spotlight with frosted card |
| 14 | `about-block.tsx` | 14 About (`#about-me`) |

## Work

| Component | Purpose |
|---|---|
| `work/project-row.tsx` | Full-viewport sticky row (index page); on phones the image becomes the row background |
| `work/project-hero.tsx` | Opening and closing project heroes; exports `primaryLink()` |
| `work/case-study.tsx` | `CaseIntro`, `CaseMeta`, `CaseIntroduction` (sticky char reveal), `CaseStory` (purpose, audience, challenge, solution, architecture, achievements, stack) |
| `work/project-compact-row.tsx` / `work/more-projects.tsx` | "More projects" (three, wrapping around the list) |

## Thoughts, About, Contact, Legal

| Component | Purpose |
|---|---|
| `thoughts/article-feature-row.tsx` / `article-compact-row.tsx` | Index rows |
| `thoughts/article-body.tsx` | `ArticleHeader`, `ArticleContent` (sections with offset images) |
| `thoughts/article-cover.tsx` (C) | Cover image or video with a pause/play control |
| `thoughts/article-neighbours.tsx` | Previous/next and "More thoughts" |
| `about/experience-list.tsx` | Companies and roles (ISO months → "Mon YYYY"/"Present") |
| `contact/contact-form.tsx` (C) | Floating-label form, topic, honeypot, inline errors; sends through the backend |
| `about/protected-documents.tsx` (C) | View-only dialog for protected experience documents |
| `chat/chat-launcher.tsx`, `chat/chat-panel.tsx` (C) | Assistant button, dialog and streamed conversation |
| `home/testimonials-section.tsx`, `testimonial-carousel.tsx` (C) | CMS testimonials, one at a time |
| `legal/legal-page.tsx` | Privacy and terms layout with slugified section ids |

## Routes → components

| Route | Composition |
|---|---|
| `/` | the 14 home sections |
| `/work` | header + `ProjectRow` × n |
| `/work/[slug]` | `ProjectHero` → `CaseIntro` → `CaseMeta` → `CaseIntroduction` → `CaseStory` → closing `ProjectHero` → `MoreProjects` |
| `/about` | FitText "ABOUT", intro reveal, portrait, principles, process, quote, `ExperienceList`, skills |
| `/thoughts` | FitText "THOUGHTS", statement band, `ArticleFeatureRow` × n |
| `/thoughts/[slug]` | `ArticleHeader` → `ArticleCover` → `ArticleContent` → `ArticleNeighbours` → `MoreThoughts` |
| `/contact` | full-bleed portrait, statement, socials, `ContactForm` |
| `/privacy-policy`, `/terms-of-use` | `LegalPage` |
| 404 | `app/not-found.tsx` (grain, marquee, "Expected 200 / Got 404") |
