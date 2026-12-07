/**
 * @file PrefetchRoutes.tsx
 * @description Prefetches the main pages once the current page is idle, so
 *              switching between them is instant even when their links are
 *              out of view (the phone menu, the footer).
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-08
 */

"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** The pages in the navigation. They are static, so a prefetch fetches them whole. */
const MAIN_ROUTES = ["/", "/work", "/thoughts", "/credentials", "/contact"] as const;

/**
 * Warms the client router cache with every main page.
 *
 * Behaviour: renders nothing. Side effects: after the first load, when the
 * browser is idle (or after 1.5 s where `requestIdleCallback` is missing),
 * prefetches each route in MAIN_ROUTES. Skipped when the visitor asked to
 * save data. Client-only.
 *
 * @returns Nothing.
 * @example <PrefetchRoutes />
 */
export function PrefetchRoutes(): null {
  const router = useRouter();
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const run = () => MAIN_ROUTES.forEach((route) => router.prefetch(route));
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(run, 1500);
    return () => clearTimeout(id);
  }, [router]);
  return null;
}
