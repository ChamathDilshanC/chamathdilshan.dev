/**
 * @file experience-list.tsx
 * @description Experience as index rows: company, location and any protected
 * documents on the left, each role with its type and date range on the right.
 * Data comes from the owner's experience records unchanged.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { ExperienceEntry, InterfaceText } from "@/content/contracts";
import { ProtectedDocuments } from "@/components/about/protected-documents";
import { ArrowUpRight } from "@/components/ui/icons";
import { formatMonthYear } from "@/lib/format";

interface ExperienceListProps {
  text: InterfaceText["about"];
  entries: ExperienceEntry[];
  /** The API's base address; documents are offered only when one is set. */
  apiUrl: string;
  watermark: string;
}

export function ExperienceList({ entries, apiUrl, watermark, text }: ExperienceListProps) {
  return (
    <ol className="border-t border-white/20">
      {entries.map((entry) => (
        <li key={entry.company} className="grid gap-6 border-b border-white/20 py-10 m:grid-cols-[minmax(0,45%)_1fr]">
          <div>
            <h3 className="text-heading-2 font-bold uppercase">
              {entry.companyUrl ? (
                <a href={entry.companyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 hover:text-lime">
                  {entry.company}
                  <ArrowUpRight className="mt-[0.2em] size-[0.4em]" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                entry.company
              )}
            </h3>
            <p className="mt-2 font-plex text-label text-ash uppercase">{entry.location}</p>
            {apiUrl && entry.id !== undefined && entry.documents?.length ? (
              <div className="mt-5">
                <ProtectedDocuments apiUrl={apiUrl} experienceId={entry.id} company={entry.company} documents={entry.documents} watermark={watermark} text={text} />
              </div>
            ) : null}
          </div>
          <ul className="space-y-6 border-l-8 border-graphite pl-6">
            {entry.roles.map((role) => (
              <li key={`${role.title}-${role.start}`}>
                <p className="text-[1.5rem] leading-none font-bold tracking-[-0.05em] uppercase">{role.title}</p>
                <p className="mt-2 font-plex text-label text-fog/80 uppercase">
                  {role.employmentType} —{" "}
                  <time dateTime={role.start}>{formatMonthYear(role.start)}</time> {text.rangeJoiner}{" "}
                  {role.end ? <time dateTime={role.end}>{formatMonthYear(role.end)}</time> : text.present}
                </p>
                {role.summary ? <p className="mt-3 max-w-[36rem] text-body font-semibold [overflow-wrap:anywhere]">{role.summary}</p> : null}
                {role.highlights?.length ? (
                  <ul className="mt-3 font-plex text-label leading-[1.6] text-fog/80 uppercase">
                    {role.highlights.map((item) => (
                      <li key={item}>+ {item}</li>
                    ))}
                  </ul>
                ) : null}
                {role.skills?.length ? <p className="mt-3 font-plex text-label text-lime uppercase">{role.skills.join(" · ")}</p> : null}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
