/**
 * @file page.tsx
 * @description Route `/terms-of-use`: Terms of use page.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { TermsOfUsePage } from "@/components/pages/terms-of-use/TermsOfUsePage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import fx from "@/data/fx/terms-of-use.json";
import type { FxData } from "@/lib/fx/types";
import { routeMetadata } from "@/content/metadata";
import "@/styles/pages/terms-of-use.css";

/** Page metadata from the CMS. */
export const generateMetadata = () => routeMetadata("/terms-of-use");

/**
 * Terms of use page.
 *
 * @returns {React.JSX.Element} The statically rendered page.
 */
export default function Page(): React.JSX.Element {
  return (
    <>
      <TermsOfUsePage />
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
