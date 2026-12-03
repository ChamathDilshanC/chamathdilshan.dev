/**
 * @file statement-section.tsx
 * @description Home §2: a square monochrome photograph with a large
 * uppercase statement flowing around it (a float, as in the reference),
 * then the lime callout and a smaller uppercase paragraph.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { HomeContent } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { InView } from "@/components/motion/in-view";
import { Parallax } from "@/components/motion/parallax";
import { vars } from "@/lib/style";

export function StatementSection({ statement }: { statement: HomeContent["statement"] }) {
  return (
    <section aria-labelledby="statement-title" className="bg-ink px-6 pt-28 pb-24 text-fog m:px-[12.2%] m:pt-[10.5rem]">
      <div className="flow-root">
        <MediaImage
          asset={statement.image}
          sizes="(min-width: 810px) 38vw, 100vw"
          frameClassName="mb-4 aspect-square w-full m:float-left m:mr-3 m:mb-2 m:w-[47%]"
        />
        <Parallax speed={-60}>
          <h2 id="statement-title" className="text-gradient-fog text-display-m font-bold uppercase">
            {statement.lead} {statement.continuation}
          </h2>
        </Parallax>
      </div>
      <InView className="mt-12 max-w-[60rem] m:mt-16">
        <p className="inview-item text-display-m font-bold text-lime uppercase">{statement.callout}</p>
        <p className="inview-item mt-6 max-w-[40rem] text-lead font-semibold uppercase" style={vars({ "--i": 1 })}>
          {statement.body}
        </p>
      </InView>
    </section>
  );
}
