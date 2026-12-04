/**
 * @file more-projects.tsx
 * @description Closing block of a case study: pale giant "More projects"
 * heading, a vertical-lines band and compact rows for other projects.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Project } from "@/content/contracts";
import { FitText } from "@/components/ui/fit-text";
import { ProjectCompactRow } from "@/components/work/project-compact-row";

export function MoreProjects({ title, projects }: { title: string; projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <section aria-labelledby="more-projects-title" className="bg-paper pt-24 text-ink">
      <h2 id="more-projects-title" className="px-6 text-mist">
        <FitText text={title} em={MORE_PROJECTS_EM * (title.length / "More projects".length)} className="uppercase" />
      </h2>
      <div aria-hidden="true" className="tex-vlines mt-6 h-24" />
      <div className="divide-y divide-ink/15 px-6 pb-16">
        {projects.map((project) => (
          <ProjectCompactRow key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

/** Em width of "MORE PROJECTS" in Inter 700 at -0.08em tracking. */
const MORE_PROJECTS_EM = 7.5;
