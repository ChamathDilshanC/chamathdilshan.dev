# Backend Integration Plan (Phase 02, implemented: see CMS_INTEGRATION.md)

> **Author:** ChamathDilshanC · **Last updated:** 2026-12-04
> **Status:** historical plan. It was carried out; `CMS_INTEGRATION.md` describes the result.

## 1. Goal

Serve the new public site from the live API and admin CMS instead of fixtures, with no UI changes,
by adding an API-backed `PortfolioContentRepository`.

## 2. Steps

1. **`ApiPortfolioRepository`** (`content/repositories/api-repository.ts`) implements the same
   interface.
   - Fetch through `lib/api.ts`, which the admin already uses, and map responses with the existing
     `content/mappers/from-api.ts`. The snapshot script already proves this mapping against
     production data.
2. **Selection.** `content/repositories/index.ts` returns the API repository when
   `NEXT_PUBLIC_API_URL` is set, and the local one otherwise. Tests and offline development keep
   working.
3. **Caching.** Restore the behaviour of the removed `lib/content.ts`, previously covered by
   `project-cache.test.ts`:
   - `fetch(url, { next: { revalidate: 600, tags: [...] } })`, with tags from `lib/cache-tags.ts`
     (`projects`, `posts`, …).
   - On 5xx or a network error in production, fall back to the bundled fixtures, so pages stay
     renderable, and log it.
   - Re-add those two tests against the new repository.
4. **Revalidation.** The backend already calls `POST /api/revalidate` with tags after admin
   mutations. Check that the tag vocabulary covers every repository method.
5. **Editorial copy.** `HomeContent` / `AboutPageContent` / legal documents are fixture-only
   today. Choose one:
   - **(a)** Add CMS section types for them (backend schema change; needs explicit approval and a
     migration plan).
   - **(b)** Keep them in the repository as code-managed copy.

   Recommendation: (b) first, then (a) for the copy the owner edits often.
6. **Fields the contracts need but the API lacks or truncates.**

   | Field | Problem | Change |
   |---|---|---|
   | Project `summary` | truncated at 300 characters (the mapper trims to whole sentences) | backend: allow a full summary |
   | Project `featured` and order | ordering is inferred from `featured` and `year` | explicit `order` field |
   | Portrait placements (`Profile.portraits`) | not modelled | CMS media fields |
   | Experience typos | "Fiver", "Grapic", "Enginner" | correct in admin |

7. **Contact.** Keep `mailto:` unless a backend endpoint with rate limiting, spam protection and a
   privacy-policy update exists. If one is added, the form must report delivery truthfully (success
   only on a 2xx from the endpoint).
8. **Rendering.** Public pages stay per-request for the CSP nonce. Cached `fetch` keeps that cheap.
   If static rendering is wanted later, that needs a CSP strategy that does not rely on per-request
   nonces (for example hashes), as a separate, security-reviewed change.

## 3. Out of scope until approved

Database schema changes, migrations, Supabase data changes, new environment variables in
production, DNS/Cloudflare/Cloudinary/Vercel configuration, and removing the admin CMS.

## 4. Rollout

1. A preview deployment with `NEXT_PUBLIC_API_URL` set. `indexable()` keeps previews out of search
   engines.
2. Compare pages against the Phase 01 fixtures (the visual suite: `VISUAL=1`).
3. Merge after owner review. Production deploys from `main`; the backend and the Supabase
   migrations (if any) deploy first, per the repository's deploy order.
