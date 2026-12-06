/**
 * @file page.tsx
 * @description Route `/privacy-policy`: Privacy policy page.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

import { StructuredData } from "@/components/layout/StructuredData";
import { PrivacyPolicyPage } from "@/components/pages/privacy-policy/PrivacyPolicyPage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import fx from "@/data/fx/privacy-policy.json";
import type { FxData } from "@/lib/fx/types";
import { routeMetadata } from "@/content/metadata";
import "@/styles/pages/privacy-policy.css";

/** Page metadata from the CMS. */
export const generateMetadata = () => routeMetadata("/privacy-policy");

/**
 * Privacy policy page.
 *
 * @returns {React.JSX.Element} The statically rendered page.
 */
export default function Page(): React.JSX.Element {
  return (
    <>
      <PrivacyPolicyPage />
      <StructuredData />
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
