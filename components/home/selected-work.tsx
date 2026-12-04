/**
 * @file selected-work.tsx
 * @description Home §6: lime panel with the "Shipped systems" statement and
 * three thumbnail tiles; hovering or focusing a tile swaps the large image on
 * the right (cross-fade). Each tile links to its case study, so the swap is a
 * preview, never the only way to reach the project.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
"use client";

import { cardImage } from "@/lib/media";
import Link from "next/link";
import { useState } from "react";
import type { HomeContent, Project } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { indexLabel } from "@/lib/format";
import { cn } from "@/lib/utils";

interface SelectedWorkProps {
  content: HomeContent["selectedWork"];
  projects: Project[];
}

export function SelectedWork({ content, projects }: SelectedWorkProps) {
  const [active, setActive] = useState(0);
  const current = projects[active];

  return (
    <section aria-labelledby="selected-title" className="grid bg-lime text-ink m:min-h-[100svh] m:grid-cols-[44.7%_7%_1fr]">
      <div className="flex flex-col px-6 pt-24 pb-8 m:pt-[6.25rem]">
        <h2 id="selected-title" className="text-display-l font-bold uppercase">
          {content.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-4 text-small font-semibold uppercase">
          {content.label[0]}
          <br />
          {content.label[1]}
        </p>
        <div className="mt-8 border-l-8 border-ink pl-6">
          <p className="text-[clamp(1.5rem,1.1rem+1.3vw,2.5rem)] leading-none font-bold tracking-[-0.05em] uppercase">
            {content.statement[0]}
            <br />
            {content.statement[1]}
          </p>
          <p className="mt-6 max-w-[34rem] text-lead font-semibold text-ink/75 uppercase">{content.body}</p>
        </div>

        <ul className="mt-12 flex gap-4 m:mt-auto m:gap-8" aria-label="Selected projects">
          {projects.map((project, index) => (
            <li key={project.slug} className="min-w-0 basis-[5.5rem]">
              <Link
                href={`/work/${project.slug}`}
                className="group block w-full"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <MediaImage
                  asset={cardImage(project)}
                  alt=""
                  sizes="88px"
                  frameClassName={cn(
                    "aspect-square w-full transition-opacity duration-500",
                    index === active ? "opacity-100" : "opacity-40 group-hover:opacity-80",
                  )}
                />
                <span className="mt-2 block font-plex text-[0.625rem] leading-tight uppercase">
                  Artifact {indexLabel(index + 1, 2)}
                  <span className="sr-only">: {project.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div aria-hidden="true" className="tex-hlines hidden [--line-color:rgb(5_6_9/0.28)] [--line-gap:9px] m:block" />

      <div className="relative min-h-[70svh] overflow-hidden bg-graphite m:min-h-0">
        {projects.map((project, index) => (
          <MediaImage
            key={project.slug}
            asset={cardImage(project)}
            alt={index === active ? cardImage(project).alt : ""}
            sizes="(min-width: 810px) 48vw, 100vw"
            frameClassName={cn("absolute inset-0 transition-opacity duration-700 ease-editorial", index === active ? "opacity-100" : "opacity-0")}
          />
        ))}
        <span aria-hidden="true" className="absolute top-[54%] right-0 left-0 h-px bg-lime" />
        <span aria-hidden="true" className="absolute top-[54%] right-0 h-4 w-[45%] bg-lime" />
        {current ? (
          <p className="absolute bottom-6 left-6 bg-ink/75 px-2 py-1 font-plex text-label text-white uppercase" aria-live="polite">
            {current.title} — {current.category} ({current.year})
          </p>
        ) : null}
      </div>
    </section>
  );
}
