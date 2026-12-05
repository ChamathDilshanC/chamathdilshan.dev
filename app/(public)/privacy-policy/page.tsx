/**
 * @file page.tsx
 * @description Privacy policy page.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { getRepository } from "@/content/repositories";
import { siteMetadata } from "@/lib/site-metadata";
import { firstSentence } from "@/lib/text";

export async function generateMetadata(): Promise<Metadata> {
  const document = await getRepository().getLegalDocument("privacy-policy");
  return siteMetadata({ title: document.title, description: firstSentence(document.intro), path: "/privacy-policy" });
}

export default async function PrivacyPolicyPage() {
  const repository = getRepository();
  const [document, text] = await Promise.all([repository.getLegalDocument("privacy-policy"), repository.getInterfaceText()]);
  return <LegalPage document={document} updated={text.legal.updated} />;
}
