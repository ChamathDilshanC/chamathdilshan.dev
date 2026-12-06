/**
 * @file Resume.tsx
 * @description Experience and education section of the home page,
 *              between Exhibition and About (CMS:
 *              Experience entries, About → Education). Hand-written, not part
 *              of the original template: one responsive markup whose layout
 *              per breakpoint lives in `runtime.css` (`.resume*`).
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */

import type { ExperienceEntry, RecordEntry } from "@/content/contracts";
import { getRepository } from "@/content/repositories";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * Formats a CMS month for display without touching time zones.
 *
 * @param value - "YYYY-MM".
 * @returns "Mon YYYY", or the input unchanged when it is not a month.
 * @example
 * monthLabel("2026-01"); // "Jan 2026"
 */
export function monthLabel(value: string): string {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  const month = match ? MONTHS[Number(match[2]) - 1] : undefined;
  return match && month ? `${month} ${match[1]}` : value;
}

/** One line of the experience list: a role at a company. */
export interface ResumeRow {
  /** "Jan 2026 – Jun 2026" or "Nov 2024 – Present". */
  period: string;
  title: string;
  organisation: string;
  points: string[];
}

/**
 * Flattens experience entries into display rows, one per role, in the API's
 * order (companies and roles newest first).
 *
 * @param entries - Experience entries from the repository.
 * @param present - Label for a role that has not ended ("Present").
 * @returns One row per role.
 * @example
 * experienceRows([{ company: "A", companyUrl: null, location: "", roles: [{ title: "Dev", employmentType: "Full-time", start: "2025-01", end: null }] }], "Present");
 * // [{ period: "Jan 2025 – Present", title: "Dev", organisation: "A", points: [] }]
 */
export function experienceRows(entries: ExperienceEntry[], present: string): ResumeRow[] {
  return entries.flatMap((entry) =>
    entry.roles.map((role) => ({
      period: `${monthLabel(role.start)} – ${role.end ? monthLabel(role.end) : present}`,
      title: role.title,
      organisation: entry.company,
      points: [role.summary ?? "", ...(role.highlights ?? [])].map((line) => line.trim()).filter(Boolean),
    })),
  );
}

/**
 * Turns education records into display rows.
 *
 * @param records - About → Education entries.
 * @returns One row per record; `detail` (grades, honours) becomes its point.
 * @example
 * educationRows([{ title: "GCE A/L", organisation: "School", period: "", detail: "Accounting B", link: null }]);
 * // [{ period: "", title: "GCE A/L", organisation: "School", points: ["Accounting B"] }]
 */
export function educationRows(records: RecordEntry[]): ResumeRow[] {
  return records.map((record) => ({
    period: record.period,
    title: record.title,
    organisation: record.organisation,
    points: record.detail.trim() ? [record.detail.trim()] : [],
  }));
}

/** One titled list (Experience or Education). */
function Block({ id, label, title, rows }: { id: string; label: string; title: string; rows: ResumeRow[] }): React.JSX.Element {
  return (
    <div className="resume__block">
      <div className="resume__head">
        <p className="resume__label">{label}</p>
        <h2 id={id} className="resume__title">
          {title}
        </h2>
        <p className="resume__count" aria-hidden="true">
          ({String(rows.length).padStart(2, "0")})
        </p>
      </div>
      <ol className="resume__list">
        {rows.map((row, index) => (
          <li key={`${row.title}-${index}`} className="resume__row">
            <p className="resume__period">{row.period}</p>
            <div className="resume__what">
              <h3 className="resume__role">{row.title}</h3>
              {row.organisation ? <p className="resume__org">{row.organisation}</p> : null}
            </div>
            {row.points.length > 0 ? (
              <ul className="resume__points">
                {row.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : (
              <div className="resume__points" />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Experience and education, just before the About block (server-rendered).
 *
 * Reads the published experience entries and About → Education from the
 * repository; each list is left out while empty, and the whole section
 * while both are. Headings come from the interface text (About →
 * experience / education). Static markup, no effects: nothing to reveal,
 * so nothing to reduce for reduced motion.
 *
 * @returns The section, or null when there is nothing to show.
 * @example
 * <Resume />
 */
export async function Resume(): Promise<React.JSX.Element | null> {
  const repository = getRepository();
  const [experience, about, text] = await Promise.all([
    repository.getExperience(),
    repository.getAboutContent(),
    repository.getInterfaceText(),
  ]);
  const jobs = experienceRows(experience, text.about.present);
  const schools = educationRows(about.education);
  if (jobs.length === 0 && schools.length === 0) return null;
  return (
    <section className="resume" id="experience" data-framer-name="Resume">
      {jobs.length > 0 ? <Block id="resume-experience" label="IDX/CV — 01" title={text.about.experience} rows={jobs} /> : null}
      {schools.length > 0 ? <Block id="resume-education" label="IDX/CV — 02" title={text.about.education} rows={schools} /> : null}
    </section>
  );
}
