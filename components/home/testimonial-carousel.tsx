/**
 * @file testimonial-carousel.tsx
 * @description Steps through testimonials. Client only. The first quote is
 * server-rendered; arrow keys and the buttons move between quotes, each change
 * is announced, and the entrance animation is dropped under reduced motion.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { MediaImage } from "@/components/media/media-image";
import { DoubleArrow } from "@/components/ui/icons";
import type { MediaAsset } from "@/content/contracts";

export interface TestimonialSlide {
  quote: string;
  name: string;
  /** Role and company, already joined; may be empty. */
  title: string;
  project: { slug: string; title: string; cover: MediaAsset } | null;
}

const control = "grid size-12 place-items-center bg-ink text-lime transition-colors hover:bg-lime hover:text-ink";

export function TestimonialCarousel({ slides }: { slides: TestimonialSlide[] }) {
  const [index, setIndex] = useState(0);
  // Only animate after the visitor moves, so the server-rendered quote never flashes.
  const [moved, setMoved] = useState(false);
  const slide = slides[index % slides.length];
  if (!slide) return null;

  const go = (step: number) => {
    setMoved(true);
    setIndex((current) => (current + step + slides.length) % slides.length);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
  };
  const many = slides.length > 1;

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Testimonials" onKeyDown={onKeyDown} className="mt-12 grid gap-10 m:grid-cols-[minmax(0,30%)_1fr]">
      <div className="order-last min-w-0 m:order-first">
        {slide.project ? (
          <Link href={`/work/${slide.project.slug}`} className="group block max-w-[22rem]">
            <MediaImage asset={slide.project.cover} alt="" sizes="(min-width: 810px) 22rem, 90vw" frameClassName="aspect-[4/5] w-full" />
            <span className="mt-3 block font-plex text-label uppercase group-hover:underline">{slide.project.title} — case study</span>
          </Link>
        ) : (
          <div aria-hidden="true" className="tex-barcode hidden h-40 max-w-[22rem] m:block" />
        )}
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-10">
        <figure key={index} aria-live="polite" aria-atomic="true" className={moved ? "enter [--enter-duration:0.7s]" : undefined}>
          <blockquote className="text-heading-1 font-bold break-words uppercase">“{slide.quote}”</blockquote>
          <figcaption className="mt-8 border-l-8 border-graphite pl-4">
            <span className="block text-[1.5rem] leading-none font-bold tracking-[-0.05em] uppercase">{slide.name}</span>
            {slide.title ? <span className="mt-2 block font-plex text-label text-steel uppercase">{slide.title}</span> : null}
          </figcaption>
        </figure>
        {many ? (
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Previous testimonial" onClick={() => go(-1)} className={control}>
              <DoubleArrow className="rotate-180" />
            </button>
            <button type="button" aria-label="Next testimonial" onClick={() => go(1)} className={control}>
              <DoubleArrow />
            </button>
            <p className="ml-3 font-plex text-label uppercase">
              {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
