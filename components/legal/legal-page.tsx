/**
 * @file legal-page.tsx
 * @description Legal document layout (reference "Legal"): white ground,
 * large title, grey uppercase intro, updated date, hairline, then sections
 * with large headings, readable body text and uppercase bullets.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { LegalDocument } from "@/content/contracts";
import { formatDate } from "@/lib/format";

/** Stable id from a heading ("What is processed" → "what-is-processed"). */
const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function LegalPage({ document, updated }: { document: LegalDocument; updated: string }) {
  return (
    <article className="bg-white pb-24 text-ink">
      <header className="px-6 pt-32 pb-20 m:px-20 m:pt-[9.5rem]">
        <h1 className="text-[clamp(2.75rem,1.7rem+4vw,4.375rem)] leading-none font-bold tracking-[-0.06em] uppercase">{document.title}</h1>
        <p className="mt-6 max-w-[56rem] text-heading-3 font-bold text-steel uppercase">{document.intro}</p>
        <p className="mt-8 text-small font-semibold text-steel">
          {updated} <time dateTime={document.updatedAt}>{formatDate(document.updatedAt)}</time>
        </p>
      </header>
      <hr className="border-ink/15" />
      <div className="space-y-20 px-6 pt-20 m:px-20">
        {document.sections.map((section) => (
          <section key={section.title} aria-labelledby={`legal-${slugify(section.title)}`} className="max-w-[56rem]">
            <h2 id={`legal-${slugify(section.title)}`} className="text-heading-3 font-bold uppercase">
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-[1.25rem] leading-[1.3] font-medium tracking-[-0.03em] text-graphite [overflow-wrap:anywhere]">
                {paragraph}
              </p>
            ))}
            {section.bullets ? (
              <ul className="mt-6 list-disc space-y-3 pl-6 text-body font-bold text-graphite uppercase">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </article>
  );
}
