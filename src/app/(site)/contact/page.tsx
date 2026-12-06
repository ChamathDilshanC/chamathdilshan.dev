/**
 * @file page.tsx
 * @description Route `/contact`: Contact page with the enquiry form.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

import { StructuredData } from "@/components/layout/StructuredData";
import { ContactPage } from "@/components/pages/contact/ContactPage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import fx from "@/data/fx/contact.json";
import type { FxData } from "@/lib/fx/types";
import { routeMetadata } from "@/content/metadata";
import { getRepository } from "@/content/repositories";
import { breadcrumbNode, contactPageNode } from "@/lib/structured-data";
import "@/styles/pages/contact.css";

/** Page metadata from the CMS. */
export const generateMetadata = () => routeMetadata("/contact");

/**
 * Contact page with the enquiry form.
 *
 * @returns {React.JSX.Element} The statically rendered page.
 */
export default async function Page(): Promise<React.JSX.Element> {
  const { contact } = await getRepository().getPageContent();
  return (
    <>
      <ContactPage />
      <StructuredData nodes={[contactPageNode({ name: contact.meta.title, description: contact.meta.description }), breadcrumbNode([[contact.meta.title, "/contact"]])]} />
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
