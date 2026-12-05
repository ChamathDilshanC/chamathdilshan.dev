/**
 * @file preview.ts
 * @description Draft preview plumbing shared by the preview routes and the
 * content repository. The pass is a short-lived token the API issues to a
 * signed-in owner; the site only ever holds it in an HttpOnly cookie.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
import { cookies, draftMode } from "next/headers";

export const PREVIEW_COOKIE = "pf_preview";
export const PREVIEW_HEADER = "X-Preview-Token";
/** Matches the API's token lifetime. */
export const PREVIEW_MAX_AGE = 1800;

/**
 * The current visitor's preview pass.
 *
 * @returns The token while Next.js draft mode is on, otherwise null (also
 * outside a request, for example in tests).
 */
export async function readPreviewToken(): Promise<string | null> {
  try {
    if (!(await draftMode()).isEnabled) return null;
    return (await cookies()).get(PREVIEW_COOKIE)?.value ?? null;
  } catch {
    return null;
  }
}

/**
 * Keeps preview redirects on this site.
 *
 * @param value - Requested path.
 * @returns A same-origin path, "/" for anything else.
 * @example safePath("//evil.test") // "/"
 */
export function safePath(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/";
  return value;
}
