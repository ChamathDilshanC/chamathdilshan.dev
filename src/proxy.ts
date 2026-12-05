/**
 * @file proxy.ts
 * @description Request proxy for the admin (/ChamathDilshanC): adds a
 *              per-request nonce and the strict Content-Security-Policy. Public
 *              pages are prerendered and get their policy from next.config.ts.
 * @author ChamathDilshanC
 * @created 2026-11-19
 * @lastModified 2026-12-05
 */

import { NextResponse, type NextRequest } from "next/server";
import { contentSecurityPolicy } from "@/lib/security-headers";

/**
 * Adds a fresh nonce (as the `x-nonce` request header, which Next.js puts on
 * its scripts) and the matching policy to an admin response.
 *
 * @param request - The incoming request.
 * @returns The response, continuing to the route.
 * @example proxy(new NextRequest("https://example.test/ChamathDilshanC"))
 */
export function proxy(request: NextRequest): NextResponse {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.headers.set("Content-Security-Policy", contentSecurityPolicy(nonce));
  return response;
}

export const config = {
  matcher: ["/ChamathDilshanC", "/ChamathDilshanC/:path*"],
};
