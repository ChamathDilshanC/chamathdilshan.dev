/**
 * @file admin-inventory.test.ts
 * @description Library sorting, inventory filtering and backup manifests.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
import { describe, expect, it } from "vitest";

import { filterAssets, likelyDuplicates, parseManifest, sortBy, uncovered, type Asset, type CleanupPlan } from "../src/lib/admin/inventory";

const asset = (publicId: string, extra: Partial<Asset> = {}): Asset => ({
  publicId, kind: "image", format: "jpg", bytes: 10, width: 4, height: 3, ratio: "4:3", duration: null, createdAt: null,
  url: "", folder: "a", filename: publicId, namespace: "v2", mediaId: 1, usages: [], pages: [], shared: false, status: "unused", ...extra,
});

describe("inventory helpers", () => {
  const all = [asset("a/one", { bytes: 5 }), asset("a/two", { status: "in-use", pages: ["/about"] }), asset("a/three", { mediaId: null })];
  const none = { query: "", status: "all", folder: "all", kind: "all" } as const;

  it("filters by status, registration and page", () => {
    expect(filterAssets(all, { ...none, status: "in-use" })).toHaveLength(1);
    expect(filterAssets(all, { ...none, status: "unregistered" }).map((a) => a.publicId)).toEqual(["a/three"]);
    expect(filterAssets(all, { ...none, query: "/about" }).map((a) => a.publicId)).toEqual(["a/two"]);
  });

  it("filters by the site that shows a file and finds protected documents", () => {
    const sited = [asset("old", { site: "classic" }), asset("new", { site: "new" }), asset("doc", { deliveryType: "authenticated", site: "both" }), asset("older-api")];
    expect(filterAssets(sited, { ...none, site: "classic" }).map((a) => a.publicId)).toEqual(["old"]);
    expect(filterAssets(sited, { ...none, site: "protected" }).map((a) => a.publicId)).toEqual(["doc"]);
    // An API without the field reports no live use rather than failing.
    expect(filterAssets(sited, { ...none, site: "none" }).map((a) => a.publicId)).toEqual(["older-api"]);
    expect(filterAssets(sited, { ...none, site: "all" })).toHaveLength(4);
  });

  it("groups likely duplicates and ignores missing files", () => {
    expect(likelyDuplicates(all)).toEqual([["a/two", "a/three"]]);
    expect(likelyDuplicates([asset("x"), asset("y", { status: "missing" })])).toEqual([]);
  });

  it("sorts without changing the input", () => {
    const read = (a: Asset) => ({ bytes: a.bytes, createdAt: a.createdAt, name: a.publicId });
    expect(sortBy(all, "smallest", read)[0]?.publicId).toBe("a/one");
    expect(all[0]?.publicId).toBe("a/one");
    expect(sortBy(all, "name", read).map((a) => a.publicId)).toEqual(["a/one", "a/three", "a/two"]);
  });

  it("reads the backup script's manifest and finds gaps", () => {
    const entry = { publicId: "a/one", bytes: 5, sha256: "f".repeat(64) };
    expect(parseManifest(JSON.stringify([{ ...entry, file: "x", url: "y" }]))).toEqual([entry]);
    expect(() => parseManifest("{}")).toThrow();
    expect(() => parseManifest(JSON.stringify([{ ...entry, sha256: "short" }]))).toThrow();
    const plan: CleanupPlan = { items: [{ publicId: "a/one", kind: "image", bytes: 5, eligible: true, reasons: [] }, { publicId: "a/two", kind: "image", bytes: 10, eligible: false, reasons: [] }], eligible: 1, eligibleBytes: 5, deletionEnabled: true, token: "t", confirmation: "DELETE 1 ASSET" };
    expect(uncovered(plan, [entry])).toEqual([]);
    expect(uncovered(plan, [{ ...entry, bytes: 4 }])).toEqual(["a/one"]);
  });
});
