/**
 * @file page.tsx
 * @description Route `/work/[slug]`: one work case study, read from the CMS.
 *              Published slugs are prerendered at build; new ones render on
 *              first visit and are then cached (ISR). Pages revalidate when
 *              the admin publishes.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/layout/StructuredData";
import { WorkDetailPage } from "@/components/pages/work-detail/template/WorkDetailPage";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import { getRepository } from "@/content/repositories";
import fx from "@/data/fx/work-detail.json";
import type { FxData } from "@/lib/fx/types";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbNode, projectNode } from "@/lib/structured-data";
import "@/styles/pages/work-detail.css";

/** Route parameters. */
interface Params {
  slug: string;
}

/**
 * Slugs to prerender at build: every published project. A slug published later
 * renders on its first visit and is cached from then on; an unknown one 404s.
 *
 * @returns {Promise<Params[]>} One entry per published project.
 * @example await generateStaticParams() // [{ slug: "my-project" }]
 */
export async function generateStaticParams(): Promise<Params[]> {
  const items = await getRepository().getProjects();
  return items.map(({ slug }) => ({ slug }));
}

/**
 * SEO metadata of the requested project (its SEO fields, else title and summary).
 *
 * @param {{ params: Promise<Params> }} props - Route props.
 * @returns {Promise<Metadata>} Page metadata.
 */
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getRepository().getProjectBySlug(slug);
  if (!project) return { title: "Project not found", robots: { index: false } };
  const image = project.thumbnail?.src || project.cover.src || null;
  return pageMetadata({
    title: project.seo.title || project.title,
    description: project.seo.description || project.summary,
    path: `/work/${slug}`,
    image,
  });
}

/**
 * Renders a work case study.
 *
 * @param {{ params: Promise<Params> }} props - Route props.
 * @returns {Promise<React.JSX.Element>} The page.
 * @throws {Error} Triggers the 404 page (via `notFound()`) for unknown slugs.
 */
export default async function Page({ params }: { params: Promise<Params> }): Promise<React.JSX.Element> {
  const { slug } = await params;
  const repository = getRepository();
  const [project, projects, home, skills] = await Promise.all([
    repository.getProjectBySlug(slug),
    repository.getProjects(),
    repository.getHomeContent(),
    // Only for the logos of the tech stack; the page still renders without them.
    repository.getSkills().catch(() => []),
  ]);
  if (!project) notFound();
  const testimonial = home.testimonials.items.find((t) => t.visible && t.projectSlug === slug) ?? null;
  return (
    <>
      <WorkDetailPage project={project} more={projects.filter((p) => p.slug !== slug)} testimonial={testimonial} skills={skills} />
      <StructuredData nodes={[projectNode(project), breadcrumbNode([["Work", "/work"], [project.title, `/work/${slug}`]])]} />
      <EffectsRuntime data={fx as unknown as FxData} />
    </>
  );
}
