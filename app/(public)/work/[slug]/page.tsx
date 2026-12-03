/**
 * @file page.tsx
 * @description Project case study (/work/[slug], formerly /projects/[slug]):
 * opening hero, overview, facts, pinned introduction, story blocks, closing
 * hero and more projects. Unknown slugs render the 404 page.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseIntro, CaseIntroduction, CaseMeta, CaseStory } from "@/components/work/case-study";
import { MoreProjects } from "@/components/work/more-projects";
import { ProjectHero } from "@/components/work/project-hero";
import { getRepository } from "@/content/repositories";
import { absoluteUrl, JsonLd, pageMetadata } from "@/lib/seo";
import { firstSentence } from "@/lib/text";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getRepository().getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return pageMetadata({
    title: project.title,
    description: project.seo.description ?? firstSentence(project.summary),
    path: `/work/${project.slug}`,
    image: project.cover.kind === "image" ? project.cover.src : null,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const repository = getRepository();
  const project = await repository.getProjectBySlug(slug);
  if (!project) notFound();

  const all = await repository.getProjects();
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
          creator: { "@type": "Person", name: "Chamath Dilshan", url: absoluteUrl("/") },
          ...(project.links.repository ? { codeRepository: project.links.repository } : {}),
        }}
      />
      <ProjectHero project={project} />
      <CaseIntro project={project} />
      <CaseMeta project={project} />
      <CaseIntroduction project={project} />
      <CaseStory project={project} />
      <ProjectHero project={project} variant="closing" />
      <MoreProjects projects={more.filter((item) => item !== undefined)} />
    </>
  );
}
