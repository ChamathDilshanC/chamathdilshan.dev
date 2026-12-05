/**
 * @file NotFoundBody.tsx
 * @description Body of the 404 page (artwork, message, link home) with its
 *              stylesheet and effects, shared by `(site)/not-found.tsx`
 *              (unknown slugs) and `global-not-found.tsx` (unknown URLs).
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import { NotFoundPage } from "@/components/pages/not-found/NotFoundPage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import fx from "@/data/fx/not-found.json";
import type { FxData } from "@/lib/fx/types";
import "@/styles/pages/not-found.css";

/**
 * The 404 page body and its client-side effects.
 *
 * @returns The 404 body.
 */
export function NotFoundBody(): React.JSX.Element {
  return (
    <>
      <NotFoundPage />
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
