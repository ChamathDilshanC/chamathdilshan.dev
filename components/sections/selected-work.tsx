import { Reveal } from "@/components/motion/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import Link from "next/link";
import { SelectedWorkGallery } from "@/components/sections/selected-work-gallery";
import { featuredProjects } from "@/lib/selected-work-gallery";
import type { HomeWork, Project } from "@/lib/types/content";

export function SelectedWork({
  work,
  projects,
}: {
  work: HomeWork;
  projects: Project[];
}) {
  const featured = featuredProjects(projects);
  if (featured.length === 0) return null;

  return (
    <section className="relative z-1 flex min-h-[100svh] w-full flex-none flex-col bg-white-token px-6 pt-6 pb-20 m:pb-24">
      <div className="mx-auto flex w-full max-w-360 flex-1 flex-col">
        <SectionTitle title={work.title} aside={work.aside} />
        <Reveal duration={0.8} className="flex flex-1 flex-col pt-12 m:pt-16 l:pt-20">
          <div className="flex items-end justify-between gap-8 border-b border-black-a16 pb-7 m:pb-9">
            <div className="max-w-190">
              <p className="type-caption mb-3 uppercase tracking-[0.16em] text-black-a56">
                A selected collection
              </p>
              <h2 className="type-heading-2 max-w-150 text-balance text-black-token">
                Work shaped around a clear point of view.
              </h2>
            </div>
            <p className="hidden max-w-65 text-right type-body-2 text-black-a56 l:block">
              Drag through the work, focus a project, then open its full case study.
            </p>
          </div>

          <SelectedWorkGallery projects={featured} />

          <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-black-a16 pt-6 m:mt-12 m:flex-row m:items-center">
            <p className="type-body-2 text-black-a56">
              {featured.length.toString().padStart(2, "0")} projects in the collection
            </p>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 type-body-1 text-black-token underline decoration-black-a24 underline-offset-8 transition-colors hover:decoration-black-token"
            >
              View All Projects
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
