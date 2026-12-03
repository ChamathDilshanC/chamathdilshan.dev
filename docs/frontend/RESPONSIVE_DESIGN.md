# Responsive Design

> **Author:** ChamathDilshanC · **Last updated:** 2026-12-03

## 1. Breakpoints

| Name | Min width | Tailwind | Matches the reference's |
|---|---|---|---|
| base | 0 | — | phone layout (≤ 809 px) |
| `m` | 810 px | `m:` / `max-m:` | tablet/desktop switch |
| `l` | 1200 px | `l:` | wide desktop columns |
| `xl` | 1600 px | `xl:` | very wide screens |

Type scales fluidly with `clamp()` between breakpoints (`DESIGN_SYSTEM.md §1`), so there are no
jumps.

## 2. Behaviour by pattern

| Pattern | Phone (< 810) | Tablet and desktop (≥ 810) |
|---|---|---|
| Header | logo + white circle button; full-screen menu | logo + four text links (blend mode) |
| Hero | slogan top-left; giant word on one line; phase labels drop "Phase/" | three diagonal letter rows; four phase columns |
| Splits (principles, unknown, spotlight) | stacked; no sticky pins | 50/50 grid; one side sticky |
| Work rows | image becomes the row background; white text | text left, pinned image right |
| Swap statements | first statement only | both, swapping |
| Footer | stacked: name, contact, links, wordmark | contact grid + link columns |
| Case meta | 2 × 2 grid | four columns on one row (`l:flex`) |

## 3. Verification

Every public route was loaded headless at **320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px**
and checked for horizontal overflow (`scrollWidth − innerWidth`). It is 0 at every width after these
fixes:

| Width | Cause | Fix |
|---|---|---|
| 320 | Selected-work thumbnails (3 × 88 px + gaps) | thumbnails shrink (`basis-[5.5rem] min-w-0`), smaller phone gap |
| 320 | Spotlight meta row (year, rule, "N technologies") | shorter rule on phones; `min-w-0` |
| 320 | Rotating ring's bounding box grows ~1.41× while it spins | ring box clips (the text circle fits inside) |
| 320 | "JavaScript/TypeScript" in case meta and stack | `breakAfterSlashes()` gives a break opportunity after "/" |
| 320 | Long words in the case introduction (`heading-1`) | `heading-1` minimum lowered to 1.75 rem |
| 320 | Email in legal pages | `overflow-wrap: anywhere` on paragraphs |
| 1024 | "UNKNOWN" (5.1 em) wider than its column | size derived from the column width (`calc(9.6vw − 10px)`) |
| 320–375 | "Cleverness" in display headings | `display-l` minimum lowered to 2.5 rem |

The Playwright page spec checks for zero overflow at 1440 × 900 and 390 × 844 on every route. Evidence
screenshots at both sizes are in `artifacts/frontend-redesign/screenshots/`.

## 4. Touch and input

- WCAG 2.2 target size: footer links are at least 24 px tall (`min-h-6`), and axe reports no
  target-size violations.
- Hover-only behaviour has a focus equivalent: roll text runs on `:focus-visible`, and the
  selected-work swap happens on focus.
- The mobile menu closes when the viewport crosses 810 px and on route change.
