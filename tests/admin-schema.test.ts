/**
 * @file admin-schema.test.ts
 * @description Admin brand-picker name suggestions. Kept from the former
 * toolbox test when the public Toolbox marquee it also covered was removed
 * with the previous public UI; the admin helper is unchanged.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import { describe, expect, it } from "vitest";
import { siblingValue } from "@/lib/admin/schema";

describe("brand picker name suggestions", () => {
  it("reads the name from the current Toolbox item instead of a different item", () => {
    const values = { items: [{ name: "Docker" }, { name: "Figma" }] };
    expect(siblingValue(values, "items.0.image", "name")).toBe("Docker");
    expect(siblingValue(values, "items.1.image", "name")).toBe("Figma");
    expect(siblingValue(values, "items.2.image", "name")).toBeUndefined();
  });

  it("still suggests top-level skill names", () => {
    expect(siblingValue({ name: "React" }, "icon", "name")).toBe("React");
  });
});
