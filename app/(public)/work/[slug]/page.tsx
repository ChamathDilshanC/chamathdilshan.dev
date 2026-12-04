/**
 * @file page.tsx
 * @description Project case study (/work/[slug], formerly /projects/[slug]):
 * opening hero, overview, facts, pinned introduction, story blocks, closing
 * hero and more projects. Unknown slugs render the 404 page.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseIntro, CaseIntroduction, CaseMeta, CaseStory } from "@/components/work/case-study";
import { MoreProjects } from "@/components/work/more-projects";
import { ProjectHero } from "@/components/work/project-hero";
import { getRepository } from "@/content/repositories";
import { absoluteUrl, JsonLd } from "@/lib/seo";
import { siteMetadata } from "@/lib/site-metadata";
import { firstSentence } from "@/lib/text";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getRepository().getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return siteMetadata({
    title: project.title,
    description: project.seo.description ?? firstSentence(project.summary),
    path: `/work/${project.slug}`,
    image: project.cover.kind === "image" ? project.cover.src : (project.thumbnail?.src ?? null),
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const repository = getRepository();
  const project = await repository.getProjectBySlug(slug);
  if (!project) notFound();

  const [all, profile, text] = await Promise.all([repository.getProjects(), repository.getProfile(), repository.getInterfaceText()]);
  // The next three projects in index order, wrapping around.
  const start = all.findIndex((item) => item.slug === project.slug);
  const more = [1, 2, 3].map((step) => all[(start + step) % all.length]).filter((item) => item && item.slug !== project.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          url: absoluteUrl(`/work/${project.slug}`),
          image: project.cover.src,
          dateCreated: project.year,
          keywords: project.tech.join(", "),
          creator: { "@type": "Person", name: profile.name, url: absoluteUrl("/") },
          ...(project.links.repository ? { codeRepository: project.links.repository } : {}),
        }}
      />
      <ProjectHero project={project} text={text.project} />
      <CaseIntro project={project} text={text.project} />
      <CaseMeta project={project} text={text.project} />
      <CaseIntroduction project={project} text={text.project} />
      <CaseStory project={project} text={text.project} />
      <ProjectHero project={project} variant="closing" text={text.project} />
      <MoreProjects title={text.project.more} projects={more.filter((item) => item !== undefined)} />
    </>
  );
}
