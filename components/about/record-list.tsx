/**
 * @file record-list.tsx
 * @description A ruled list of education entries or awards on the About page.
 * Renders nothing while the CMS has no entries.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import type { RecordEntry } from "@/content/contracts";

export function RecordList({ id, title, entries }: { id: string; title: string; entries: RecordEntry[] }) {
  if (entries.length === 0) return null;
  return (
    <section aria-labelledby={`${id}-heading`} className="bg-paper px-6 py-24 text-ink">
      <h2 id={`${id}-heading`} className="text-display-l font-bold uppercase">
        {title}
      </h2>
      <ul className="mt-12 border-t border-ink/15">
        {entries.map((entry) => (
          <li key={`${entry.title}-${entry.period}`} className="grid gap-3 border-b border-ink/15 py-8 m:grid-cols-[minmax(0,30%)_1fr]">
            <p className="font-plex text-label text-steel uppercase">{entry.period}</p>
            <div>
              <h3 className="text-heading-2 font-bold uppercase">
                {entry.link ? (
                  <a href={entry.link} target="_blank" rel="noreferrer" className="underline decoration-2 underline-offset-4">
                    {entry.title}
                  </a>
                ) : (
                  entry.title
                )}
              </h3>
              {entry.organisation ? <p className="mt-2 text-lead font-semibold uppercase">{entry.organisation}</p> : null}
              {entry.detail ? <p className="mt-3 max-w-[40rem] text-steel">{entry.detail}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
