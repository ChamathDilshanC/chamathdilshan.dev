/**
 * @file page.tsx
 * @description Terms of use page.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { getRepository } from "@/content/repositories";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of use",
  description: "Terms for using chamathdilshan.com: content ownership, acceptable use and external links.",
  path: "/terms-of-use",
});

export default async function TermsOfUsePage() {
  return <LegalPage document={await getRepository().getLegalDocument("terms-of-use")} />;
}
