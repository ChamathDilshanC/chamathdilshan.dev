/**
 * @file admin-schema.test.ts
 * @description The admin's schema helpers: brand-picker name suggestions and
 * keeping stored values intact when a form fills in missing fields.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-04
 */
import { describe, expect, it } from "vitest";
import { siblingValue, withDefaults } from "@/lib/admin/schema";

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

describe("filling a form from a stored record", () => {
  const schema = {
    type: "object",
    properties: {
      title: { type: "string" },
      studioContent: { type: "object", additionalProperties: true },
      body: { anyOf: [{ type: "object", additionalProperties: true }, { type: "null" }], default: null },
      cover: { type: "object", properties: { url: { type: "string" }, alt: { type: "string", default: "" } } },
    },
  };

  it("keeps free-form objects exactly as stored", () => {
    const stored = { title: "A", studioContent: { headline: "H", features: ["x"] }, body: { type: "doc", content: [] }, cover: { url: "/a.png" } };
    expect(withDefaults(stored, schema, schema)).toEqual({ ...stored, cover: { url: "/a.png", alt: "" } });
  });

  it("still drops fields a model no longer has", () => {
    expect(withDefaults({ url: "/a.png", alt: "", gone: 1 }, schema.properties.cover, schema)).toEqual({ url: "/a.png", alt: "" });
  });
});
