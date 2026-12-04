<!--
@file CMS_COVERAGE.md
@description Every CMS field of the new site: where it appears, how it is stored,
served and edited, and how it was verified.
@author ChamathDilshanC
@created 2026-12-05
@lastModified 2026-12-05
-->

# CMS coverage matrix

Generated from the backend's schemas (`app/schemas/editorial.py`, `app/schemas/entities.py`)
and checked against the public pages on 2026-12-05.

## How it was verified

An audit script wrote a unique marker into every editable string and media address of an
isolated local database (SQLite, stand-in Cloudinary), published everything, then opened
every public route at 1440 px: `/`, `/about`, `/work`, four case studies, `/thoughts`, six
articles, `/contact`, both legal pages and an unknown URL. It opened the assistant and asked
a suggested question, and filled empty lists with one entry first.

- 686 markers published, 0 rejected by the API, 675 found on a page.
- The 11 not found are explained in the table (fixed values, the protected document viewer,
  and labels proved by unit tests instead).
- Every image and video on every page came from the CMS (no unmarked media).
- With the bundled default content, every page is pixel-identical to the previous build at
  1440 and 390 px, except the new blocks below, which appear only when their data exists.

**Preview, drafts and publishing.** Every section and the four collections use the same
draft workflow (save a draft, preview it, publish, restore an earlier version). The
exceptions applied at once are listed in the Draft column.

## Fixes made by this audit

| Problem | Fix |
|---|---|
| Pictures and videos in an article's first section were never drawn (6 images on 4 live articles) | Drawn under the opening paragraphs |
| The project thumbnail was ignored | Cards use it; the case study keeps the hero media |
| Project results were never drawn | “Results” block, only when a project has them |
| Only the first gallery item was drawn | “Gallery” grid for the remaining items |
| Role summary, highlights and skills were dropped | Shown under each role when present |
| Site name, default title, description and sharing image were fixed in code | Read from the SEO section, also in structured data |
| About 110 labels, headings and buttons were fixed in the layouts | New “Interface text” section (`v2.interface`), defaults equal to the old wording |
| The work page offered a kicker and statement it never drew | Removed from its form |

## Fields the new design does not draw

These stay editable because the current production site uses them; the new layouts do not.

| Field | Reason |
|---|---|
| Project template, template settings, repositories | One case-study layout and one source link |
| Studio fields beyond brief, case study, architecture, features and tech stack | Not part of the case-study layout (e.g. AI usage notes, evidence) |
| Experience logo | The experience list is typographic |
| Skill icon, skill “featured” | The new design lists skill names; there is no home skill strip |
| `v2.profile.summary` | Not a page element: context for the AI assistant |

## Text that stays in code

Accessibility text that only screen readers hear (“Skip to content”, “Open menu”,
“(opens in a new tab)”, region names), dates and numbers formatted from data, the site
address used for canonical links (`lib/seo.ts`), and the admin's own interface. No personal
name, address or link remains in public page code.

## Matrix

Columns: page, section, element, content type, CMS field, API endpoint, database mapping,
media requirements, then preview, draft and publishing support, and verification. Section
endpoints: public `GET /api/content`, admin `/api/admin/sections/{key}` (plus `/draft`,
`/publish`, `/revisions`). Media requirement keys are explained in the backend's
`docs/MEDIA_REQUIREMENTS.md`.



### Profile & branding (`v2.profile`)

Page: All pages. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| All pages | Name | text | `name` | `sections.data` → `name` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Wordmark | text | `wordmark` | `sections.data` → `wordmark` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Hero letters | text | `heroLetters[]` | `sections.data` → `heroLetters[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Role | text | `role` | `sections.data` → `role` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Monogram | text | `monogram` | `sections.data` → `monogram` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Location | text | `location` | `sections.data` → `location` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Availability | text | `availability` | `sections.data` → `availability` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Email | text | `email` | `sections.data` → `email` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Summary | text | `summary` | `sections.data` → `summary` | — | Yes | Yes | Yes | Not drawn on a page: context for the AI assistant (its answers can quote it) |
| All pages | Socials › Network | choice | `socials[].network` | `sections.data` → `socials[].network` | — | Yes | Yes | Yes | Setting (not visible text) |
| All pages | Socials › Label | text | `socials[].label` | `sections.data` → `socials[].label` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Socials › Href | text | `socials[].href` | `sections.data` → `socials[].href` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Portraits › Hero | image | `portraits.hero` | `sections.data` → `portraits.hero` | `profile.hero`: 2000×2500, 4:5; min 1200×1500; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Portraits › About | image | `portraits.about` | `sections.data` → `portraits.about` | `profile.about`: 1600×1750, 42:46; min 840×920; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Portraits › Quote | image | `portraits.quote` | `sections.data` → `portraits.quote` | `profile.quote`: 1600×1600, 1:1; min 900×900; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Portraits › Contact | image | `portraits.contact` | `sections.data` → `portraits.contact` | `profile.contact`: 2560×1440, 16:9; min 1600×1000; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Portraits › Avatar | image | `portraits.avatar` | `sections.data` → `portraits.avatar` | `profile.avatar`: 800×1000, 4:5; min 400×500; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Brand › Logo | image | `brand.logo` | `sections.data` → `brand.logo` | `brand.logo`: 880×240; min 180×48; svg/png/webp; ≤ 1 MB | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Brand › Signature | image | `brand.signature` | `sections.data` → `brand.signature` | `brand.signature`: 436×112; min 200×50; svg/png/webp; ≤ 1 MB | Yes | Yes | Yes | Verified on page (marker) |

### Navigation (`v2.navigation`)

Page: All pages. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| All pages | Primary › Label | text | `primary[].label` | `sections.data` → `primary[].label` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Primary › Href | text | `primary[].href` | `sections.data` → `primary[].href` | — | Yes | Yes | Yes | Verified on page (links followed by the audit) |
| All pages | Primary › Key | choice | `primary[].key` | `sections.data` → `primary[].key` | — | Yes | Yes | Yes | Setting (not visible text) |
| All pages | Secondary › Label | text | `secondary[].label` | `sections.data` → `secondary[].label` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Secondary › Href | text | `secondary[].href` | `sections.data` → `secondary[].href` | — | Yes | Yes | Yes | Verified on page (links followed by the audit) |

### SEO defaults (`v2.seo`)

Page: All pages. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| All pages | Site name | text | `siteName` | `sections.data` → `siteName` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Default title | text | `defaultTitle` | `sections.data` → `defaultTitle` | — | Yes | Yes | Yes | Fallback title, used only by a route that sets none |
| All pages | Default description | text | `defaultDescription` | `sections.data` → `defaultDescription` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Social image | image | `socialImage` | `sections.data` → `socialImage` | `seo.social`: 1200×630, 40:21; min 1200×630; png/jpg; ≤ 5 MB | Yes | Yes | Yes | Social cards (`og:image`); empty in the seeded data |
| All pages | Home › Title | text | `home.title` | `sections.data` → `home.title` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Home › Description | text | `home.description` | `sections.data` → `home.description` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | About › Title | text | `about.title` | `sections.data` → `about.title` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | About › Description | text | `about.description` | `sections.data` → `about.description` | — | Yes | Yes | Yes | Verified on page (marker) |

### AI assistant (`v2.chat`)

Page: All pages. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| All pages | Enabled | switch | `enabled` | `sections.data` → `enabled` | — | Yes | Yes | Yes | Setting (not visible text) |
| All pages | Show panel on the About page | switch | `showOnAbout` | `sections.data` → `showOnAbout` | — | Yes | Yes | Yes | Setting (not visible text) |
| All pages | Show floating button on every page | switch | `showLauncher` | `sections.data` → `showLauncher` | — | Yes | Yes | Yes | Setting (not visible text) |
| All pages | Heading | text | `heading` | `sections.data` → `heading` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Greeting | text | `greeting` | `sections.data` → `greeting` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Placeholder | text | `placeholder` | `sections.data` → `placeholder` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Suggestions › Question | text | `suggestions[].question` | `sections.data` → `suggestions[].question` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Suggestions › Answer | text | `suggestions[].answer` | `sections.data` → `suggestions[].answer` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Disclaimer | text | `disclaimer` | `sections.data` → `disclaimer` | — | Yes | Yes | Yes | Verified on page (marker) |

### Interface text (`v2.interface`)

Page: All pages. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| All pages | Footer › Rights | text | `footer.rights` | `sections.data` → `footer.rights` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Footer › Back to top | text | `footer.backToTop` | `sections.data` → `footer.backToTop` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages | Footer › Not found link | text | `footer.notFoundLink` | `sections.data` → `footer.notFoundLink` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages, /about | Assistant › Launcher | text | `assistant.launcher` | `sections.data` → `assistant.launcher` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages, /about | Assistant › Close | text | `assistant.close` | `sections.data` → `assistant.close` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages, /about | Assistant › Question label | text | `assistant.questionLabel` | `sections.data` → `assistant.questionLabel` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages, /about | Assistant › Send | text | `assistant.send` | `sections.data` → `assistant.send` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages, /about | Assistant › Stop | text | `assistant.stop` | `sections.data` → `assistant.stop` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages, /about | Assistant › Retry | text | `assistant.retry` | `sections.data` → `assistant.retry` | — | Yes | Yes | Yes | Verified on page (marker) |
| All pages, /about | Assistant › Thinking | text | `assistant.thinking` | `sections.data` → `assistant.thinking` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Home › Socials | text | `home.socials` | `sections.data` → `home.socials` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Home › Services | text | `home.services` | `sections.data` → `home.services` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Home › Work link | text | `home.workLink` | `sections.data` → `home.workLink` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Home › Shipped in | text | `home.shippedIn` | `sections.data` → `home.shippedIn` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Home › Case study link | text | `home.caseStudyLink` | `sections.data` → `home.caseStudyLink` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Home › Technologies | text | `home.technologies` | `sections.data` → `home.technologies` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Home › Phase prefix | text | `home.phasePrefix` | `sections.data` → `home.phasePrefix` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Home › Module prefix | text | `home.modulePrefix` | `sections.data` → `home.modulePrefix` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Home › Demo caption | text | `home.demoCaption` | `sections.data` → `home.demoCaption` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Title | text | `about.title` | `sections.data` → `about.title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Principles | text | `about.principles` | `sections.data` → `about.principles` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Principles accent | text | `about.principlesAccent` | `sections.data` → `about.principlesAccent` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Process | text | `about.process` | `sections.data` → `about.process` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Step | text | `about.step` | `sections.data` → `about.step` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Experience | text | `about.experience` | `sections.data` → `about.experience` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Range joiner | text | `about.rangeJoiner` | `sections.data` → `about.rangeJoiner` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Present | text | `about.present` | `sections.data` → `about.present` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › View document | text | `about.viewDocument` | `sections.data` → `about.viewDocument` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Education | text | `about.education` | `sections.data` → `about.education` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Recognition | text | `about.recognition` | `sections.data` → `about.recognition` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Videos | text | `about.videos` | `sections.data` → `about.videos` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Skills | text | `about.skills` | `sections.data` → `about.skills` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Toolbox | text | `about.toolbox` | `sections.data` → `about.toolbox` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | About › Contact link | text | `about.contactLink` | `sections.data` → `about.contactLink` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Overview | text | `project.overview` | `sections.data` → `project.overview` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Explore first | text | `project.exploreFirst` | `sections.data` → `project.exploreFirst` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Explore second | text | `project.exploreSecond` | `sections.data` → `project.exploreSecond` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Live link | text | `project.liveLink` | `sections.data` → `project.liveLink` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Demo link | text | `project.demoLink` | `sections.data` → `project.demoLink` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Source link | text | `project.sourceLink` | `sections.data` → `project.sourceLink` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Index | text | `project.index` | `sections.data` → `project.index` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Released | text | `project.released` | `sections.data` → `project.released` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Type of work | text | `project.typeOfWork` | `sections.data` → `project.typeOfWork` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Built with | text | `project.builtWith` | `sections.data` → `project.builtWith` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Source | text | `project.source` | `sections.data` → `project.source` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Open source | text | `project.openSource` | `sections.data` → `project.openSource` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Private source | text | `project.privateSource` | `sections.data` → `project.privateSource` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Introduction | text | `project.introduction` | `sections.data` → `project.introduction` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Audience | text | `project.audience` | `sections.data` → `project.audience` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Challenge | text | `project.challenge` | `sections.data` → `project.challenge` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Solution | text | `project.solution` | `sections.data` → `project.solution` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Results | text | `project.results` | `sections.data` → `project.results` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Architecture | text | `project.architecture` | `sections.data` → `project.architecture` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Architecture heading | text | `project.architectureHeading` | `sections.data` → `project.architectureHeading` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Part | text | `project.part` | `sections.data` → `project.part` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Achievements | text | `project.achievements` | `sections.data` → `project.achievements` | — | Yes | Yes | Yes | Verified by unit test (the marker was too short for the feature filter) |
| /work, /work/[slug] | Project › Features | text | `project.features` | `sections.data` → `project.features` | — | Yes | Yes | Yes | Verified by unit test (the marker was too short for the feature filter) |
| /work, /work/[slug] | Project › Stack | text | `project.stack` | `sections.data` → `project.stack` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Technologies | text | `project.technologies` | `sections.data` → `project.technologies` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › Gallery | text | `project.gallery` | `sections.data` → `project.gallery` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work, /work/[slug] | Project › More | text | `project.more` | `sections.data` → `project.more` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Article › By | text | `article.by` | `sections.data` → `article.by` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Article › Min read | text | `article.minRead` | `sections.data` → `article.minRead` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Article › Written by | text | `article.writtenBy` | `sections.data` → `article.writtenBy` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Article › Reading time | text | `article.readingTime` | `sections.data` → `article.readingTime` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Article › Minute | text | `article.minute` | `sections.data` → `article.minute` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Article › Minutes | text | `article.minutes` | `sections.data` → `article.minutes` | — | Yes | Yes | Yes | Verified by unit test (needs an article over one minute) |
| /thoughts, /thoughts/[slug] | Article › Tags | text | `article.tags` | `sections.data` → `article.tags` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Article › Previous | text | `article.previous` | `sections.data` → `article.previous` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Article › Next | text | `article.next` | `sections.data` → `article.next` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Article › Neighbour by | text | `article.neighbourBy` | `sections.data` → `article.neighbourBy` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Article › More | text | `article.more` | `sections.data` → `article.more` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Contact › First name | text | `contact.firstName` | `sections.data` → `contact.firstName` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Contact › Last name | text | `contact.lastName` | `sections.data` → `contact.lastName` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Contact › Email | text | `contact.email` | `sections.data` → `contact.email` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Contact › Message | text | `contact.message` | `sections.data` → `contact.message` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Contact › Topic | text | `contact.topic` | `sections.data` → `contact.topic` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Contact › Topic placeholder | text | `contact.topicPlaceholder` | `sections.data` → `contact.topicPlaceholder` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Contact › Submit | text | `contact.submit` | `sections.data` → `contact.submit` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Contact › Sending | text | `contact.sending` | `sections.data` → `contact.sending` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Contact › Success | text | `contact.success` | `sections.data` → `contact.success` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Contact › Privacy note | text | `contact.privacyNote` | `sections.data` → `contact.privacyNote` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Contact › Privacy link | text | `contact.privacyLink` | `sections.data` → `contact.privacyLink` | — | Yes | Yes | Yes | Verified on page (marker) |
| /privacy-policy, /terms-of-use | Legal › Updated | text | `legal.updated` | `sections.data` → `legal.updated` | — | Yes | Yes | Yes | Verified on page (marker) |
| 404 | Not found › Page title | text | `notFound.pageTitle` | `sections.data` → `notFound.pageTitle` | — | Yes | Yes | Yes | Verified on page (marker) |
| 404 | Not found › Heading | text | `notFound.heading` | `sections.data` → `notFound.heading` | — | Yes | Yes | Yes | Verified on page (marker) |
| 404 | Not found › Heading second | text | `notFound.headingSecond` | `sections.data` → `notFound.headingSecond` | — | Yes | Yes | Yes | Verified on page (marker) |
| 404 | Not found › Code | text | `notFound.code` | `sections.data` → `notFound.code` | — | Yes | Yes | Yes | Verified on page (marker) |
| 404 | Not found › Message | text | `notFound.message` | `sections.data` → `notFound.message` | — | Yes | Yes | Yes | Verified on page (marker) |
| 404 | Not found › Link | text | `notFound.link` | `sections.data` → `notFound.link` | — | Yes | Yes | Yes | Verified on page (marker) |

### Home layout (`v2.home.layout`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Blocks › Block | choice | `blocks[].block` | `sections.data` → `blocks[].block` | — | Yes | Yes | Yes | Setting (not visible text) |
| / | Blocks › Visible | switch | `blocks[].visible` | `sections.data` → `blocks[].visible` | — | Yes | Yes | Yes | Setting (not visible text) |

### Hero (`v2.home.hero`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Slogan | text | `slogan[]` | `sections.data` → `slogan[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Phases › Number | text | `phases[].number` | `sections.data` → `phases[].number` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Phases › Label | text | `phases[].label` | `sections.data` → `phases[].label` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Index label | text | `indexLabel` | `sections.data` → `indexLabel` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Year | text | `year` | `sections.data` → `year` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Disciplines | text | `disciplines[]` | `sections.data` → `disciplines[]` | — | Yes | Yes | Yes | Verified on page (marker) |

### Opening statement (`v2.home.statement`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Image | image | `image` | `sections.data` → `image` | `home.statement`: 1600×1600, 1:1; min 900×900; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| / | Lead | text | `lead` | `sections.data` → `lead` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Continuation | text | `continuation` | `sections.data` → `continuation` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Callout | text | `callout` | `sections.data` → `callout` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Body | text | `body` | `sections.data` → `body` | — | Yes | Yes | Yes | Verified on page (marker) |

### Floating gallery (`v2.home.gallery`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Project slugs | text | `projectSlugs[]` | `sections.data` → `projectSlugs[]` | — | Yes | Yes | Yes | Setting (not visible text) |

### Principles (`v2.home.principles`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Image | image | `image` | `sections.data` → `image` | `home.principles`: 1600×2000, 4:5; min 1000×1250; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| / | Eyebrow | text | `eyebrow[]` | `sections.data` → `eyebrow[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Tag | text | `tag` | `sections.data` → `tag` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Title | text | `title[]` | `sections.data` → `title[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Panel title | text | `panelTitle[]` | `sections.data` → `panelTitle[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Cards › Label | text | `cards[].label` | `sections.data` → `cards[].label` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Cards › Text | text | `cards[].text` | `sections.data` → `cards[].text` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Panel image | image | `panelImage` | `sections.data` → `panelImage` | `home.principles-panel`: 1600×2000, 4:5; min 900×1100; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| / | Panel statement | text | `panelStatement` | `sections.data` → `panelStatement` | — | Yes | Yes | Yes | Verified on page (marker) |

### Engineering phase (`v2.home.settle`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Image | image | `image` | `sections.data` → `image` | `home.settle`: 2560×1440, 16:9; min 1600×900; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| / | Tag | text | `tag` | `sections.data` → `tag` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Title | text | `title[]` | `sections.data` → `title[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Subline | text | `subline[]` | `sections.data` → `subline[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Source | text | `source` | `sections.data` → `source` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Modules › Label | text | `modules[].label` | `sections.data` → `modules[].label` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Modules › Text | text | `modules[].text` | `sections.data` → `modules[].text` | — | Yes | Yes | Yes | Verified on page (marker) |

### Selected work (`v2.home.selected-work`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Title | text | `title[]` | `sections.data` → `title[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Label | text | `label[]` | `sections.data` → `label[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Statement | text | `statement[]` | `sections.data` → `statement[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Body | text | `body` | `sections.data` → `body` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Project slugs | text | `projectSlugs[]` | `sections.data` → `projectSlugs[]` | — | Yes | Yes | Yes | Setting (not visible text) |

### Archive (`v2.home.archive`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Word | text | `word` | `sections.data` → `word` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Statement | text | `statement[]` | `sections.data` → `statement[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Storage label | text | `storageLabel` | `sections.data` → `storageLabel` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Storage aside | text | `storageAside` | `sections.data` → `storageAside` | — | Yes | Yes | Yes | Verified on page (marker) |

### Disciplines (`v2.home.disciplines`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Items › Index | text | `items[].index` | `sections.data` → `items[].index` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Items › Title | text | `items[].title` | `sections.data` → `items[].title` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Items › Description | text | `items[].description` | `sections.data` → `items[].description` | — | Yes | Yes | Yes | Verified on page (marker) |

### Debugging the unknown (`v2.home.unknown`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Image | image | `image` | `sections.data` → `image` | `home.unknown`: 1600×2000, 4:5; min 1000×1250; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| / | Keywords | text | `keywords[]` | `sections.data` → `keywords[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Image statement | text | `imageStatement[]` | `sections.data` → `imageStatement[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Title top | text | `titleTop` | `sections.data` → `titleTop` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Title bottom | text | `titleBottom` | `sections.data` → `titleBottom` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Intro | text | `intro` | `sections.data` → `intro` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Mono | text | `mono` | `sections.data` → `mono` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Second image | image | `secondImage` | `sections.data` → `secondImage` | `home.unknown-detail`: 1000×1200, 5:6; min 600×720; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| / | Closing statement | text | `closingStatement[]` | `sections.data` → `closingStatement[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Closing mono | text | `closingMono[]` | `sections.data` → `closingMono[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Closing image statement | text | `closingImageStatement[]` | `sections.data` → `closingImageStatement[]` | — | Yes | Yes | Yes | Verified on page (marker) |

### Emblem (`v2.home.emblem`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Ring | text | `ring` | `sections.data` → `ring` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Left › Body | text | `left.body` | `sections.data` → `left.body` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Left › Emphasis | text | `left.emphasis` | `sections.data` → `left.emphasis` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Right › Body | text | `right.body` | `sections.data` → `right.body` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Right › Emphasis | text | `right.emphasis` | `sections.data` → `right.emphasis` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Word | text | `word` | `sections.data` → `word` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Caption | text | `caption` | `sections.data` → `caption` | — | Yes | Yes | Yes | Verified on page (marker) |

### Pillars (`v2.home.pillars`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Items › Title | text | `items[].title` | `sections.data` → `items[].title` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Items › Body | text | `items[].body` | `sections.data` → `items[].body` | — | Yes | Yes | Yes | Verified on page (marker) |

### Quote (`v2.home.quote`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Text | text | `text` | `sections.data` → `text` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Attribution | text | `attribution` | `sections.data` → `attribution` | — | Yes | Yes | Yes | Verified on page (marker) |

### Spotlight (`v2.home.spotlight`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Project slug | text | `projectSlug` | `sections.data` → `projectSlug` | — | Yes | Yes | Yes | Setting (not visible text) |
| / | Label | text | `label[]` | `sections.data` → `label[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Heading | text | `heading[]` | `sections.data` → `heading[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Code | text | `code` | `sections.data` → `code` | — | Yes | Yes | Yes | Verified on page (marker) |

### Testimonials (`v2.home.testimonials`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Heading | text | `heading[]` | `sections.data` → `heading[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Aside | text | `aside` | `sections.data` → `aside` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Items › Quote | text | `items[].quote` | `sections.data` → `items[].quote` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Items › Name | text | `items[].name` | `sections.data` → `items[].name` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Items › Role | text | `items[].role` | `sections.data` → `items[].role` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Items › Company | text | `items[].company` | `sections.data` → `items[].company` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Related project | text | `items[].projectSlug` | `sections.data` → `items[].projectSlug` | — | Yes | Yes | Yes | Setting (not visible text) |
| / | Items › Visible | switch | `items[].visible` | `sections.data` → `items[].visible` | — | Yes | Yes | Yes | Setting (not visible text) |

### About block (`v2.home.about`)

Page: /. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| / | Greeting | text | `greeting` | `sections.data` → `greeting` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Tagline | text | `tagline` | `sections.data` → `tagline` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Statement | text | `statement` | `sections.data` → `statement` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Maxim › Text | text | `maxim.text` | `sections.data` → `maxim.text` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Maxim › Attribution | text | `maxim.attribution` | `sections.data` → `maxim.attribution` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Practice › Lead | text | `practice.lead` | `sections.data` → `practice.lead` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Practice › Dim | text | `practice.dim` | `sections.data` → `practice.dim` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Practice › Note | text | `practice.note` | `sections.data` → `practice.note` | — | Yes | Yes | Yes | Verified on page (marker) |
| / | Services | text | `services[]` | `sections.data` → `services[]` | — | Yes | Yes | Yes | Verified on page (marker) |

### About page (`v2.about`)

Page: /about. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| /about | Intro | text | `intro` | `sections.data` → `intro` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Principles › Label | text | `principles[].label` | `sections.data` → `principles[].label` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Principles › Text | text | `principles[].text` | `sections.data` → `principles[].text` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Process › Number | text | `process[].number` | `sections.data` → `process[].number` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Process › Title | text | `process[].title` | `sections.data` → `process[].title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Process › Body | text | `process[].body` | `sections.data` → `process[].body` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Process › Included | text | `process[].included[]` | `sections.data` → `process[].included[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Toolbox › Name | text | `toolbox[].name` | `sections.data` → `toolbox[].name` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Toolbox › Role | text | `toolbox[].role` | `sections.data` → `toolbox[].role` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Education › Title | text | `education[].title` | `sections.data` → `education[].title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Education › Organisation | text | `education[].organisation` | `sections.data` → `education[].organisation` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Education › Period | text | `education[].period` | `sections.data` → `education[].period` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Education › Detail | text | `education[].detail` | `sections.data` → `education[].detail` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Education › Link | text | `education[].link` | `sections.data` → `education[].link` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Recognition › Title | text | `recognition[].title` | `sections.data` → `recognition[].title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Recognition › Organisation | text | `recognition[].organisation` | `sections.data` → `recognition[].organisation` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Recognition › Period | text | `recognition[].period` | `sections.data` → `recognition[].period` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Recognition › Detail | text | `recognition[].detail` | `sections.data` → `recognition[].detail` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Recognition › Link | text | `recognition[].link` | `sections.data` → `recognition[].link` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Videos › Kind | choice | `videos[].kind` | `sections.data` → `videos[].kind` | — | Yes | Yes | Yes | Setting (not visible text) |
| /about | Videos › Url | text | `videos[].url` | `sections.data` → `videos[].url` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Videos › Alt | text | `videos[].alt` | `sections.data` → `videos[].alt` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Videos › Poster | text | `videos[].poster` | `sections.data` → `videos[].poster` | — | Yes | Yes | Yes | Verified on page (marker) |

### Work page (`v2.page.work`)

Page: /work. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| /work | Meta › Title | text | `meta.title` | `sections.data` → `meta.title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work | Meta › Description | text | `meta.description` | `sections.data` → `meta.description` | — | Yes | Yes | Yes | Verified on page (marker) |
| /work | Heading | text | `heading` | `sections.data` → `heading` | — | Yes | Yes | Yes | Verified on page (marker) |

### Thoughts page (`v2.page.thoughts`)

Page: /thoughts. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| /thoughts | Meta › Title | text | `meta.title` | `sections.data` → `meta.title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts | Meta › Description | text | `meta.description` | `sections.data` → `meta.description` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts | Heading | text | `heading` | `sections.data` → `heading` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts | Kicker | text | `kicker` | `sections.data` → `kicker` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts | Statement | text | `statement[]` | `sections.data` → `statement[]` | — | Yes | Yes | Yes | Verified on page (marker) |

### Contact page (`v2.page.contact`)

Page: /contact. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| /contact | Meta › Title | text | `meta.title` | `sections.data` → `meta.title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Meta › Description | text | `meta.description` | `sections.data` → `meta.description` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Heading | text | `heading` | `sections.data` → `heading` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Statement | text | `statement` | `sections.data` → `statement` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Socials label | text | `socialsLabel` | `sections.data` → `socialsLabel` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Intro | text | `intro` | `sections.data` → `intro` | — | Yes | Yes | Yes | Verified on page (marker) |
| /contact | Categories | text | `categories[]` | `sections.data` → `categories[]` | — | Yes | Yes | Yes | Verified on page (marker) |

### Privacy policy (`v2.legal.privacy`)

Page: /privacy-policy. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| /privacy-policy | Title | text | `title` | `sections.data` → `title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /privacy-policy | Intro | text | `intro` | `sections.data` → `intro` | — | Yes | Yes | Yes | Verified on page (marker) |
| /privacy-policy | Updated at | text | `updatedAt` | `sections.data` → `updatedAt` | — | Yes | Yes | Yes | Verified on page (shown as a formatted date) |
| /privacy-policy | Sections › Title | text | `sections[].title` | `sections.data` → `sections[].title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /privacy-policy | Sections › Paragraphs | text | `sections[].paragraphs[]` | `sections.data` → `sections[].paragraphs[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| /privacy-policy | Sections › Bullets | text | `sections[].bullets[]` | `sections.data` → `sections[].bullets[]` | — | Yes | Yes | Yes | Verified on page (marker) |

### Terms of use (`v2.legal.terms`)

Page: /terms-of-use. Endpoint: `GET /api/content`; `/api/admin/sections/{key}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| /terms-of-use | Title | text | `title` | `sections.data` → `title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /terms-of-use | Intro | text | `intro` | `sections.data` → `intro` | — | Yes | Yes | Yes | Verified on page (marker) |
| /terms-of-use | Updated at | text | `updatedAt` | `sections.data` → `updatedAt` | — | Yes | Yes | Yes | Verified on page (shown as a formatted date) |
| /terms-of-use | Sections › Title | text | `sections[].title` | `sections.data` → `sections[].title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /terms-of-use | Sections › Paragraphs | text | `sections[].paragraphs[]` | `sections.data` → `sections[].paragraphs[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| /terms-of-use | Sections › Bullets | text | `sections[].bullets[]` | `sections.data` → `sections[].bullets[]` | — | Yes | Yes | Yes | Verified on page (marker) |

### Projects

Page: /, /work, /work/[slug]. Endpoint: `GET /api/projects`; `/api/admin/content/project/{id}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| /, /work, /work/[slug] | Title | text | `title` | `projects.title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Slug | text | `slug` | `projects.slug` | — | Yes | Yes | Yes | Setting (not visible text) |
| /, /work, /work/[slug] | Category | text | `category` | `projects.category` | — | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Year | text | `year` | `projects.year` | — | Yes | Yes | Yes | Verified on page (value left unchanged by the audit) |
| /, /work, /work/[slug] | Summary | text | `summary` | `projects.summary` | — | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Thumbnail | image | `thumbnail` | `projects.thumbnail` | `project.cover`: 2560×1440, 16:9; min 1600×900; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Hero media | image or video | `hero` | `projects.hero` | `project.cover`: 2560×1440, 16:9; min 1600×900; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Intro | text | `intro` | `projects.intro` | — | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Discover | text | `discover` | `projects.discover` | — | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Explore | text | `explore` | `projects.explore` | — | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Results › Label | text | `results[].label` | `projects.results` → `[].label` | — | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Results › Value | text | `results[].value` | `projects.results` → `[].value` | — | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Gallery | image or video | `gallery[]` | `projects.gallery` → `[]` | `project.gallery`: 2400×1600, 3:2; min 1200×800; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Tech | text | `tech[]` | `projects.tech` → `[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Live site URL | text | `liveUrl` | `projects.live_url` | — | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Source code URL | text | `repoUrl` | `projects.repo_url` | — | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | YouTube video URL | text | `youtubeUrl` | `projects.youtube_url` | — | Yes | Yes | Yes | Verified on page (marker) |
| /, /work, /work/[slug] | Template | choice | `template` | `projects.template` | — | Yes | Yes | Yes | Classic site only: the new design has one case-study layout |
| /, /work, /work/[slug] | Template config | structured | `templateConfig` | `projects.template_config` | — | Yes | Yes | Yes | Classic site only (a `youtubeUrl` inside it is still honoured) |
| /, /work, /work/[slug] | Studio content | structured | `studioContent` | `projects.studio_content` | — | Yes | Yes | Yes | Studio case-study data; see “Fields the new design does not draw” |
| /, /work, /work/[slug] | Seo | structured | `seo` | `projects.seo` | — | Yes | Yes | Yes | Metadata only (`seo.description`) |
| /, /work, /work/[slug] | Repositories | structured | `repositories[]` | `projects.repositories` → `[]` | — | Yes | Yes | Yes | Classic site only: the new design links one source address |
| /, /work, /work/[slug] | Featured | switch | `featured` | `projects.featured` | — | Yes | Yes (the list switch applies at once) | Yes | Setting (not visible text) |
| /, /work, /work/[slug] | Published | switch | `published` | `projects.published` | — | Yes | Yes | Yes | Setting (not visible text) |
| /, /work, /work/[slug] | Archived | switch | `archived` | `projects.archived` | — | Yes | Yes (the list switch applies at once) | Yes | Setting (not visible text) |

### Thoughts & articles

Page: /thoughts, /thoughts/[slug]. Endpoint: `GET /api/posts`; `/api/admin/content/post/{id}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| /thoughts, /thoughts/[slug] | Title | text | `title` | `posts.title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Slug | text | `slug` | `posts.slug` | — | Yes | Yes | Yes | Setting (not visible text) |
| /thoughts, /thoughts/[slug] | Category | text | `category` | `posts.category` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Date | date | `date` | `posts.date` | — | Yes | Yes | Yes | Setting (not visible text) |
| /thoughts, /thoughts/[slug] | Excerpt | text | `excerpt` | `posts.excerpt` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Tags | text | `tags[]` | `posts.tags` → `[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Cover | image or video | `cover` | `posts.cover` | `article.cover`: 1920×1080, 16:9; min 1280×720; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Article body | structured | `body` | `posts.body` | — | Yes | Yes | Yes | Verified by the rich text browser suite (9/9) |
| /thoughts, /thoughts/[slug] | Sections › Title | text | `sections[].title` | `posts.sections` → `[].title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Sections › Paragraphs | text | `sections[].paragraphs[]` | `posts.sections` → `[].paragraphs[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Sections › Images | image | `sections[].images[]` | `posts.sections` → `[].images[]` | `article.inline`: 1600×1600, 1:1; min 800×800; jpg/png/webp/avif; ≤ 10 MB | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Sections › Videos | image or video | `sections[].videos[]` | `posts.sections` → `[].videos[]` | `video.landscape`: 1920×1080, 16:9; min 1280×720; mp4/webm; ≤ 100 MB | Yes | Yes | Yes | Verified on page (marker) |
| /thoughts, /thoughts/[slug] | Published | switch | `published` | `posts.published` | — | Yes | Yes | Yes | Setting (not visible text) |

### Experience

Page: /about. Endpoint: `GET /api/experience`; `/api/admin/content/experience/{id}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| /about | Company | text | `company` | `experiences.company` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Company website | text | `companyUrl` | `experiences.company_url` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Logo | text | `logo` | `experiences.logo` | — | Yes | Yes | Yes | Classic site only: the new experience list is typographic |
| /about | Location | text | `location` | `experiences.location` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Roles › Title | text | `roles[].title` | `experiences.roles` → `[].title` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Roles › Employment type | choice | `roles[].employmentType` | `experiences.roles` → `[].employmentType` | — | Yes | Yes | Yes | Setting (not visible text) |
| /about | Start month | month | `roles[].start` | `experiences.roles` → `[].start` | — | Yes | Yes | Yes | Setting (not visible text) |
| /about | End month | month | `roles[].end` | `experiences.roles` → `[].end` | — | Yes | Yes | Yes | Setting (not visible text) |
| /about | Roles › Summary | text | `roles[].summary` | `experiences.roles` → `[].summary` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Roles › Highlights | text | `roles[].highlights[]` | `experiences.roles` → `[].highlights[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Roles › Skills | text | `roles[].skills[]` | `experiences.roles` → `[].skills[]` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Documents › Id | text | `documents[].id` | `experiences.documents` → `[].id` | — | Yes | Yes | Yes | Protected viewer; verified by browser test |
| /about | Documents › Label | text | `documents[].label` | `experiences.documents` → `[].label` | — | Yes | Yes | Yes | Protected viewer; verified by browser test |
| /about | Documents › Public id | text | `documents[].publicId` | `experiences.documents` → `[].publicId` | — | Yes | Yes | Yes | Protected viewer; verified by browser test |
| /about | Documents › Version | number | `documents[].version` | `experiences.documents` → `[].version` | — | Yes | Yes | Yes | Protected viewer; verified by browser test |
| /about | Documents › Resource type | choice | `documents[].resourceType` | `experiences.documents` → `[].resourceType` | — | Yes | Yes | Yes | Protected viewer; verified by browser test |
| /about | Documents › Format | text | `documents[].format` | `experiences.documents` → `[].format` | — | Yes | Yes | Yes | Protected viewer; verified by browser test |
| /about | Documents › Pages | number | `documents[].pages` | `experiences.documents` → `[].pages` | — | Yes | Yes | Yes | Protected viewer; verified by browser test |
| /about | Documents › Bytes | number | `documents[].bytes` | `experiences.documents` → `[].bytes` | — | Yes | Yes | Yes | Protected viewer; verified by browser test |
| /about | Documents › Original filename | text | `documents[].originalFilename` | `experiences.documents` → `[].originalFilename` | — | Yes | Yes | Yes | Protected viewer; verified by browser test |
| /about | Published | switch | `published` | `experiences.published` | — | Yes | Yes | Yes | Setting (not visible text) |

### Skills

Page: /about. Endpoint: `GET /api/skills`; `/api/admin/content/skill/{id}`.

| Page | Element | Type | CMS field | Database | Media | Preview | Draft | Publish | Verified |
|---|---|---|---|---|---|---|---|---|---|
| /about | Name | text | `name` | `skills.name` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Category | text | `category` | `skills.category` | — | Yes | Yes | Yes | Verified on page (marker) |
| /about | Icon | text | `icon` | `skills.icon` | — | Yes | Yes | Yes | Classic site only: the new design lists skill names |
| /about | Featured | switch | `featured` | `skills.featured` | — | Yes | Yes (the list switch applies at once) | Yes | Classic site only: the new home page has no skill strip |
| /about | Visible | switch | `visible` | `skills.visible` | — | Yes | Yes (the list switch applies at once) | Yes | Setting (not visible text) |
