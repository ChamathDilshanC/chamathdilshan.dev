/**
 * @file route.ts
 * @description Enters draft preview. The admin posts the pass the API issued
 * (in the body, so it never appears in a URL or access log); the pass is
 * checked against the API before draft mode is switched on.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import { cookies, draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { API_URL } from "@/lib/api";
import { PREVIEW_COOKIE, PREVIEW_HEADER, PREVIEW_MAX_AGE, safePath } from "@/lib/preview";

export const dynamic = "force-dynamic";

const refuse = (status: number, error: string) =>
  NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: NextRequest) {
  // Only forms on this site may start a preview.
  const origin = request.headers.get("origin");
  if (!origin || new URL(origin).host !== request.headers.get("host")) return refuse(403, "forbidden");
  if (!API_URL) return refuse(503, "not_configured");

  const form = await request.formData().catch(() => null);
  const token = form?.get("token");
  if (typeof token !== "string" || !token || token.length > 500) return refuse(400, "missing_token");

  const check = await fetch(`${API_URL}/api/preview/content`, {
    headers: { [PREVIEW_HEADER]: token },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);
  if (!check?.ok) return refuse(401, "invalid_token");

  (await draftMode()).enable();
  (await cookies()).set(PREVIEW_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: PREVIEW_MAX_AGE,
  });
  return new NextResponse(null, { status: 303, headers: { Location: safePath(form?.get("path")) } });
}
