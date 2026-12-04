/**
 * @file page.tsx
 * @description Terms of use page.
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
  const document = await getRepository().getLegalDocument("terms-of-use");
  return pageMetadata({ title: document.title, description: firstSentence(document.intro), path: "/terms-of-use" });
}

export default async function TermsOfUsePage() {
  return <LegalPage document={await getRepository().getLegalDocument("terms-of-use")} />;
}
