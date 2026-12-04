/**
 * @file testimonials-section.tsx
 * @description Home testimonials in the editorial language: heading and ruled
 * aside, one large quote at a time with the person and related project, and
 * square previous/next controls. Renders nothing until the owner has added a
 * visible quote in the CMS.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
import { cardImage } from "@/lib/media";
import type { HomeContent, Project } from "@/content/contracts";
import { TestimonialCarousel, type TestimonialSlide } from "./testimonial-carousel";

interface TestimonialsSectionProps {
  content: HomeContent["testimonials"];
  /** Used to resolve each quote's related project. */
  projects: Project[];
}

export function TestimonialsSection({ content, projects }: TestimonialsSectionProps) {
  const slides: TestimonialSlide[] = content.items
    .filter((item) => item.visible !== false && item.quote.trim() && item.name.trim())
    .map((item) => {
      const project = projects.find((candidate) => candidate.slug === item.projectSlug);
      return {
        quote: item.quote,
        name: item.name,
        title: [item.role, item.company].filter(Boolean).join(" — "),
        project: project ? { slug: project.slug, title: project.title, cover: cardImage(project) } : null,
      };
    });
  if (slides.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-title" className="bg-paper px-6 py-20 text-ink m:py-28">
      <h2 id="testimonials-title" className="text-display-l font-bold uppercase">
        {content.heading[0]} <span className="text-smoke">{content.heading[1]}</span>
      </h2>
      <p className="mt-4 flex items-center gap-4 font-plex text-label uppercase">
        <span aria-hidden="true" className="h-2 flex-1 bg-graphite" />
        <span>{content.aside}</span>
      </p>
      <TestimonialCarousel slides={slides} />
    </section>
  );
}
