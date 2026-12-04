/**
 * @file floating-gallery.tsx
 * @description Home §3: project covers scattered over three columns at
 * different heights, each drifting at its own parallax speed, with a mono
 * "TITLE (YEAR)" caption. Each frame links to its case study.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import { cardImage } from "@/lib/media";
import Link from "next/link";
import type { Project } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { Parallax } from "@/components/motion/parallax";
import { vars } from "@/lib/style";
import { cn } from "@/lib/utils";

/**
 * Desktop placement in percent of the container (left, top, width) plus the
 * frame's aspect ratio and parallax travel. Measured from the reference's
 * 1440px layout; phones fall back to a staggered two-column flow.
 */
const FRAMES = [
  { left: 73.6, top: 0, width: 23.6, aspect: "aspect-[2/3]", speed: -160 },
  { left: 34.2, top: 12, width: 23.6, aspect: "aspect-[3/4]", speed: -60 },
  { left: 2.7, top: 22, width: 16, aspect: "aspect-[9/16]", speed: -220 },
  { left: 75.8, top: 47, width: 21, aspect: "aspect-[3/4]", speed: -120 },
  { left: 38.9, top: 55, width: 22, aspect: "aspect-[9/14]", speed: -40 },
  { left: 2.2, top: 66, width: 22, aspect: "aspect-[9/16]", speed: -180 },
] as const;

export function FloatingGallery({ projects }: { projects: Project[] }) {
  return (
    <section aria-label="Project gallery" className="bg-ink px-6 pb-24 m:px-0 m:pb-0">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 m:relative m:block m:aspect-[1440/1760]">
        {projects.slice(0, FRAMES.length).map((project, index) => {
          const frame = FRAMES[index]!;
          return (
            <li
              key={project.slug}
              className={cn("m:absolute m:top-(--gy) m:left-(--gx) m:w-(--gw)", index % 2 === 1 && "max-m:mt-16")}
              style={vars({ "--gx": `${frame.left}%`, "--gy": `${frame.top}%`, "--gw": `${frame.width}%` })}
            >
              <Parallax speed={frame.speed}>
                <Link href={`/work/${project.slug}`} className="group block">
                  <MediaImage
                    asset={cardImage(project)}
                    alt=""
                    sizes="(min-width: 810px) 24vw, 50vw"
                    frameClassName={cn(frame.aspect, "w-full bg-graphite")}
                    className="transition-[filter,scale] duration-700 ease-editorial group-hover:scale-[1.03] group-hover:[filter:grayscale(0)_contrast(1)]"
                  />
                  <span className="mt-3 block font-plex text-[0.6875rem] text-fog/80 uppercase">
                    {project.title} ({project.year})
                  </span>
                </Link>
              </Parallax>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
