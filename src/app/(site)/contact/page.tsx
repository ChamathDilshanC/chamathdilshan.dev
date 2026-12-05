/**
 * @file page.tsx
 * @description Route `/contact`: Contact page with the enquiry form.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { ContactPage } from "@/components/pages/contact/ContactPage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import fx from "@/data/fx/contact.json";
import type { FxData } from "@/lib/fx/types";
import { routeMetadata } from "@/content/metadata";
import "@/styles/pages/contact.css";

/** Page metadata from the CMS. */
export const generateMetadata = () => routeMetadata("/contact");

/**
 * Contact page with the enquiry form.
 *
 * @returns {React.JSX.Element} The statically rendered page.
 */
export default function Page(): React.JSX.Element {
  return (
    <>
      <ContactPage />
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
