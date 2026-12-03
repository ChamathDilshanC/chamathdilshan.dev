/**
 * @file page.tsx
 * @description Home page: the long editorial scroll, section for section in
 * the reference's order (REFERENCE_DESIGN_AUDIT §5). All copy and media come
 * from the content repository.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { Metadata } from "next";
import { AboutBlock } from "@/components/home/about-block";
import { ArchiveHeader } from "@/components/home/archive-header";
import { DisciplineIndex } from "@/components/home/discipline-index";
import { EmblemSection } from "@/components/home/emblem-section";
import { FloatingGallery } from "@/components/home/floating-gallery";
import { HomeHero } from "@/components/home/home-hero";
import { PillarsSection } from "@/components/home/pillars-section";
import { PrinciplesSplit } from "@/components/home/principles-split";
import { QuoteFeature } from "@/components/home/quote-feature";
import { SelectedWork } from "@/components/home/selected-work";
import { SettleSection } from "@/components/home/settle-section";
import { SpotlightSection } from "@/components/home/spotlight-section";
import { StatementSection } from "@/components/home/statement-section";
import { UnknownSplit } from "@/components/home/unknown-split";
import { getRepository } from "@/content/repositories";
import { absoluteUrl, JsonLd, pageMetadata, siteName, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Chamath Dilshan — Software Engineer",
    description: "Software engineer building fast, accessible web apps, APIs and cloud platforms. Case studies, writing and contact.",
    path: "/",
  }),
  // The home page uses the plain site title, not the "%s — Chamath Dilshan" template.
  title: { absolute: "Chamath Dilshan — Software Engineer" },
};

export default async function HomePage() {
  const repository = getRepository();
  const [profile, home, projects] = await Promise.all([repository.getProfile(), repository.getHomeContent(), repository.getProjects()]);
  const [gallery, selected] = await Promise.all([
    repository.getProjectsBySlugs(home.gallery.projectSlugs),
    repository.getProjectsBySlugs(home.selectedWork.projectSlugs),
  ]);
  const spotlight = projects.find((project) => project.slug === home.spotlight.projectSlug) ?? projects[0];
  const videoFeature = projects.find((project) => project.links.video) ?? null;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: siteName },
            {
              "@type": "Person",
              "@id": `${siteUrl}/#person`,
              name: profile.name,
              jobTitle: profile.role,
              url: siteUrl,
              email: `mailto:${profile.email}`,
              image: absoluteUrl(profile.portraits.hero.src),
              sameAs: profile.socials.filter((social) => social.network !== "email").map((social) => social.href),
            },
          ],
        }}
      />
      <HomeHero profile={profile} hero={home.hero} />
      <StatementSection statement={home.statement} />
      <FloatingGallery projects={gallery} />
      <PrinciplesSplit principles={home.principles} />
      <SettleSection settle={home.settle} />
      <SelectedWork content={home.selectedWork} projects={selected} />
      <ArchiveHeader archive={home.archive} />
      <DisciplineIndex disciplines={home.disciplines} monogram={profile.monogram} />
      <UnknownSplit unknown={home.unknown} />
      <EmblemSection emblem={home.emblem} monogram={profile.monogram} />
      <PillarsSection pillars={home.pillars} />
      <QuoteFeature quote={home.quote} portrait={profile.portraits.quote} feature={videoFeature} />
      {spotlight ? <SpotlightSection spotlight={home.spotlight} project={spotlight} /> : null}
      <AboutBlock about={home.about} profile={profile} />
    </>
  );
}
