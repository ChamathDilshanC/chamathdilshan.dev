/**
 * @file inventory.ts
 * @description Types and pure helpers for the media library and the cleanup
 * workflow: searching, sorting, spotting likely duplicates and reading the
 * backup manifest that scripts/cloudinary_backup.py writes.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
import type { MediaOut } from "./api";

export type AssetStatus = "in-use" | "draft" | "history" | "unused" | "missing";
/** new: v2 sections only; classic: the old site's sections only; both: shared content or both sites; none: no live use. */
export type AssetSite = "new" | "classic" | "both" | "none";

export type Asset = {
  publicId: string;
  kind: "image" | "video" | "raw";
  format: string;
  bytes: number;
  width: number | null;
  height: number | null;
  ratio: string | null;
  duration: number | null;
  createdAt: string | null;
  /** Empty for protected (authenticated) files, whose address is never sent. */
  url: string;
  /** Older APIs omit it; treat a missing value as "upload". */
  deliveryType?: "upload" | "authenticated";
  folder: string;
  filename: string;
  namespace: "v2" | "legacy" | "external";
  site?: AssetSite;
  tags?: string[];
  mediaId: number | null;
  usages: Array<{ where: string; label: string; state: "published" | "draft" | "history"; site?: "new" | "classic" | "both" }>;
  pages: string[];
  shared: boolean;
  status: AssetStatus;
};

export type Inventory = {
  source: "cloudinary" | "database";
  truncated: boolean;
  generatedAt: string;
  totals: {
    count: number;
    bytes: number;
    unused: number;
    unusedBytes: number;
    unregistered: number;
    missing: number;
    /** Protected experience documents. */
    protected?: number;
    /** Files outside portfolio-v2/, uploaded for the old site. */
    legacy?: number;
    legacyBytes?: number;
    /** Legacy files the new site still shows. */
    legacyNeeded?: number;
    classicOnly?: number;
    classicOnlyBytes?: number;
    /** Estimate of what retiring the old site frees. */
    recoverableBytes?: number;
  };
  assets: Asset[];
};

export type CleanupPlan = {
  items: Array<{ publicId: string; kind: string | null; bytes: number; eligible: boolean; reasons: string[] }>;
  eligible: number;
  eligibleBytes: number;
  deletionEnabled: boolean;
  token: string | null;
  confirmation: string | null;
};

export type CleanupOutcome = {
  results: Array<{ publicId: string; status: "deleted" | "skipped" | "failed"; reason: string }>;
  deleted: number;
  freedBytes: number;
};

/** The most assets one plan accepts, as on the API. */
export const PLAN_LIMIT = 100;

export const STATUS_LABELS: Record<AssetStatus, string> = {
  "in-use": "In use",
  draft: "In a draft",
  history: "History only",
  unused: "No reference",
  missing: "Missing",
};

export const SITE_LABELS: Record<AssetSite, string> = {
  new: "New site",
  classic: "Old site only",
  both: "Both sites",
  none: "No live use",
};

export type SortKey = "newest" | "oldest" | "largest" | "smallest" | "name";

export const SORT_OPTIONS: Array<{ value: SortKey; label: string }> = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "largest", label: "Largest first" },
  { value: "smallest", label: "Smallest first" },
  { value: "name", label: "Name" },
];

type Sortable = { bytes: number; createdAt: string | null; name: string };

/** Returns a sorted copy; items without a date sort as oldest. */
export function sortBy<T>(items: T[], key: SortKey, read: (item: T) => Sortable): T[] {
  const compare: Record<SortKey, (a: Sortable, b: Sortable) => number> = {
    newest: (a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""),
    oldest: (a, b) => (a.createdAt ?? "").localeCompare(b.createdAt ?? ""),
    largest: (a, b) => b.bytes - a.bytes,
    smallest: (a, b) => a.bytes - b.bytes,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  return [...items].sort((a, b) => compare[key](read(a), read(b)));
}

export const libraryName = (item: MediaOut) => item.originalFilename || (item.publicId.split("/").pop() ?? item.publicId);

export function matchesQuery(query: string, ...text: string[]): boolean {
  const wanted = query.trim().toLowerCase();
  return !wanted || text.join(" ").toLowerCase().includes(wanted);
}

export type AssetFilter = {
  query: string;
  status: AssetStatus | "all" | "unregistered";
  folder: string;
  kind: Asset["kind"] | "all";
  /** "protected" picks authenticated documents. */
  site?: AssetSite | "all" | "protected";
};

const siteOf = (a: Asset): AssetSite => a.site ?? "none";

export function filterAssets(assets: Asset[], filter: AssetFilter): Asset[] {
  return assets.filter(
    (a) =>
      matchesQuery(filter.query, a.publicId, ...a.pages, ...a.usages.map((u) => u.label)) &&
      (filter.status === "all" || (filter.status === "unregistered" ? a.mediaId === null : a.status === filter.status)) &&
      (filter.folder === "all" || a.folder === filter.folder) &&
      (filter.kind === "all" || a.kind === filter.kind) &&
      (!filter.site || filter.site === "all" || (filter.site === "protected" ? a.deliveryType === "authenticated" : siteOf(a) === filter.site)),
  );
}

/**
 * Likely duplicates: same kind, byte size and pixels. A hint to look, not proof,
 * since contents are not compared.
 *
 * @returns Groups of two or more public ids.
 */
export function likelyDuplicates(assets: Asset[]): string[][] {
  const groups = new Map<string, string[]>();
  for (const a of assets) {
    if (!a.bytes || a.status === "missing") continue;
    const key = `${a.kind}:${a.bytes}:${a.width}x${a.height}`;
    groups.set(key, [...(groups.get(key) ?? []), a.publicId]);
  }
  return [...groups.values()].filter((ids) => ids.length > 1);
}

export type BackupEntry = { publicId: string; bytes: number; sha256: string };

/**
 * @param text - Contents of a manifest.json from the backup script.
 * @returns The entries the cleanup step needs.
 * @throws Error when the file is not such a manifest.
 */
export function parseManifest(text: string): BackupEntry[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("The manifest is not valid JSON.");
  }
  if (!Array.isArray(data)) throw new Error("A manifest is a list of backed-up files.");
  return data.map((entry: unknown) => {
    const { publicId, bytes, sha256 } = (entry ?? {}) as Partial<BackupEntry>;
    if (typeof publicId !== "string" || typeof bytes !== "number" || typeof sha256 !== "string" || !/^[0-9a-f]{64}$/.test(sha256)) {
      throw new Error("Every entry needs publicId, bytes and a sha256 checksum.");
    }
    return { publicId, bytes, sha256 };
  });
}

/** Planned files that the manifest does not cover with a matching size. */
export function uncovered(plan: CleanupPlan, backup: BackupEntry[]): string[] {
  const sizes = new Map(backup.map((entry) => [entry.publicId, entry.bytes]));
  return plan.items.filter((item) => item.eligible && sizes.get(item.publicId) !== item.bytes).map((item) => item.publicId);
}
