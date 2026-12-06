/**
 * @file security-headers.ts
 * @description Content-Security-Policies (strict nonce policy for the admin,
 *              static policy for the prerendered public site) and the
 *              baseline security headers.
 *
 * @author ChamathDilshanC
 * @created 2026-11-19
 * @lastModified 2026-12-07
 */
const PRODUCTION_API = "https://api.chamathdilshan.com";

/** The origin of the configured API, when it differs from the production one. */
function extraApiOrigin(apiUrl: string | undefined): string {
  if (!apiUrl) return "";
  try {
    const { origin, protocol } = new URL(apiUrl);
    return (protocol === "https:" || protocol === "http:") && origin !== PRODUCTION_API ? ` ${origin}` : "";
  } catch {
    return "";
  }
}

/**
 * Lottie CDN the public site's seasonal animations stream from
 * (src/lib/christmas.ts). The admin never needs it.
 */
const LOTTIE_CDN = "https://lottie.host";

/**
 * Directives shared by both policies: everything except script and style rules.
 *
 * @param apiUrl - The backend this build talks to.
 * @param extraConnect - Further origins this policy may fetch from (public site only).
 * @returns The directives, one per entry.
 */
function sharedDirectives(apiUrl: string | undefined, extraConnect = ""): string[] {
  const api = `${PRODUCTION_API}${extraApiOrigin(apiUrl)}`;
  return [
    // The API origin is here for protected experience documents, which it serves itself.
    `img-src 'self' data: blob: https://res.cloudinary.com https://thesvg.org ${api}`,
    "font-src 'self' data:",
    `connect-src 'self' ${api} https://api.cloudinary.com https://res.cloudinary.com https://thesvg.org${extraConnect}`,
    "media-src 'self' blob: https://res.cloudinary.com",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "frame-src https://www.youtube-nocookie.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ];
}

/**
 * The admin's strict policy: only scripts carrying this response's nonce run.
 * Set per request by src/proxy.ts, so it needs dynamic rendering (the admin is).
 *
 * @param nonce - Fresh value for this response.
 * @param apiUrl - The backend this build talks to; a staging or local API is
 * allowed exactly, so such builds work without loosening the policy.
 * @returns The Content-Security-Policy header value.
 * @example contentSecurityPolicy("abc", "https://api.staging.example")
 */
export function contentSecurityPolicy(nonce: string, apiUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL): string {
  return [
    "default-src 'none'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`,
    "script-src-attr 'none'",
    `style-src 'self' 'nonce-${nonce}'`,
    "style-src-elem 'self' 'unsafe-inline'",
    "style-src-attr 'unsafe-inline'",
    ...sharedDirectives(apiUrl),
  ].join("; ");
}

/**
 * The public site's policy. Public pages are prerendered and served from the
 * CDN, so no response can carry a per-request nonce; Next.js's inline bootstrap
 * scripts are allowed with 'unsafe-inline' instead. Scripts still load only
 * from this origin, inline event handlers stay blocked, and every other
 * directive matches the admin's policy, with two additions for the December
 * decorations (src/components/seasonal): 'wasm-unsafe-eval' lets the
 * self-hosted dotLottie player compile its WebAssembly (it does not allow
 * eval() or new Function()), and lottie.host is allowed in connect-src for
 * the animation files.
 *
 * @param apiUrl - The backend this build talks to.
 * @returns The Content-Security-Policy header value.
 * @example publicContentSecurityPolicy("https://api.staging.example")
 */
export function publicContentSecurityPolicy(apiUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL): string {
  return [
    "default-src 'none'",
    "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'",
    "script-src-attr 'none'",
    "style-src 'self' 'unsafe-inline'",
    ...sharedDirectives(apiUrl, ` ${LOTTIE_CDN}`),
  ].join("; ");
}

export const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
