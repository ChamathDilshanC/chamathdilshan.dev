/**
 * @file home-projects.test.ts
 * @description Unit tests for pickProjects: home sections show only the
 *              projects the owner chose, never other projects by default.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import { describe, expect, it } from "vitest";

import type { Project } from "../src/content/contracts";
import { pickProjects } from "../src/content/site";

const project = (slug: string) => ({ slug }) as Project;
const all = [project("a"), project("b"), project("c")];

describe("pickProjects", () => {
  it("returns nothing when no project is chosen, so the section keeps its own images", () => {
    expect(pickProjects(all, [], 6)).toEqual([]);
  });

  it("keeps the chosen order and skips slugs that are not published", () => {
    expect(pickProjects(all, ["c", "missing", "a"], 6).map((p) => p.slug)).toEqual(["c", "a"]);
  });

  it("never returns more than the section's spots", () => {
    expect(pickProjects(all, ["a", "b", "c"], 2).map((p) => p.slug)).toEqual(["a", "b"]);
  });
});
