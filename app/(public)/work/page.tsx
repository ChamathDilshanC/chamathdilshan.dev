/**
 * @file page.tsx
 * @description Work index (/work, formerly /projects): every project as a
 * full-viewport sticky row on the paper ground.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { Metadata } from "next";
import { ProjectRow } from "@/components/work/project-row";
import { getRepository } from "@/content/repositories";
import { absoluteUrl, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description: "Case studies: web platforms, APIs, AI tooling, desktop and mobile apps built and shipped by Chamath Dilshan.",
  path: "/work",
});

export default async function WorkPage() {
  const projects = await getRepository().getProjects();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Work — Chamath Dilshan",
          url: absoluteUrl("/work"),
          hasPart: projects.map((project) => ({ "@type": "CreativeWork", name: project.title, url: absoluteUrl(`/work/${project.slug}`) })),
        }}
      />
      <h1 className="sr-only">Work</h1>
      <div className="bg-paper">
        {projects.map((project, index) => (
          <ProjectRow key={project.slug} project={project} eager={index === 0} />
        ))}
      </div>
    </>
  );
}
