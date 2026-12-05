# Reference Design Audit — "Vertical" editorial portfolio

> **Reference:** https://vertical.framer.media/ (Framer template "Vertical — Editorial-Style Portfolio").
> **Audited:** 2026-12-03 by ChamathDilshanC.
> **Method:** Claude in Chrome (live DOM, computed styles, link inventory) plus scripted Playwright
> captures (Chrome channel, DPR 1) at 1440×900 and 390×844, with stepped scrolling so scroll-linked
> states were recorded. Interaction checks covered the intro timeline (0–3.5 s), nav hover, the
> mobile menu and work-row hover.
>
> Captures are kept out of Git because they contain the template author's proprietary
> photography. Only measurements and descriptions are recorded here.

Each value below is labelled **[M]** (measured from computed styles or element boxes),
**[I]** (inferred from screenshots or recordings) or **[U]** (could not be verified).

---

## 1. Page inventory

| Reference route | Purpose | Local route |
|---|---|---|
| `/` | Long-form editorial home page (≈16 200 px tall at 1440) | `/` |
| `/#about-me` | "I'AM" about block inside the home page; the nav "About" target | `/about` (full page) + `/#about-me` anchor |
| `/work` | Project index: sticky split rows on a light ground | `/work` (`/projects` redirects) |
| `/work/[slug]` | Project case study (5 samples, e.g. `unstable-sequence`) | `/work/[slug]` (`/projects/[slug]` redirects) |
| `/thoughts` | Journal index | `/thoughts` (`/blog` redirects) |
| `/thoughts/[slug]` | Article (5 samples) | `/thoughts/[slug]` (`/blog/[slug]` redirects) |
| `/contact` | Contact form on a full-bleed dark photo | `/contact` |
| `/privacy-policy`, `/terms-of-use` | Legal pages on white | same |
| `/404` | Custom not-found page | `app/not-found.tsx` |

No search, filtering, pagination, loading screen, cookie banner or custom cursor exists in the reference **[I]**.
The floating "Get Template" badge is Framer marketplace chrome and is out of scope.

## 2. Global typography

| Role | Family | Weight | Size @1440 | Line height | Tracking | Case | Notes |
|---|---|---|---|---|---|---|---|
| Giant wordmark (hero letters, footer name) | Inter | 700 | 409 px **[M]** (≈28.4 vw) | 0.8 **[M]** | −0.08 em **[M]** | upper / title | Framer "fit" text |
| Mega headline ("VERTICAL", "THOUGHTS") | Inter | 700 | 200–241 px **[M]** | 1.0 | −0.07 / −0.08 em | upper | |
| Display XL ("SOME PIECES SETTLE.") | Inter | 700 | 120 px **[M]** | 1.0 | −0.07 em | upper | same size at 390 (wraps) |
| Display L (section headings) | Inter | 700 | 90 px **[M]** | 1.0 | −0.06 em (some −0.08) | upper | 52 px at 390 **[M]** |
| Display M (statements, project titles) | Inter | 700 | 70 px **[M]** | 1.0 | −0.05 em | upper | 29 px at 390 **[M]** |
| Heading 1 ("EMBRACING THE") | Inter | 700 | 58 px **[M]** | 1.0 | −0.04 em | upper | 32 px at 390 |
| Heading 2 (module titles) | Inter | 700 | 52 px **[M]** | 1.0 | −0.06 em | upper | |
| Heading 3 (word-reveal paragraphs, menu links) | Inter | 700 | 40 px **[M]** | 1.0 | −0.04 em | upper | 18 px at 390 |
| Lead (uppercase body) | Inter | 600 | 24 px **[M]** | 1.2 | −0.06 em | upper | |
| Body | Inter | 600 | 16–20 px **[M]** | 1.1–1.2 | −0.04 em | sentence | |
| Nav / labels | Inter | 700 | 16 px **[M]** | 1.0 | −0.04 em | upper | |
| Small label | Inter | 600 | 12–14 px **[M]** | 1.1 | −0.03 em | mixed | "(Project)", "CAT — 1.07" |
| Mono metadata | IBM Plex Mono | 400 | 12–16 px **[M]** | 1.2 | −0.04 em | upper | "PHASE/BREAK", captions, dates |
| Mono micro (badge) | Fragment Mono | 400 | 10 px **[M]** | 1.2 | −0.04 em | upper | template badge only |

**Licensing:** Inter and IBM Plex Mono are SIL OFL. Both are self-hosted at build time through
`next/font/google`, so the exact reference families are used without substitution.
Fragment Mono appears only in the out-of-scope template badge and is not loaded.

## 3. Colour **[M]**

| Token | Value | Use |
|---|---|---|
| ink | `#050609` | page ground, dark text |
| lime | `#81FF28` | accent: hero letters, highlights, footer ground |
| paper | `#F2F2F2` | light sections (work index, thoughts, rabbit block) |
| fog | `#D9D9D9` | light-grey panels, light text on dark |
| graphite | `#292929` | dark text on grey, rules |
| ash | `#ADADAD` / `#CCCCCC` / `#6E6E6E` | secondary text |
| white | `#FFFFFF` | text on imagery, legal page ground |

Imagery is mostly black-and-white with occasional colour. There are no shadows **[I]**. There is
film grain/noise on dark panels **[I]** (detail intro, 404). Rules are 1 px hairlines and 6–8 px
bars in graphite or ink. Ruled-line textures appear as vertical strips of 1 px lines, which are
used as dividers between columns and as a "barcode" band above the footer.

## 4. Layout and grid

- Page gutter **24 px** at every breakpoint **[M]** (x = 24 for left-aligned content at 1440 and 390).
- No max-width container: compositions span the full viewport **[I]**.
- Fixed header 60 px tall **[M]**: `position: fixed; mix-blend-mode: difference; z-index: 10` **[M]**.
  The logo sits left and nav links right with ≈12 px gaps, white text. The blend mode turns it
  black on light grounds and purple on lime.
- Common splits: 50/50 (744 px | 696 px at 1440) and asymmetric 44.6 % | 7 % ruled strip | 48.4 %
  (work index: text 0–644, lines 644–744, image 744–1440) **[M]**.
- Sticky storytelling: split panels pin one half (`top: 0`) while the other half scrolls **[I]**.
- Breakpoints (Framer defaults) **[I]**: desktop ≥ 1200, tablet 810–1199, phone < 810.

## 5. Home page section inventory (desktop order)

| # | Section | Composition | Motion |
|---|---|---|---|
| 1 | Hero | Black. Giant lime letters split into three diagonal rows (`VER` / `TI` / `CAL`) over a dark full-height portrait (right ⅔). Top right: three-line slogan (lime/white/white) with name and role. Four "PHASE" columns (001–004) with 1 px vertical rules and mono labels. Bottom left: index label + year and a five-item discipline list beside a vertical bar. | Intro (§8.1) |
| 2 | Statement | Square B&W image (540 px) + 70 px uppercase statement flowing into a full-width paragraph; lime "IT ISN'T A PORTFOLIO." then a 24 px uppercase paragraph. | Scroll parallax on the text block **[I]** |
| 3 | Floating gallery | Six portrait photos scattered across three columns at different vertical offsets, each with a mono caption "CITY (YEAR)". | Per-image parallax at different speeds **[I]** |
| 4 | Split "NOTHING STAYS UNTOUCHED" | Left 744 px full-bleed image with label row (`INDX —— // CONCEPTUAL`), inverted tag and 90 px white heading. Right: grey panel with a two-tone 90 px heading and two "CAT — 1.07" cards (label, bar icon, 6 px rule, mono paragraph); below, a dark image panel with a 40 px uppercase statement. | Right panel sticky; image slides over **[I]** |
| 5 | "SOME PIECES SETTLE." | Full-bleed dark image. Lime tag, 120 px centred two-line headline, 40 px subline, small source caption. Four "MODULE — A.x" columns, each with a short lime-segment rule and a mono paragraph. | Headline lines reveal; columns stagger **[I]** |
| 6 | Selected work | Lime half with a 90 px title, label, black bar + 40 px statement + 24 px paragraph and three thumbnail "ARTIFACT" tiles; ruled strip; image half. | Thumbnails swap the large image **[I]** |
| 7 | Archive header | Giant lime "VERTICAL" (≈ full width), 90 px two-line statement, then a folder icon, mono label and a 6 px progress-like bar with a right label. | Scroll-linked letter rise **[I]** |
| 8 | Module index | Five rows: mono "MOD — I/AK", 52 px title, mini-lines glyph with a lime tick, "//001" index, arrow; right column 40 px paragraph behind an 8 px graphite bar. Hairline separators. | **Word-by-word scroll reveal**: words go from dim grey to light grey or lime as the row crosses the viewport **[M]** (colour changes recorded) |
| 9 | Split "EMBRACING THE UNKNOWN" | Left sticky full-height image with a vertical keyword list and 90 px white statement. Right fog panel: 58 px + 90 px heading, 8 px bar, paragraph, mono paragraph, portrait image, 58 px statement, mono two-liner. | Left side sticky **[I]** |
| 10 | Emblem | Paper ground. Two justified side paragraphs (last line darker), centre illustration inside rotating circular text, 200 px black wordmark, monogram + 8 px bar + mono name. | Circular text rotates **[I]** |
| 11 | Three disciplines | Black. Three columns of mono paragraphs. | Fade-up **[I]** |
| 12 | Quote + feature | Lime. 58 px quote with **word reveal from 15 % opacity** **[M]**; square photo; play button + 28 px title, 8 px bar, small uppercase lead, mono line, metadata. | Word reveal |
| 13 | Exhibition | Sticky split: left image, right paper panel with 70 px title, rule, 24 px paragraph, date, venue, outline "SHOWROOM" button. A **frosted glass card** (backdrop blur) scrolls over it: ruled strip, label, two-tone 52 px heading with a lime slash, paragraph, year range, image + giant "AK1.0" + service list. | Card overlays sticky panel |
| 14 | About ("I'AM") — `#about-me` | Black. 90 px giant "I'AM", lime name, 4 px rule, mono line, signature, role; centre portrait 420 × 460; right 40 px statement; then quote, 40 px statement with dimmed words, socials row, "THINGS I DO" list beside a bar, lime "VIEW THE WORK ▸▸" button. | Statement word reveal |
| 15 | Footer | Lime. Vertical barcode band (60 px), giant name (409 px), hairline, contact block (bar + phone/email, studio address in mono), two link columns behind a bar, hairline, giant "VERTICAL", copyright row with a back-to-top arrow. | Barcode band; back-to-top smooth scroll |

## 6. Inner pages

**Work index** **[M]/[I]:** paper ground. Each project is a full-viewport row: "(Project)" label,
90 px two-line title, 16 px uppercase summary, a client/date block beside a 6 px bar on the left;
a 100 px ruled-line strip; a 696 × 720 image on the right that pins as the next row scrolls over
it. On phones the image becomes the row background with white text on top.

**Project detail:** (1) full-viewport hero image with an `INDX ——` label and one-line summary, a
140 px/800-weight two-tone title (white + lime), side labels "Inspiration"/"Released", an indented
24 px paragraph and a faded giant year. (2) White intro: "(Project)", a 90 px single-line title,
summary, dotted hairline, 52 px statement with a "LIVE PROJECT ▸▸" link and an "EXPLORE THE FULL
EXPERIENCE" caption. (3) A vertical-lines texture band. (4) A four-column metadata row (value over
hairline over grey label). (5) A dark noise panel, "(Introduction)", with a 64 px statement
revealed **character by character** as you scroll **[M]**. (6) Process, Challenge, Solution and
Achievements blocks: section label, 52–90 px statements, image + caption, a three-image grid.
(7) Repeated hero with a lime "Live Project ▸▸" button. (8) A 200 px pale "MORE PROJECTS" heading,
a texture band and compact rows (250 × 140 thumbnail, 52 px title, summary, tags over a 4 px bar,
date, arrow).

**Thoughts index:** a 241 px "THOUGHTS" heading, mono label + 8 px bar, a black band with a 90 px
statement, then feature rows (mono date, 64 px title, 6 px rule, 24 px uppercase excerpt, author
avatar) with sticky images on the right, then compact rows.

**Article:** a left 200 px column (author portrait, "Written by", ruled lines) and a right column
(mono date, 90 px title, 8 px rule, 40 px uppercase dek, reading time). Then a full-width cover,
40 px uppercase opening paragraphs, sections with a 40 px heading, 16 px body and offset images
to the right, then related compact rows and the footer.

**Contact:** a full-bleed dark photo; a 70 px lime "CONTACT ME" over a 64 px uppercase statement,
a rule, socials; on the right, name/role, a 20 px paragraph, underline-only inputs (name, email,
message), a "SUBMIT ▸▸" button and a consent line.

**404:** a fog ground with grain, a giant pale "404" row drifting horizontally behind the content,
a centred 70 px two-line headline with an inverted "404" chip, a subline and a lime "TAKE ME HOME ▸▸".

**Legal:** a white ground, 70 px title, 40 px grey uppercase intro, an updated date, a hairline,
and 40 px section headings with 20 px body text and bullets.

## 7. Responsive behaviour (390 px) **[M]/[I]**

- The header keeps the logo; nav collapses to a **white 32 px circle** button.
- Hero: the slogan moves to the top-left; the giant word sets on one line (`VERTICAL`) across the
  phase columns; the portrait stays as background; the discipline list sits at the bottom.
- 50/50 splits stack; sticky pins are removed; full-bleed images become section backgrounds.
- Display sizes step down (90 → 52, 70 → 29, 58 → 32, 40 → 18); the 120 px headline keeps its
  size and wraps word by word.
- The footer stacks: name, contact, address, two link columns, wordmark, copyright.

## 8. Motion inventory

| Id | Trigger | From → to | Timing | Notes |
|---|---|---|---|---|
| 8.1 Hero intro | Load | Each giant-letter row slides in from a masked edge (`VER` from the left, `TI` from the top, `CAL` from the bottom); slogan lines slide horizontally in a mask; header fades/slides down; phase rules draw; mono labels type in | ≈1.2 s total; rows staggered ≈120 ms **[I]**; ease-out expo-like **[I]** | Recorded at 0/250/500/800/1200 ms |
| 8.2 Nav text roll | Hover | Label swaps to a duplicate rolling up from below (three stacked copies in DOM **[M]**) | ≈300 ms **[I]** | Per-letter stagger **[I]** |
| 8.3 Word reveal | Scroll progress through block | Word colour dim → final (grey / lime) | Linear with scroll **[M]** | Module index, quote, about statement |
| 8.4 Char reveal | Scroll | Character opacity 0.2 → 1 | Linear with scroll **[M]** | Project introduction |
| 8.5 Parallax | Scroll | translateY at varying rates | Continuous **[I]** | Floating gallery, hero portrait |
| 8.6 Sticky split | Scroll | One side pinned (`position: sticky`) | — | Splits, work rows, exhibition |
| 8.7 Frosted overlay | Scroll | Blurred card passes over a pinned section | — | `backdrop-filter: blur` **[I]** |
| 8.8 Mobile menu | Tap | Full-screen backdrop-blur overlay reveals top→down; right-aligned 40 px links fade/slide in; the circle morphs into two dots | ≈500 ms **[I]** | |
| 8.9 Circular text | Continuous | Rotation | slow, linear **[I]** | |
| 8.10 404 marquee | Continuous | Horizontal drift of giant "404" | linear loop **[I]** | |
| 8.11 Footer back-to-top | Click | Smooth scroll to top | — | |

Not observed: custom cursor, page-transition overlay, loading screen, image hover zoom on the
home page **[U]** (Framer may run them in variants that weren't triggered).

## 9. Accessibility notes on the reference

The reference splits headings into per-letter nodes without accessible fallbacks, shows no visible
focus styles **[I]**, and puts low-contrast grey text on fog. The local build keeps the look but adds
accessible names for split text, visible focus rings, a skip link, reduced-motion fallbacks and
contrast-checked text tokens.

## 10. What is deliberately not reproduced

- The reference's photography, copy, names, address, illustration (rabbit) and the "Get Template"
  badge are proprietary. They are replaced with the owner's portraits, project imagery and writing,
  and an original SVG emblem.
- No Framer bundles, CSS or assets were downloaded or reused. Every component is an independent
  implementation that matches the observed layout and behaviour.
