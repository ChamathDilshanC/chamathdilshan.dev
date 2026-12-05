/**
 * @file media-cleanup.tsx
 * @description Storage inventory and the guarded cleanup workflow: inventory,
 * selection, dry run with reasons, verified backup manifest, typed
 * confirmation, results and retry. The API enforces every rule again.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import { DownloadIcon, LockIcon, RefreshCwIcon } from "lucide-react";
import { useState } from "react";
import useSWR from "swr";
import { adminFetch, errorMessage } from "@/lib/admin/api";
import {
  filterAssets,
  likelyDuplicates,
  parseManifest,
  PLAN_LIMIT,
  SITE_LABELS,
  SORT_OPTIONS,
  sortBy,
  STATUS_LABELS,
  uncovered,
  type Asset,
  type AssetFilter,
  type BackupEntry,
  type CleanupOutcome,
  type CleanupPlan,
  type Inventory,
  type SortKey,
} from "@/lib/admin/inventory";
import { formatBytes } from "@/lib/admin/upload";
import { toast } from "@/lib/toast";
import { Stat } from "./stat";
import { Badge, Button, Card, Checkbox, EmptyState, ErrorBanner, Input, Notice, Select, Spinner, timeAgo } from "./ui";

const PAGE = 50;
const TONES = { "in-use": "success", draft: "warning", history: "neutral", unused: "neutral", missing: "warning" } as const;

function saveJson(name: string, data: unknown) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

export function MediaCleanup() {
  const { data, error, isLoading, isValidating, mutate } = useSWR<Inventory>("/api/admin/media/inventory", { revalidateOnFocus: false });
  const [filter, setFilter] = useState<AssetFilter>({ query: "", status: "all", folder: "all", kind: "all", site: "all" });
  const [sort, setSort] = useState<SortKey>("largest");
  const [duplicatesOnly, setDuplicatesOnly] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  if (error) return <ErrorBanner>{errorMessage(error)}</ErrorBanner>;
  if (isLoading || !data) return <Spinner label="Reading the inventory" />;

  const duplicates = likelyDuplicates(data.assets);
  const duplicated = new Set(duplicates.flat());
  const matches = sortBy(
    filterAssets(data.assets, filter).filter((a) => !duplicatesOnly || duplicated.has(a.publicId)),
    sort,
    (a) => ({ bytes: a.bytes, createdAt: a.createdAt, name: a.publicId }),
  );
  const visible = matches.slice(0, shown);
  const chosen = data.assets.filter((a) => selected.has(a.publicId));
  const folders = [...new Set(data.assets.map((a) => a.folder))].sort();

  const change = (next: Partial<AssetFilter>) => {
    setFilter({ ...filter, ...next });
    setShown(PAGE);
  };
  const toggle = (id: string) => {
    const next = new Set(selected);
    if (!next.delete(id)) next.add(id);
    setSelected(next);
  };
  const selectUnused = () => setSelected(new Set(matches.filter((a) => a.status === "unused").slice(0, PLAN_LIMIT).map((a) => a.publicId)));

  return (
    <div className="flex flex-col gap-5">
      {data.source === "database" && (
        <Notice>Cloudinary could not be listed, so this shows only files recorded in the database. Orphans cannot be detected and nothing can be deleted.</Notice>
      )}
      {data.truncated && <Notice>The account holds more files than one listing covers; this inventory is partial.</Notice>}

      <div className="grid grid-cols-2 gap-3 l:grid-cols-4">
        <Stat label="Files" value={data.totals.count.toLocaleString("en-US")} detail={formatBytes(data.totals.bytes)} />
        <Stat label="No reference" value={data.totals.unused.toLocaleString("en-US")} detail={formatBytes(data.totals.unusedBytes)} />
        <Stat label="Not in the library" value={data.totals.unregistered.toLocaleString("en-US")} detail="On Cloudinary only" />
        <Stat label="Missing" value={data.totals.missing.toLocaleString("en-US")} detail="Recorded, not on Cloudinary" />
      </div>

      {data.totals.legacy !== undefined && (
        <section aria-labelledby="migration-heading" className="flex flex-col gap-3">
          <div>
            <h2 id="migration-heading" className="font-geist text-[15px] font-semibold">
              Old site media
            </h2>
            <p className="text-[12.5px] text-black-a60">
              Files outside portfolio-v2 were uploaded for the old site. Files only the old site uses stay protected until it is retired on the API. {data.totals.protected ?? 0} protected document{data.totals.protected === 1 ? "" : "s"} included.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 l:grid-cols-4">
            <Stat label="Legacy files" value={data.totals.legacy.toLocaleString("en-US")} detail={formatBytes(data.totals.legacyBytes ?? 0)} />
            <Stat label="Legacy, shown on the new site" value={(data.totals.legacyNeeded ?? 0).toLocaleString("en-US")} detail="Keep, or re-upload as v2" />
            <Stat label="Old site only" value={(data.totals.classicOnly ?? 0).toLocaleString("en-US")} detail={formatBytes(data.totals.classicOnlyBytes ?? 0)} />
            <Stat label="Recoverable after launch" value={formatBytes(data.totals.recoverableBytes ?? 0)} detail="Estimate; each file is checked again" />
          </div>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <Input type="search" aria-label="Search the inventory" placeholder="Search name, page or use" className="max-w-70" value={filter.query} onChange={(e) => change({ query: e.target.value })} />
        <Select
          label="Status"
          value={filter.status}
          onChange={(status) => change({ status: status as AssetFilter["status"] })}
          options={[{ value: "all", label: "Any status" }, ...Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label })), { value: "unregistered", label: "Not in the library" }]}
          className="max-w-50"
        />
        <Select label="Folder" value={filter.folder} onChange={(folder) => change({ folder })} options={[{ value: "all", label: "All folders" }, ...folders.map((value) => ({ value, label: value || "root" }))]} className="max-w-70" />
        <Select
          label="Site"
          value={filter.site ?? "all"}
          onChange={(site) => change({ site: site as AssetFilter["site"] })}
          options={[{ value: "all", label: "Any site" }, ...Object.entries(SITE_LABELS).map(([value, label]) => ({ value, label })), { value: "protected", label: "Protected documents" }]}
          className="max-w-44"
        />
        <Select label="File type" value={filter.kind} onChange={(kind) => change({ kind: kind as AssetFilter["kind"] })} options={[{ value: "all", label: "Any type" }, { value: "image", label: "Images" }, { value: "video", label: "Videos" }, { value: "raw", label: "Other files" }]} className="max-w-40" />
        <Select label="Sort order" value={sort} onChange={(value) => setSort(value as SortKey)} options={SORT_OPTIONS} className="max-w-44" />
        <Checkbox checked={duplicatesOnly} onChange={setDuplicatesOnly} className="text-[12.5px]">
          Likely duplicates ({duplicates.length} group{duplicates.length === 1 ? "" : "s"})
        </Checkbox>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-black-a60">
        <span role="status">
          {matches.length} shown · {chosen.length} selected ({formatBytes(chosen.reduce((sum, a) => sum + a.bytes, 0))}) · read {timeAgo(data.generatedAt)}
        </span>
        <span className="ml-auto flex flex-wrap gap-2">
          <Button size="sm" onClick={selectUnused}>
            Select unreferenced
          </Button>
          {selected.size > 0 && (
            <Button size="sm" variant="ghost" onClick={() => setSelected(new Set())}>
              Clear
            </Button>
          )}
          <Button size="sm" icon={<DownloadIcon className="size-3.5" />} onClick={() => saveJson("cloudinary-inventory.json", data)}>
            Export inventory
          </Button>
          <Button size="sm" loading={isValidating} icon={<RefreshCwIcon className="size-3.5" />} onClick={() => void mutate()}>
            Refresh
          </Button>
        </span>
      </div>

      {visible.length === 0 ? (
        <EmptyState title="No matching files" />
      ) : (
        <ul className="divide-y divide-black-a10 overflow-hidden rounded-[8px] bg-white-token ring-1 ring-black-a10">
          {visible.map((asset) => (
            <AssetRow key={asset.publicId} asset={asset} checked={selected.has(asset.publicId)} onToggle={() => toggle(asset.publicId)} duplicate={duplicated.has(asset.publicId)} />
          ))}
        </ul>
      )}
      {matches.length > shown && (
        <Button className="w-fit self-center" onClick={() => setShown(shown + PAGE)}>
          Show more
        </Button>
      )}

      <Cleanup
        assets={chosen}
        disabled={data.source !== "cloudinary"}
        onDone={() => {
          setSelected(new Set());
          void mutate();
        }}
      />
    </div>
  );
}

function AssetRow({ asset, checked, onToggle, duplicate }: { asset: Asset; checked: boolean; onToggle: () => void; duplicate: boolean }) {
  const facts = [asset.format.toUpperCase(), asset.width && asset.height ? `${asset.width}×${asset.height}` : null, asset.ratio, formatBytes(asset.bytes), asset.duration ? `${asset.duration.toFixed(1)} s` : null, asset.createdAt ? asset.createdAt.slice(0, 10) : null];
  return (
    <li className="flex items-start gap-3 px-4 py-3">
      <Checkbox checked={checked} onChange={onToggle} label={`Select ${asset.publicId}`} />
      <div className="min-w-0 flex-1">
        {asset.url ? (
          <a href={asset.url} target="_blank" rel="noreferrer" className="block truncate text-[13px] font-medium hover:underline">
            {asset.publicId}
          </a>
        ) : (
          <span className="block truncate text-[13px] font-medium">{asset.publicId}</span>
        )}
        <p className="text-[12px] text-black-a60">{facts.filter(Boolean).join(" · ")}</p>
        {asset.usages.length > 0 && (
          <details className="text-[12px] text-black-a60">
            <summary className="cursor-pointer">
              {asset.usages.length} reference{asset.usages.length === 1 ? "" : "s"}
              {asset.pages.length ? ` · ${asset.pages.join(", ")}` : ""}
            </summary>
            <ul className="mt-1 list-disc pl-5">
              {asset.usages.map((u) => (
                <li key={`${u.where}-${u.state}`}>
                  {u.label}
                  {u.site === "classic" ? " · old site" : u.site === "new" ? " · new site" : ""}
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
      <div className="flex flex-none flex-wrap justify-end gap-1">
        {asset.deliveryType === "authenticated" && (
          <Badge>
            <LockIcon aria-hidden className="mr-1 inline size-3" />
            Protected
          </Badge>
        )}
        {asset.site === "classic" && <Badge>Old site only</Badge>}
        {asset.shared && <Badge>Shared</Badge>}
        {duplicate && <Badge tone="warning">Duplicate?</Badge>}
        {asset.namespace !== "v2" && <Badge>{asset.namespace === "legacy" ? "Legacy" : "External"}</Badge>}
        <Badge tone={TONES[asset.status]}>{STATUS_LABELS[asset.status]}</Badge>
      </div>
    </li>
  );
}

function Cleanup({ assets, disabled, onDone }: { assets: Asset[]; disabled: boolean; onDone: () => void }) {
  const [includeHistory, setIncludeHistory] = useState(false);
  const [plan, setPlan] = useState<CleanupPlan | null>(null);
  const [backup, setBackup] = useState<BackupEntry[] | null>(null);
  const [phrase, setPhrase] = useState("");
  const [outcome, setOutcome] = useState<CleanupOutcome | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [busy, setBusy] = useState<"plan" | "execute" | null>(null);

  const dryRun = async (publicIds: string[]) => {
    setBusy("plan");
    setProblem(null);
    setOutcome(null);
    setBackup(null);
    setPhrase("");
    try {
      setPlan(await adminFetch<CleanupPlan>("/api/admin/media/cleanup/plan", { method: "POST", body: { publicIds, includeHistory } }));
    } catch (err) {
      setPlan(null);
      setProblem(errorMessage(err));
    } finally {
      setBusy(null);
    }
  };

  const execute = async () => {
    if (!plan?.token || !backup) return;
    setBusy("execute");
    setProblem(null);
    try {
      const result = await adminFetch<CleanupOutcome>("/api/admin/media/cleanup/execute", { method: "POST", body: { token: plan.token, confirmation: phrase, backup } });
      setOutcome(result);
      setPlan(null);
      toast.success(`${result.deleted} deleted · ${formatBytes(result.freedBytes)} freed`);
      onDone();
    } catch (err) {
      setProblem(errorMessage(err));
    } finally {
      setBusy(null);
    }
  };

  const readManifest = async (file: File | undefined) => {
    if (!file) return;
    try {
      setBackup(parseManifest(await file.text()));
      setProblem(null);
    } catch (err) {
      setBackup(null);
      setProblem(errorMessage(err));
    }
  };

  const eligible = plan ? plan.items.filter((i) => i.eligible) : [];
  const missing = plan && backup ? uncovered(plan, backup) : [];
  const failed = outcome?.results.filter((r) => r.status === "failed") ?? [];

  return (
    <Card title="Clean up selected files">
      <div className="flex flex-col gap-4 text-[13px] leading-[1.55]">
        <p className="text-black-a60">
          Deletion is permanent. Files used by live pages, drafts or other applications, protected prefixes and uploads from the last day are always refused. Files only the old site uses are refused until it is retired on the API.
        </p>
        <Checkbox checked={includeHistory} onChange={(checked) => { setIncludeHistory(checked); setPlan(null); }}>
          Also allow files that only earlier section versions use (restoring those versions would lose the image)
        </Checkbox>
        <Button className="w-fit" disabled={disabled || assets.length === 0 || assets.length > PLAN_LIMIT} loading={busy === "plan"} onClick={() => void dryRun(assets.map((a) => a.publicId))}>
          Run a dry run on {assets.length} file{assets.length === 1 ? "" : "s"}
        </Button>
        {assets.length > PLAN_LIMIT && <p className="text-red-600">Select at most {PLAN_LIMIT} files per run.</p>}
        {problem && <ErrorBanner>{problem}</ErrorBanner>}

        {plan && (
          <div className="flex flex-col gap-3 border-t border-black-a10 pt-4">
            <p role="status" className="font-medium">
              {plan.eligible} of {plan.items.length} can be deleted ({formatBytes(plan.eligibleBytes)}). Nothing has been changed.
            </p>
            {plan.items.some((i) => !i.eligible) && (
              <ul className="flex flex-col gap-1 text-[12.5px] text-black-a60">
                {plan.items.filter((i) => !i.eligible).map((i) => (
                  <li key={i.publicId}>
                    <span className="font-medium text-black-token">{i.publicId}</span>: {i.reasons.join(" ")}
                  </li>
                ))}
              </ul>
            )}
            {eligible.length > 0 && (
              <>
                <ol className="list-decimal pl-5 text-black-a60">
                  <li>
                    Save the backup list, then on your computer run <code className="font-mono text-[12px]">python scripts/cloudinary_backup.py download cleanup-list.json backup/</code> in the backend project.
                  </li>
                  <li>
                    Check the copy with <code className="font-mono text-[12px]">python scripts/cloudinary_backup.py verify backup/</code> and keep the folder.
                  </li>
                  <li>
                    Load <code className="font-mono text-[12px]">backup/manifest.json</code> here.
                  </li>
                </ol>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm" icon={<DownloadIcon className="size-3.5" />} onClick={() => saveJson("cleanup-list.json", { assets: assets.filter((a) => eligible.some((i) => i.publicId === a.publicId)) })}>
                    Save backup list
                  </Button>
                  <label className="flex items-center gap-2 text-[12.5px]">
                    Backup manifest
                    <input type="file" accept="application/json,.json" onChange={(e) => void readManifest(e.target.files?.[0])} />
                  </label>
                </div>
                {backup && missing.length > 0 && <p className="text-red-600">The manifest does not cover {missing.length} file(s) with a matching size.</p>}
                {plan.deletionEnabled && plan.confirmation ? (
                  <div className="flex flex-wrap items-end gap-3">
                    <label className="flex flex-col gap-1.5">
                      <span>
                        Type <strong>{plan.confirmation}</strong> to confirm
                      </span>
                      <Input value={phrase} autoComplete="off" onChange={(e) => setPhrase(e.target.value)} className="w-70" />
                    </label>
                    <Button variant="primary" className="bg-red-600 hover:bg-red-700" loading={busy === "execute"} disabled={!backup || missing.length > 0 || phrase !== plan.confirmation} onClick={() => void execute()}>
                      Delete permanently
                    </Button>
                  </div>
                ) : (
                  <Notice>Deletion is switched off on the API (MEDIA_CLEANUP_ENABLED), so this stays a dry run.</Notice>
                )}
              </>
            )}
          </div>
        )}

        {outcome && (
          <div className="flex flex-col gap-2 border-t border-black-a10 pt-4">
            <p role="status" className="font-medium">
              {outcome.deleted} deleted, {outcome.results.length - outcome.deleted} not deleted.
            </p>
            <ul className="text-[12.5px] text-black-a60">
              {outcome.results.map((r) => (
                <li key={r.publicId}>
                  {r.publicId}: {r.status}
                  {r.reason ? `, ${r.reason}` : ""}
                </li>
              ))}
            </ul>
            {failed.length > 0 && (
              <Button size="sm" className="w-fit" loading={busy === "plan"} onClick={() => void dryRun(failed.map((r) => r.publicId))}>
                Plan again for the {failed.length} that failed
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
