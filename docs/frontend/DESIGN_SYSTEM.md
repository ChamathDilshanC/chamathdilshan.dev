# Design System

> **Author:** ChamathDilshanC · **Last updated:** 2026-12-03
> Tokens live in `app/globals.css` (`@theme`). Effect classes live in `styles/editorial.css`.
> Values derive from the measurements in `REFERENCE_DESIGN_AUDIT.md` (§2–§4).

## 1. Typography

| Token (Tailwind class) | Value | Line height / tracking | Use |
|---|---|---|---|
| `text-giant` | `clamp(5.5rem, 28.4vw, 34rem)` | 0.8 / −0.08em | Hero letters (`CHA` / `MA` / `TH`) |
| `text-mega` | `clamp(4rem, 16.8vw, 20rem)` | 0.8 | Large wordmarks |
| `text-display-xl` | `clamp(3rem, 2.7rem + 5.333vw, 9rem)` | 0.9 | Centred headlines ("settle") |
| `text-display-l` | `clamp(2.5rem, 1.6rem + 4.4vw, 6.75rem)` | 1 / −0.065em | 90 px section titles |
| `text-display-m` | `clamp(1.8125rem, 0.861rem + 3.905vw, 5.25rem)` | — | 70 px titles |
| `text-heading-1` | `clamp(1.75rem, 1.2rem + 2.7vw, 4.375rem)` | 1 / −0.045em | 58–64 px statements |
| `text-heading-2` | `clamp(1.75rem, 1.29rem + 2.1vw, 3.875rem)` | — | 52 px titles |
| `text-heading-3` | `clamp(1.125rem, 0.614rem + 2.095vw, 3rem)` | — | 40 px statements |
| `text-lead` | `clamp(1rem, 0.814rem + 0.762vw, 1.75rem)` | — | 24 px uppercase paragraphs |
| `text-body` / `text-small` / `text-label` | 16 / 14 / 12 px | — | Body, captions, mono labels |

**Families.** `font-inter` (Inter, 400–800) is used for everything editorial. `font-plex` (IBM Plex
Mono) is for index labels, metadata and "terminal" copy. Both are the OFL families the reference
uses, self-hosted through `next/font`.

**Fit text.** Giant single-line words ("Chamath Dilshan", "THOUGHTS", "MORE PROJECTS") are sized by
`components/ui/fit-text.tsx` with `font-size: calc((100vw − inset) / em)`. Here `em` is the word's
width in ems, measured once with Playwright and recorded at the call site. No JavaScript measures
text at runtime, so there is no layout shift.

| Word | em width | Where |
|---|---|---|
| Chamath Dilshan (−0.075em) | 7.189 / 7.22 (footer) | footer, about |
| CHAMATH | 4.677 (4.7) | footer wordmark, archive header, emblem |
| THOUGHTS | 5.092 (5.1) | thoughts index |
| ABOUT | 3.178 (3.2) | about |
| MORE PROJECTS / MORE THOUGHTS | 7.487 / 7.895 | detail and article footers |

## 2. Colour

| Token | Hex | Role |
|---|---|---|
| `ink` | `#050609` | Dark grounds, body text on light |
| `lime` | `#81ff28` | Accent: highlights, footer, active states, focus ring |
| `paper` | `#f2f2f2` | Light ground |
| `fog` | `#d9d9d9` | Grey panels |
| `graphite` | `#292929` | Bars and rules |
| `steel` | `#4a4a4a` | Secondary text on light grounds (≥ 7:1 on paper) |
| `smoke` | `#6e6e6e` | Tertiary text on light grounds (4.6:1 on paper; 3.6:1 large text on fog) |
| `mist` | `#8a8a8a` | Faded display titles on paper (3.1:1, large text only); dimmed copy on ink (5.9:1) |
| `ash` | `#adadad` | Muted text on ink only (9:1); never on light grounds |

**Contrast adjustments against the reference.** These were found by axe and fixed; each was
measured.

| Where | Reference | Here | Why |
|---|---|---|---|
| Two-tone headings on fog (home principles, about "How I work") | white on `#d9d9d9` (1.4:1) | `smoke` (3.6:1, large text) | Fails 1.4.3 |
| "MORE PROJECTS" / "MORE THOUGHTS" | pale grey on paper (1.26:1) | `mist` (3.1:1) | They are real `h2` headings |
| Dimmed words and quote on ink | `#4a4a4a` (2.3:1) | `mist` (5.9:1) | Small text on mobile needs 4.5:1 |
| Author and reading-time labels | `#adadad` on white (2.2:1) | `smoke` | Fails 1.4.3 |

## 3. Layout

- Breakpoints: `m` = 810 px (tablet and up), `l` = 1200 px, `xl` = 1600 px. `max-m:` variants hold
  phone-only rules.
- Gutters: 24 px (`px-6`) at every width; the reference uses 24 px at 1440 and 390.
- Splits use percentage tracks that match the reference's measured columns (for example
  `m:grid-cols-[51.67%_1fr]` and `m:grid-cols-[48.3%_1fr]`).
- Full-viewport sections use `svh` units, so mobile browser chrome does not cause jumps.
- Grid children that hold long words use `min-w-0`, and labels with slashes use
  `breakAfterSlashes()`, so no page scrolls sideways from 320 px to 1920 px (verified).

## 4. Textures and effects (`styles/editorial.css`)

- `.tex-hlines` / `.tex-vlines`: ruled-line strips (`--line-color`, `--line-gap`).
- `.tex-grain`: an SVG noise overlay (data URI; no network request).
- `.tex-barcode`: the footer's vertical barcode band (repeating gradient).
- `.text-gradient-fog`: the hero's soft fade overlay.
- `.btn-highlight`: lime label buttons with a double arrow; the `data-tone` attribute sets the
  colour.
- `.swap-first` / `.swap-second`: two statements that swap on desktop; on phones only the first
  is shown.

## 5. Iconography

`components/ui/icons.tsx` holds original inline SVGs: arrows, the double arrow, play, folder, the
bars/level/lines glyphs and social icons. They are decorative (`aria-hidden`) unless they are a
control's only content, in which case the control carries an `aria-label`.

## 6. Imagery

- Cloudinary assets are requested at exact widths (`w_…`, `f_auto`, `q_75`/`q_85`).
- `tone="mono"` / `"mono-dark"` applies the reference's black-and-white treatment with CSS filters.
  The original colour files stay untouched.
- No asset is hotlinked from the reference. A test (`content-repository.test.ts`) fails if fixture
  content mentions a Framer domain.
