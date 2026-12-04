/**
 * @file page.tsx
 * @description Work index (/work, formerly /projects): every project as a
 * full-viewport sticky row on the paper ground.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Metadata } from "next";
import { ProjectRow } from "@/components/work/project-row";
import { getRepository } from "@/content/repositories";
import { absoluteUrl, JsonLd } from "@/lib/seo";
import { siteMetadata } from "@/lib/site-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { work } = await getRepository().getPageContent();
  return siteMetadata({ ...work.meta, path: "/work" });
}

export default async function WorkPage() {
  const repository = getRepository();
  const [projects, { work }, text, seo] = await Promise.all([
    repository.getProjects(),
    repository.getPageContent(),
    repository.getInterfaceText(),
    repository.getSeoContent(),
  ]);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${work.meta.title} — ${seo.siteName}`,
          url: absoluteUrl("/work"),
          hasPart: projects.map((project) => ({ "@type": "CreativeWork", name: project.title, url: absoluteUrl(`/work/${project.slug}`) })),
        }}
      />
      <h1 className="sr-only">{work.heading}</h1>
      <div className="bg-paper">
        {projects.map((project, index) => (
          <ProjectRow key={project.slug} project={project} eager={index === 0} text={text.project} />
        ))}
      </div>
    </>
  );
}
