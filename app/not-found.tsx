/**
 * @file not-found.tsx
 * @description 404 page (reference "404"): fog ground with grain, a giant pale
 * "404" drifting horizontally behind a centred headline with an inverted
 * chip, a subline and the lime "Take me home" action. Rendered for unknown
 * URLs and for notFound() in any route, inside the public header/footer.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-03
 */
import type { Metadata } from "next";
import { PublicChrome } from "@/components/layout/public-chrome";
import { Marquee } from "@/components/motion/marquee";
import { HighlightLink } from "@/components/ui/highlight-link";

export const metadata: Metadata = {
  title: "Page not found",
  // No robots field: Next.js already emits noindex for not-found responses,
  // and a second tag would conflict.
};

export default function NotFound() {
  return (
    <PublicChrome>
      <section aria-labelledby="not-found-title" className="tex-grain relative grid min-h-[100svh] place-items-center overflow-hidden bg-fog px-6 py-28 text-ink [--grain-opacity:0.9]">
        <Marquee duration={36} className="absolute inset-x-0 top-1/2 -translate-y-1/2">
          {Array.from({ length: 3 }, (_, index) => (
            <span key={index} aria-hidden="true" className="pr-[0.25em] text-[clamp(14rem,8rem+28vw,32rem)] leading-[0.8] font-bold tracking-[-0.06em] text-ink/10">
              404
            </span>
          ))}
        </Marquee>
        <div className="relative z-[1] text-center">
          <h1 id="not-found-title" className="text-[clamp(2.5rem,1.6rem+3.6vw,4.375rem)] leading-[0.95] font-bold tracking-[-0.06em] uppercase">
            Expected 200
            <br />
            Got <span className="bg-ink px-1 text-fog">404</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[22rem] text-[1.5rem] leading-[1.05] font-semibold tracking-[-0.05em] uppercase">
            This route was never deployed. Let’s get you back on the main branch.
          </p>
          <HighlightLink href="/" label="Take me home" className="mt-12" />
        </div>
      </section>
    </PublicChrome>
  );
}
