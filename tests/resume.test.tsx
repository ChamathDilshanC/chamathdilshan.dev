/**
 * @file resume.test.tsx
 * @description The home page's experience and education section: month and
 * range labels, one row per role, grades as a point, the section rendered
 * from the bundled content, and the guard that stops media being dragged.
 *
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { blockMediaDrag } from "../src/components/layout/NoDrag";
import { educationRows, experienceRows, monthLabel, Resume } from "../src/components/sections/resume/Resume";

describe("monthLabel", () => {
  it.each([
    ["2026-01", "Jan 2026"],
    ["2023-12", "Dec 2023"],
    ["2026-13", "2026-13"],
    ["soon", "soon"],
  ])("%s → %s", (input, label) => {
    expect(monthLabel(input)).toBe(label);
  });
});

describe("rows", () => {
  it("lists every role with its company, range and points", () => {
    const rows = experienceRows(
      [
        {
          company: "Acme",
          companyUrl: null,
          location: "",
          roles: [
            { title: "Lead", employmentType: "Full-time", start: "2025-02", end: null, summary: " Owns delivery. ", highlights: ["Shipped", ""] },
            { title: "Engineer", employmentType: "Full-time", start: "2023-08", end: "2025-01" },
          ],
        },
      ],
      "Present",
    );
    expect(rows).toEqual([
      { period: "Feb 2025 – Present", title: "Lead", organisation: "Acme", points: ["Owns delivery.", "Shipped"] },
      { period: "Aug 2023 – Jan 2025", title: "Engineer", organisation: "Acme", points: [] },
    ]);
  });

  it("shows education grades as the record's point", () => {
    expect(
      educationRows([{ title: "GCE A/L", organisation: "School", period: "", detail: "Accounting B · Economics C", link: null }]),
    ).toEqual([{ period: "", title: "GCE A/L", organisation: "School", points: ["Accounting B · Economics C"] }]);
  });
});

describe("Resume", () => {
  it("renders experience and education from the bundled content", async () => {
    const element = await Resume();
    expect(element).not.toBeNull();
    const html = renderToStaticMarkup(element!);
    expect(html).toContain('id="experience"');
    expect(html).toContain("Software Engineering Intern");
    expect(html).toContain("Jan 2026 – Jun 2026");
    expect(html).toContain("Nov 2024 – Present");
    expect(html).toContain("Accounting B · Economics C · Business Studies C");
    expect(html.match(/class="resume__block"/g)).toHaveLength(2);
  });
});

describe("blockMediaDrag", () => {
  const drag = (closest: ((selector: string) => unknown) | undefined) => {
    const event = { target: closest ? { closest } : {}, preventDefault: vi.fn() };
    blockMediaDrag(event as unknown as DragEvent);
    return event.preventDefault;
  };

  it("cancels drags that start on media or links", () => {
    expect(drag(() => ({}))).toHaveBeenCalledOnce();
  });

  it("leaves other drags alone", () => {
    expect(drag(() => null)).not.toHaveBeenCalled();
    expect(drag(undefined)).not.toHaveBeenCalled();
  });
});
