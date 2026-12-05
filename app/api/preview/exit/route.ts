/**
 * @file route.ts
 * @description Leaves draft preview and returns to the page being viewed.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import { cookies, draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { PREVIEW_COOKIE, safePath } from "@/lib/preview";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  (await draftMode()).disable();
  (await cookies()).delete(PREVIEW_COOKIE);
  return new NextResponse(null, {
    status: 303,
    headers: { Location: safePath(request.nextUrl.searchParams.get("path")) },
  });
}
