/**
 * @file page.tsx
 * @description Route `/credentials`: certificates and digital badges.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

import { StructuredData } from "@/components/layout/StructuredData";
import { CredentialsPage } from "@/components/pages/credentials/CredentialsPage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import { getRepository } from "@/content/repositories";
import fx from "@/data/fx/credentials.json";
import type { FxData } from "@/lib/fx/types";
import { routeMetadata } from "@/content/metadata";
import { breadcrumbNode, credentialsPageNode } from "@/lib/structured-data";
import "@/styles/pages/thoughts.css";
import "@/styles/pages/credentials.css";

/** Page metadata from the CMS. */
export const generateMetadata = () => routeMetadata("/credentials");

/**
 * Credentials page: every published certificate and badge from the CMS.
 * Static like every public page; publishing in the admin revalidates it.
 *
 * @returns {Promise<React.JSX.Element>} The page.
 */
export default async function Page(): Promise<React.JSX.Element> {
  const repository = getRepository();
  const [pages, credentials] = await Promise.all([repository.getPageContent(), repository.getCredentials()]);
  const page = pages.credentials;
  return (
    <>
      <CredentialsPage page={page} credentials={credentials} />
      <StructuredData
        nodes={[
          credentialsPageNode({ path: "/credentials", name: page.meta.title, description: page.meta.description, credentials }),
          breadcrumbNode([[page.meta.title, "/credentials"]]),
        ]}
      />
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
