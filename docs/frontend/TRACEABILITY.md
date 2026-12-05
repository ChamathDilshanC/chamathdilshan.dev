# Reference → Implementation Traceability

> **Author:** ChamathDilshanC · **Last updated:** 2026-12-03
> Each row maps an observation in `REFERENCE_DESIGN_AUDIT.md` to the code that implements it and
> the evidence that it was checked.
>
> **Status:**
>
> - **Done**: matches the observed composition and behaviour.
> - **Adapted**: the same structure with the owner's own content, or a deliberate deviation
>   (reason given).
> - **Omitted**: not reproduced, on purpose.
>
> **Evidence:**
>
> - **VQ**: side-by-side stepped captures at 1440 and 390 (`VISUAL_QA_REPORT.md`).
> - **E2E**: Playwright spec.
> - **U**: Vitest.
> - **AX**: axe.

## Home (audit §5)

| Ref | Observation | Implementation | Status | Evidence |
|---|---|---|---|---|
| 5.1 | Hero: giant diagonal lime letters, slogan, phases, disciplines | `components/home/home-hero.tsx` | Adapted: `CHA / MA / TH` instead of `VER / TI / CAL`; owner portrait | VQ, AX |
| 5.2 | Statement with square image + lime callout | `statement-section.tsx` | Done | VQ |
| 5.3 | Floating gallery with mono captions | `floating-gallery.tsx` (project covers; captions = project + year) | Adapted: project imagery | VQ |
| 5.4 | Split with sticky panel and CAT cards | `principles-split.tsx` | Adapted: white-on-fog heading → `smoke` for contrast | VQ, AX |
| 5.5 | "Some pieces settle." with four modules | `settle-section.tsx` | Done | VQ |
| 5.6 | Selected work: thumbnails swap a large image | `selected-work.tsx` (hover and focus) | Done | VQ |
| 5.7 | Archive header with giant wordmark and progress bar | `archive-header.tsx` | Adapted: wordmark "CHAMATH" | VQ |
| 5.8 | Module index with word-by-word reveal | `discipline-index.tsx` + `RevealWords` | Done | VQ, U (`scrollProgress`) |
| 5.9 | Split "Embracing the unknown", sticky image | `unknown-split.tsx` | Adapted: copy; width-derived size for "UNKNOWN" | VQ |
| 5.10 | Emblem: justified paragraphs, rotating circular text, wordmark | `emblem-section.tsx` + `RotatingRing` | Adapted: original terminal SVG emblem instead of the rabbit illustration; paragraphs left-aligned (justify made wide gaps) | VQ |
| 5.11 | Three disciplines | `pillars-section.tsx` | Done | VQ |
| 5.12 | Quote (word reveal from 15 %) + feature | `quote-feature.tsx` | Done (`floor=0.15`) | VQ |
| 5.13 | Exhibition with frosted overlay card | `spotlight-section.tsx` | Adapted: exhibition → featured project spotlight | VQ |
| 5.14 | About block `#about-me` | `about-block.tsx` | Adapted: dimmed copy uses `mist` for contrast | VQ, AX |
| 5.15 | Lime footer with barcode, giant name, wordmark | `layout/site-footer.tsx` | Done (24 px link targets added) | VQ, AX |

## Inner pages (audit §6)

| Page | Implementation | Status | Evidence |
|---|---|---|---|
| Work index: full-viewport rows, pinned images | `app/(public)/work/page.tsx`, `work/project-row.tsx` | Done | VQ, E2E |
| Project detail: hero, intro, texture band, meta row, char-reveal introduction, story blocks, closing hero, more projects | `work/[slug]/page.tsx`, `project-hero.tsx`, `case-study.tsx`, `more-projects.tsx` | Done; blocks render only when the content has them | VQ, E2E, AX |
| Thoughts index | `thoughts/page.tsx`, `article-feature-row.tsx` | Done | VQ, E2E |
| Article | `thoughts/[slug]/page.tsx`, `article-body.tsx`, `article-cover.tsx`, `article-neighbours.tsx` | Done (+ pause control for the cover video) | VQ, E2E, AX |
| About | `about/page.tsx`, `experience-list.tsx` | Adapted: a dedicated About page built from the home about block, process and experience | VQ, AX |
| Contact | `contact/page.tsx`, `contact-form.tsx` | Adapted: adds last name and topic; sent through the backend | E2E, U |
| Testimonials (not in the reference; restored from the live site) | `home/testimonials-section.tsx`, `testimonial-carousel.tsx` | Added; hidden until the owner adds quotes | U |
| AI assistant (not in the reference; restored from the live site) | `chat/chat-launcher.tsx`, `chat/chat-panel.tsx` | Added; visibility set in the CMS | U, E2E |
| Protected documents (not in the reference; restored from the live site) | `about/protected-documents.tsx` | Added; view-only dialog | U, E2E |
| 404 | `app/not-found.tsx` | Done ("Expected 200 / Got 404" copy) | E2E, AX |
| Legal | `privacy-policy`, `terms-of-use`, `legal-page.tsx` | Done; **copy needs owner review** | E2E, AX |

## Responsive (audit §7)

| Observation | Implementation | Evidence |
|---|---|---|
| Nav → white circle button | `site-header.tsx` (`max-m:`) | E2E (mobile menu) |
| Hero reflows; slogan top-left | `home-hero.tsx`, `.hero-phases` vars | VQ 390 |
| Splits stack; pins removed | `m:` grids and sticky only at `m:` | VQ 390 |
| Work images become backgrounds | `project-row.tsx` (`absolute inset-0` → `m:relative`) | VQ 390 |
| Footer stacks | `site-footer.tsx` | VQ 390 |
| No horizontal overflow, 320–1920 | see `RESPONSIVE_DESIGN.md §3` | scripted check, E2E |

## Motion (audit §8)

| Ref | Implementation | Status | Evidence |
|---|---|---|---|
| 8.1 Hero intro | `.enter` keyframes with masked rows and stagger | Done | VQ (timed captures) |
| 8.2 Nav text roll | `ui/roll-text.tsx` | Done | manual hover and focus |
| 8.3 Word reveal | `RevealWords` | Done | U, VQ |
| 8.4 Char reveal | `RevealChars driven` in `CaseIntroduction` | Done | VQ |
| 8.5 Parallax | `motion/parallax.tsx` | Done | VQ |
| 8.6 Sticky splits | CSS `position: sticky` | Done | VQ |
| 8.7 Frosted overlay | `backdrop-blur-2xl` card | Done | VQ |
| 8.8 Mobile menu | `.mobile-menu` clip-path + `.menu-item` | Done (+ focus trap, `inert`) | E2E |
| 8.9 Circular text | `RotatingRing` | Done | VQ |
| 8.10 404 marquee | `Marquee` | Done | VQ |
| 8.11 Back to top | `back-to-top.tsx` | Done (+ focus move) | manual |
| Reduced motion (not in the reference) | `MOTION_SYSTEM.md §4` | Added | E2E |

## Omitted on purpose (audit §10)

- The reference's photography, copy, names, address and rabbit illustration (proprietary).
- The "Get Template" badge.
- Any Framer bundle, stylesheet or asset. The fixture test fails if a Framer domain appears in
  content.
