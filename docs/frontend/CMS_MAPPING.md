# CMS mapping

Which admin field fills which part of the public site. The admin lives at
`/ChamathDilshanC`; every public page reads the backend through
`src/content/repositories` (cached, revalidated by `/api/revalidate` when the
admin publishes).

Rules that apply everywhere:

- **Images and videos** come from the CMS (Cloudinary). The repository ships
  no photos: an empty media field shows the block's background colour. The
  backend's default content points the profile portraits and the home images
  and videos at starter media in Cloudinary (`chamathdilshan.dev/defaults/`);
  replacing one in the admin overrides it.
- **Text that the CMS does not model** (button labels such as "SUBMIT",
  ordinals such as "001", small kickers) stays in the markup.
- **Lists shorter than the layout** (fewer than six gallery projects, three
  pillars, five disciplines…) leave the extra slots empty; nothing breaks.
- `[[double brackets]]` in a discipline description highlight those words in
  lime (`Highlighted` in `src/components/framer/Words.tsx`).

## Profile (Admin → Sections → Profile)

| Field | Used by |
| --- | --- |
| `name`, `role` | Hero headline, About, Contact, footer, page titles |
| `heroLetters` | The three giant hero rows (joined on phones) |
| `wordmark` | Footer giant word |
| `monogram` | Work-types row labels (`MOD — I/CD`), Exhibition labels |
| `location`, `email` | Showcase caption, Exhibition, Contact, footer |
| `socials` | Icon rows in About, Contact, footer (fallback URLs in `src/data/social.ts`); the YouTube link also opens from Showcase's play button |
| `portraits.hero / about / quote / contact / avatar` | Hero, About (glitch image), Showcase, Contact background, article bylines |
| `brand.logo` | Navigation logo and the Creative-philosophy emblem (fallback `public/images/brand/logo.png`) |
| `brand.signature` | About signature (fallback `public/images/brand/signature.svg`) |

## Home (Admin → Sections → Home …)

| Vertical section | CMS section | Fields |
| --- | --- | --- |
| Hero | Hero | `slogan[3]`, `phases[4]`, `indexLabel`, `year`, `disciplines[5]` |
| Intro | Statement | `image`, `lead`, `continuation`, `callout`, `body` (split after its first sentence) |
| Image gallery | Floating gallery | `projectSlugs` → up to six chosen projects (card image, title, category, first two technologies), in frame order; frames without a chosen project show the section's own `placeholders[6]` images. Publishing a project never fills a frame by itself |
| Concept | Principles | `image`, `eyebrow[2]`, `tag`, `title[3]`, `panelTitle[3]`, `cards[2]`, `panelImage`, `panelVideo` (optional; plays over the panel image, which is its still frame), `panelStatement` |
| Process | Settle | `image`, `video` (optional; plays on desktop with `image` as its still frame), `tag`, `title[2]`, `subline[2]`, `source` ("Label — note"), `modules[4]` |
| Featured study | Selected work | `title[2]`, `label[2]`, `statement[2]`, `body`; `coverImage` (Right image) is one picture split across the two large frames (top half / bottom half, which slide together), else the first chosen project's cover; `projectSlugs` → up to three chosen projects, each a thumbnail with its title, `summary` and a link to `/work/[slug]`; `placeholders[5]` (three thumbnails, the right-side image, a fifth unused) show wherever nothing else supplies an image |
| Work types | Archive + Disciplines | `word`, `statement[2]`, `storageLabel`, `storageAside`; `disciplines[5]` (`index`, `title`, `description`) |
| Artist statement | Unknown | `image`, `secondImage`, `keywords[4]`, `imageStatement[3]`, `titleTop`, `titleBottom`, `intro`, `mono`, `closingStatement[2]`, `closingMono[2]`, `closingImageStatement[2]` |
| Creative philosophy | Emblem + Pillars | `ring`, `left`, `right`, `word`, `caption`; `pillars[3]` |
| Showcase | Quote | `text`, `attribution`; image = `profile.portraits.quote` |
| Exhibition | Spotlight | `projectSlug` → cover, title, summary, introduction, status, years, category, first four technologies, gallery[0] (image or video); `label[2]`, `heading[2]`, `code`; `placeholders[2]` (cover, media panel) show while no project is chosen |
| About | About | `greeting`, `tagline`, `statement` (two sentences), `maxim`, `practice` (`lead` bright, `dim` grey, `note`), `services[8]` |

Home → Layout (order/visibility) and Testimonials are not used by this design;
a testimonial linked to a project appears on that project's case study.

## Work (`/work`, `/work/[slug]`)

Index rows: title, summary, category, year, card image (thumbnail, else
cover), purpose (hover caption).

Case study (`src/components/pages/work-detail/template/data.ts`):

| Block | Project fields |
| --- | --- |
| Hero | `title`, `cover`, `year`, `summary`, purpose (else introduction) |
| Project info | `audience` (else category), first four `tech`, `category`, status from `links`, `year`, link to live site or repository |
| Overview | `introduction` |
| Approach | `approach` (first sentence as headline), `features[0..1]`, `gallery[0]` |
| Challenge | `challenge`, `gallery[1..3]` |
| Solution | `architecture[].body`, `features[2]`, `gallery[4..5]` |
| Achievements | `results[0..2]`, `audience`, a visible testimonial whose `projectSlug` matches |
| Final product | `cover`, title split into two halves |
| More projects | up to four other projects |

A block with nothing to show is left out.

## Thoughts (`/thoughts`, `/thoughts/[slug]`)

Index: Thoughts page `heading`, `kicker`, `statement[2]`; one row per article
(date, title, excerpt, author avatar and name, cover).

Article: title, cover, author, date, reading time, excerpt; the body (rich
text, else the classic sections) is split around its first two images into
the template's three text blocks; "Previous" links to the article published
before; "More thoughts" lists up to four others. Lists, code, tables and
embeds use the styles in `src/styles/framer/runtime.css` (`.article-*`).

## Credentials (`/credentials`)

Header: Credentials page (`v2.page.credentials`) `heading`, `kicker`,
`statement[2]` and `meta` (SEO), rendered with the Thoughts header. Grid:
Admin → Credentials (`GET /api/credentials`, tag `credentials`), newest issue
first. Each card: `image` (badge artwork or certificate picture, else the
issuer logo, else the issuer's initial), `kind` tag, `issuerLogo` + `issuer`,
`title`, `description`, `issuedOn`, `expiresOn` ("No expiry" when empty;
turns into a red "Expired …" in the browser once the month has passed),
`skills`, `credentialId` and a "Verify" link to `credentialUrl`. The
All / Badges / Certificates filter shows only when both kinds exist.

Images must be uploads (Cloudinary), site paths or theSVG icons: the
Content-Security-Policy blocks other hosts (e.g. `images.credly.com`), so the
mapper drops such URLs and the card shows its fallback instead of a broken
image. The page adds `EducationalOccupationalCredential` JSON-LD and
`/llms.txt` lists every credential.

## Contact (`/contact`)

Contact page `heading`, `statement`, `socialsLabel`, `intro` (+ profile
email); background `profile.portraits.contact`. The form posts from the
browser straight to the backend's `POST /api/contact` (trusted origin, rate
limited, emailed through Resend). The form has no topic field, so messages are
sent with the category "Website contact form".

## SEO

Titles and descriptions: Admin → SEO (home) and each page's `meta`; project
`seo` fields (else title and summary); article title and excerpt. The legal
pages' titles come from Admin → Legal; their body text is still in the markup
(`src/components/pages/privacy-policy`, `terms-of-use`) and is edited in code.
