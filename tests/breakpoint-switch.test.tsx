/**
 * @file breakpoint-switch.test.tsx
 * @description Unit tests for BreakpointSwitch: the server renders every
 *              layout, so the first paint never depends on JavaScript.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { BreakpointSwitch } from "../src/components/framer/BreakpointSwitch";

describe("BreakpointSwitch", () => {
  it("server-renders all three layouts with their CSS visibility classes", () => {
    const html = renderToStaticMarkup(
      <BreakpointSwitch desktop={<p>desk</p>} tablet={<p>tab</p>} phone={<p>ph</p>} />,
    );
    expect(html.match(/data-breakpoint="/g)).toHaveLength(3);
    expect(html).toContain('class="ssr-variant hidden-1804j3v hidden-1qb745e" data-breakpoint="desktop"><p>desk</p>');
    expect(html).toContain('class="ssr-variant hidden-147ebue hidden-1qb745e" data-breakpoint="phone"><p>ph</p>');
    expect(html).toContain('class="ssr-variant hidden-1804j3v hidden-147ebue" data-breakpoint="tablet"><p>tab</p>');
  });
});
