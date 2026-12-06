/**
 * @file StructuredData.tsx
 * @description Server component that prints the page's JSON-LD: the shared
 *              Person and WebSite nodes (from the CMS) plus the nodes that
 *              describe this page.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */

import { getRepository } from "@/content/repositories";
import { JsonLd } from "@/lib/seo";
import { graph, personNode, profilePageNode, websiteNode, type JsonLdNode } from "@/lib/structured-data";

/** Props for {@link StructuredData}. */
export interface StructuredDataProps {
  /** Nodes that describe this page (a project, an article, a list, breadcrumbs). */
  nodes?: readonly JsonLdNode[];
  /** Marks the page as the owner's profile page (the home page only). */
  profilePage?: boolean;
}

/**
 * Renders one `<script type="application/ld+json">` with the page's graph.
 * Server-only; reads cached, tagged CMS data, so it adds no request time and
 * updates when the admin publishes. Skills and experience are optional: the
 * Person node is still complete without them.
 *
 * @param props.nodes - Page-specific nodes.
 * @param props.profilePage - Adds the ProfilePage node.
 * @returns The JSON-LD script element.
 * @example <StructuredData nodes={[articleNode(article)]} />
 */
export async function StructuredData({ nodes = [], profilePage = false }: StructuredDataProps): Promise<React.JSX.Element> {
  const repository = getRepository();
  const [profile, seo, skills, experience] = await Promise.all([
    repository.getProfile(),
    repository.getSeoContent(),
    repository.getSkills().catch(() => []),
    repository.getExperience().catch(() => []),
  ]);
  const shared = [websiteNode(seo), personNode({ profile, seo, skills, experience })];
  const page = profilePage ? [profilePageNode(seo), ...nodes] : nodes;
  return <JsonLd data={graph([...shared, ...page])} />;
}
