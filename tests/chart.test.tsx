/**
 * @file chart.test.tsx
 * @description The trend chart: a zero baseline, one scale for both periods and
 * a comparison a reader can tell apart without colour.
 *
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Chart } from "../src/components/admin/charts/line-chart";

const render = (compare?: number[]) =>
  renderToStaticMarkup(
    <Chart data={[10, 20]} labels={["Day 1", "Day 2"]} name="Page views" compare={compare ? { name: "Previous period", data: compare } : undefined} />,
  );

describe("trend chart", () => {
  it("measures from zero", () => {
    // The lower of two values sits halfway up, not on the baseline.
    expect(render()).toContain("M0.000 116.000");
    expect(render()).toContain(">20<");
  });

  it("draws the previous period dashed, with a legend, on the same scale", () => {
    const out = render([40, 0]);
    expect(out).toContain('data-series="compare"');
    expect(out).toContain('stroke-dasharray="5 5"');
    expect(out).toContain("Previous period: 0.");
    // 40 is now the peak, so 10 drops to a quarter of the height.
    expect(out).toContain("M0.000 162.000");
    expect(out).toContain(">40<");
  });

  it("has no legend for a single series", () => {
    expect(render()).not.toContain("Previous period");
  });
});
