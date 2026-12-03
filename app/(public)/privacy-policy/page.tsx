/**
 * @file page.tsx
 * @description Privacy policy page.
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
  title: "Privacy policy",
  description: "What happens to information when you visit chamathdilshan.com: no analytics, no tracking cookies, mailto contact.",
  path: "/privacy-policy",
});

export default async function PrivacyPolicyPage() {
  return <LegalPage document={await getRepository().getLegalDocument("privacy-policy")} />;
}
