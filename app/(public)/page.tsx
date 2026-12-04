/**
 * @file page.tsx
 * @description Home page: the long editorial scroll, section for section in
 * the reference's order by default (REFERENCE_DESIGN_AUDIT §5); the CMS may
 * reorder or hide blocks. All copy and media come from the content repository.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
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
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { UnknownSplit } from "@/components/home/unknown-split";
import type { HomeBlockKey } from "@/content/contracts";
import { getRepository } from "@/content/repositories";
import { absoluteUrl, JsonLd, siteUrl } from "@/lib/seo";
import { siteMetadata } from "@/lib/site-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getRepository().getSeoContent();
  return {
    ...(await siteMetadata({ ...seo.home, path: "/" })),
    // The home page uses its own title as written, not the "%s — site name" template.
    title: { absolute: seo.home.title },
  };
}

export default async function HomePage() {
  const repository = getRepository();
  const [profile, home, projects, text, seo] = await Promise.all([
    repository.getProfile(),
    repository.getHomeContent(),
    repository.getProjects(),
    repository.getInterfaceText(),
    repository.getSeoContent(),
  ]);
  const [gallery, selected] = await Promise.all([
    repository.getProjectsBySlugs(home.gallery.projectSlugs),
    repository.getProjectsBySlugs(home.selectedWork.projectSlugs),
  ]);
  const spotlight = projects.find((project) => project.slug === home.spotlight.projectSlug) ?? projects[0];
  const videoFeature = projects.find((project) => project.links.video) ?? null;

  const blocks: Record<HomeBlockKey, ReactNode> = {
    hero: <HomeHero profile={profile} hero={home.hero} text={text.home} />,
    statement: <StatementSection statement={home.statement} />,
    gallery: <FloatingGallery projects={gallery} />,
    principles: <PrinciplesSplit principles={home.principles} />,
    settle: <SettleSection settle={home.settle} />,
    "selected-work": <SelectedWork content={home.selectedWork} projects={selected} />,
    archive: <ArchiveHeader archive={home.archive} />,
    disciplines: <DisciplineIndex disciplines={home.disciplines} monogram={profile.monogram} text={text.home} />,
    unknown: <UnknownSplit unknown={home.unknown} />,
    emblem: <EmblemSection emblem={home.emblem} monogram={profile.monogram} />,
    pillars: <PillarsSection pillars={home.pillars} />,
    quote: <QuoteFeature quote={home.quote} portrait={profile.portraits.quote} feature={videoFeature} text={text.home} />,
    spotlight: spotlight ? <SpotlightSection spotlight={home.spotlight} project={spotlight} text={text.home} /> : null,
    testimonials: <TestimonialsSection content={home.testimonials} projects={projects} />,
    about: <AboutBlock about={home.about} profile={profile} text={text.home} />,
  };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: seo.siteName },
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
      {home.layout
        .filter((entry) => entry.visible)
        .map(({ block }) => (
          <Fragment key={block}>{blocks[block]}</Fragment>
        ))}
    </>
  );
}
