/**
 * @file page.tsx
 * @description Privacy policy page.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-04
 */
import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { getRepository } from "@/content/repositories";
import { pageMetadata } from "@/lib/seo";
import { firstSentence } from "@/lib/text";

export async function generateMetadata(): Promise<Metadata> {
  const document = await getRepository().getLegalDocument("privacy-policy");
  return pageMetadata({ title: document.title, description: firstSentence(document.intro), path: "/privacy-policy" });
}

export default async function PrivacyPolicyPage() {
  return <LegalPage document={await getRepository().getLegalDocument("privacy-policy")} />;
}
