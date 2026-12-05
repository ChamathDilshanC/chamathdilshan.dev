# Content Model

> **Author:** ChamathDilshanC · **Last updated:** 2026-12-03
> Source of truth: `content/contracts/index.ts`. This page explains the model; the code defines it.

## 1. The boundary

```text
UI components ← typed props ← pages ← PortfolioContentRepository ← (fixtures | API)
```

`PortfolioContentRepository` (`content/repositories/portfolio-repository.ts`) is the only way
pages read content:

| Method | Returns |
|---|---|
| `getProfile()` / `getNavigation()` | `Profile` / `Navigation` |
| `getHomeContent()` / `getAboutContent()` | `HomeContent` / `AboutPageContent` |
| `getProjects()` | all projects, featured first, then newest, then source order |
| `getProjectBySlug(slug)` / `getProjectsBySlugs(slugs)` / `getAdjacentProjects(slug)` | lookups (`null` when unknown) |
| `getArticles()` / `getArticleBySlug(slug)` / `getAdjacentArticles(slug)` | articles, newest first |
| `getExperience()` / `getSkills()` | `ExperienceEntry[]` / `Skill[]` |
| `getLegalDocument("privacy-policy" \| "terms-of-use")` | `LegalDocument` |

Phase 01 binds it to `LocalPortfolioRepository` in `content/repositories/index.ts`. That is the one
place Phase 02 changes.

## 2. Entities

| Contract | Key fields | Notes |
|---|---|---|
| `MediaAsset` | `kind` (image/video), `src`, `alt` (`""` = decorative), `poster?` | `src` is a Cloudinary URL or a `/public` path |
| `Profile` | `name`, `wordmark`, `heroLetters` (3 rows), `role`, `monogram`, `location`, `availability`, `email`, `socials`, `portraits` | `portraits` assigns one photo per placement (hero, about, avatar, principles, unknown, quote, contact) |
| `Project` | `slug`, `title`, `category`, `year`, `summary`, `introduction`, `purpose`/`audience`/`challenge`/`approach` (nullable), `architecture[]`, `features[]`, `techStack[]`, `tech[]`, `cover`, `gallery[]`, `links` (live/repository/video), `featured`, `seo` | Case-study blocks render only when their field is present |
| `Article` | `slug`, `title`, `category`, `publishedAt` (ISO), `excerpt`, `cover`, `readingMinutes`, `author`, `sections[]` | Fixtures store `ArticleRecord` (no author); the repository attaches the profile author |
| `ExperienceEntry` / `ExperienceRole` | company, location, roles with ISO months (`null` end = "Present") | |
| `Skill` | name, group | Grouped into columns on About |
| `HomeContent` | one object per home section (hero, statement, gallery, principles, settle, selectedWork, archive, disciplines, unknown, emblem, pillars, quote, spotlight, about) | Editorial copy; `[[word]]` marks lime accent words |
| `AboutPageContent` | intro, principles, process steps, quote | |
| `LegalDocument` | slug, title, intro, `updatedAt`, `sections[]` | **Owner review required** before launch |

## 3. Where fixture content comes from

| File | Origin |
|---|---|
| `projects.json`, `articles.json`, `experience.json`, `skills.json` | Snapshot of the live public API (`/api/projects`, `/api/posts`, `/api/experience`, `/api/skills`). The snapshot is made by `npm run snapshot:content` (GET only, no auth) and mapped by `content/mappers/from-api.ts` |
| `profile.ts`, `media.ts` | The owner's existing name, role, contact details, portraits and Cloudinary assets |
| `home.ts`, `pages.ts` | Editorial copy written for the reference layout, about the owner's real work. It makes no new claims about employers, qualifications or achievements |

The mapper cleans the data:

- `plainText` strips Markdown.
- `completeSentences` trims summaries the API truncated mid-sentence.
- `cleanFeatures` drops README headings, diagram rows and continuation lines.
- `readingMinutes` computes reading time at 220 words per minute.

All four are unit-tested.

### Content issues left for the owner

Fixture data is reproduced as the API serves it. These typos come from the source and were **not**
silently corrected:

- experience "Fiver" (Fiverr?)
- "Grapic Designer"
- "Associate Software Enginner" / "Software Enginner Intern"

Fix them in the admin CMS, then re-run the snapshot.

## 4. Text markup conventions

- `[[accent]]` marks words that turn lime in word reveals and are lime in static text
  (`lib/text.ts → parseAccents`).
- Display titles drop a " – subtitle" suffix (`shortTitle`). The full title stays in metadata and
  accessible names.
- Two-tone titles split into balanced lines (`splitLines`).

## 5. Updating content in Phase 01

1. Edit in the admin CMS as usual. The API stays the source of truth.
2. Run `npm run snapshot:content` (optionally pass an API base URL).
3. Review the diff in `content/fixtures/*.json`, run `npm test`, then commit.

In Phase 02 this manual step disappears (`BACKEND_INTEGRATION_PLAN.md`).
