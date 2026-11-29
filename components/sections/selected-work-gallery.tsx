"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLink } from "@/components/ui/arrow-link";
import { FisheyeInfiniteGrid } from "@/components/ui/fisheye-infinite-grid";
import { toSelectedWorkItems } from "@/lib/selected-work-gallery";
import type { Project } from "@/lib/types/content";

export function SelectedWorkGallery({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const items = useMemo(() => toSelectedWorkItems(projects), [projects]);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex] ?? items[0];

  if (!active) return null;

  return (
    <div className="flex flex-1 flex-col pt-8 m:pt-10 l:pt-12">
      <div className="relative h-[min(68svh,46rem)] min-h-128 w-full">
        <FisheyeInfiniteGrid
          items={items}
          activeIndex={activeIndex}
          onItemFocus={setActiveIndex}
          onItemActivate={(index) => {
            const project = items[index];
            if (project) router.push(`/projects/${project.slug}`);
          }}
          aria-label="Selected work projects. Infinite fisheye gallery."
        />
        <div className="pointer-events-none absolute inset-x-4 top-4 z-40 flex justify-between type-caption uppercase tracking-[0.14em] text-white/60 m:inset-x-6 m:top-6">
          <span className="hidden m:inline">Drag to explore</span>
          <span className="hidden m:inline">Selected work / {items.length.toString().padStart(2, "0")}</span>
          <span className="m:hidden">Swipe to explore</span>
        </div>
      </div>

      <ul className="sr-only" aria-label="Selected work projects">
        {items.map((item) => (
          <li key={item.slug}>
            <a href={`/projects/${item.slug}`}>
              {item.title}, {item.category}, {item.year}
            </a>
          </li>
        ))}
      </ul>

      <div className="grid gap-8 border-b border-black-a16 py-8 m:grid-cols-[minmax(0,1fr)_auto] m:items-end m:gap-12 m:py-10">
        <div className="max-w-180">
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 type-caption uppercase tracking-[0.14em] text-black-a56">
            <span>{active.category}</span>
            <span aria-hidden className="h-px w-6 bg-black-a24" />
            <span>{active.year}</span>
          </div>
          <h3 className="type-heading-2 text-balance text-black-token">{active.title}</h3>
          <p className="mt-4 max-w-150 type-body-1 text-black-a64">{active.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
            {active.tech.map((tech) => (
              <span key={tech} className="rounded-full border border-black-a16 px-3 py-1 type-caption text-black-a56">
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-end justify-between gap-8 m:min-w-54 m:flex-col m:items-end">
          <span className="type-caption uppercase tracking-[0.14em] text-black-a56">
            {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <ArrowLink href={`/projects/${active.slug}`} variant="dark">
            View Project
          </ArrowLink>
        </div>
      </div>
    </div>
  );
}
