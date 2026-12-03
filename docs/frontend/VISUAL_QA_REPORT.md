# Visual QA Report

> **Author:** ChamathDilshanC · **Last updated:** 2026-12-04
> **Reference:** https://vertical.framer.media/ · **Mapping:** `TRACEABILITY.md`

## 1. Method

1. **Reference captures.** Scripted Playwright (Chrome channel, DPR 1) at 1440 × 900 and
   390 × 844, scrolling one viewport per step so scroll-linked states are recorded, plus timed
   captures of the hero intro (0–3.5 s), nav hover, the mobile menu and work-row hover. They are
   kept in a local scratch folder **outside Git**, because they contain the template author's
   photography.
2. **Local captures.** The same script against this build (dev server during iteration, then the
   production build), assembled into contact sheets and compared section by section with the
   reference captures for composition, scale, spacing rhythm, colour and motion states.
3. **Breakpoint sweep.** Automated overflow checks at 320, 375, 390, 430, 768, 1024, 1280, 1440 and
   1920 px on every route, plus 390 px sheets of every page.
4. **Evidence committed.** First-viewport screenshots of this build only (no reference media) in
   `artifacts/frontend-redesign/screenshots/`: 9 pages × 1440 and 390, taken from the production
   build.

This is a high-fidelity recreation of layout and behaviour, **not a pixel-perfect match**:

- the content differs by design (the owner's portraits, projects and copy);
- some colours were changed for WCAG contrast;
- no pixel-diff against the reference was attempted, because the imagery differs.

## 2. Results by page

| Page | Desktop 1440 | Phone 390 | Notes |
|---|---|---|---|
| Home | matches composition of all 15 sections and their order | matches stacked reflow | hero letters `CHA/MA/TH` replace `VER/TI/CAL` |
| Work | full-viewport rows with pinned images | image-as-background rows | — |
| Project detail | hero → intro → meta → char reveal → story → closing hero → more projects | stacked | story blocks depend on project content |
| Thoughts | giant title, black band, feature rows with sticky images | stacked | — |
| Article | portrait column + title column, cover, sections, neighbours | stacked | cover videos get a pause control |
| About | built from the reference's about language (no separate reference page) | stacked | see `TRACEABILITY.md` |
| Contact | full-bleed portrait, statement, underline form | stacked | button reads "Write email" |
| Legal | title, intro, sections | stacked | copy needs owner review |
| 404 | grain, drifting "404", centred headline and chip | stacked | — |

## 3. Defects found and fixed during QA

| # | Defect | Fix |
|---|---|---|
| 1 | Hero gradient overlay ended in a hard vertical edge | wider, softer gradient positioned at 32–54 % |
| 2 | Selected-work caption unreadable over images (blend mode) | solid `bg-ink/75` caption |
| 3 | "UNDERSTANDING." overflowed in the unknown split | `clamp()` size for the swap statement |
| 4 | Justified emblem paragraphs had large word gaps | left-aligned |
| 5 | About name line-height clipped descenders | line-height adjusted |
| 6 | Footer email broke mid-word (`break-all`) | `overflow-wrap: anywhere` with a wider contact column |
| 7 | Hero phase labels crowded on phones | "Phase/" prefix hidden below 810 px; phone-specific positions |
| 8 | Unknown-split statements overlapped on phones | the second statement is hidden on phones (`.swap-second`) |
| 9 | `next/image` warning: `fill` inside a `static` parent (work rows) | frame is `absolute inset-0` on phones, `relative` from 810 px |
| 10 | Horizontal overflow at 320 px and 1024 px (seven causes) | see `RESPONSIVE_DESIGN.md §3` |
| 11 | Project hero printed a one-sentence summary twice | tagline falls back to the project category |
| 12 | "Next" article title invisible (white on paper) | `text-ink` on the neighbours nav |
| 13 | "JavaScript/TypeScript" split as "TypeScrip / t" | break opportunity after "/" instead of `anywhere` |

## 4. Deliberate deviations

| Deviation | Reason |
|---|---|
| Owner's photos, projects and copy instead of the template's | the reference media is proprietary; the portfolio must be truthful |
| Original terminal-style SVG emblem instead of the rabbit illustration | proprietary artwork |
| Grey-on-grey and white-on-fog text darkened (`smoke`, `mist`) | WCAG 2.2 AA (`DESIGN_SYSTEM.md §2`) |
| Contact "Submit" → "Write email" | the form opens the visitor's email app; nothing is sent from the site |
| Reduced-motion mode shows static, fully revealed content | accessibility |

## 5. Open items

- The owner should review the legal copy and the content typos listed in `CONTENT_MODEL.md §3`.
- Re-check visually on Safari/iOS (only Chromium was used) and on a real Vercel preview.
