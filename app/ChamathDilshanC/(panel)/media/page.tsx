/**
 * @file page.tsx
 * @description Media library (upload, search, sort, grid or list, details) and
 * the storage inventory with its guarded cleanup workflow.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-04
 */
"use client";

import { IconLayoutGrid, IconList, IconRefresh } from "@tabler/icons-react";
import { useState } from "react";
import useSWR from "swr";
import { Dropzone, MediaGrid, MediaThumb, mediaFolder, useMedia } from "@/components/admin/media";
import { MediaCleanup } from "@/components/admin/media-cleanup";
import { MediaDetails } from "@/components/admin/media-details";
import { Button, EmptyState, ErrorBanner, IconButton, Input, Notice, PageHeader, Select, Spinner, timeAgo } from "@/components/admin/ui";
import { adminFetch, errorMessage, type MediaOrganizeOut, type MediaOut, type Overview } from "@/lib/admin/api";
import { libraryName, matchesQuery, SORT_OPTIONS, sortBy, type SortKey } from "@/lib/admin/inventory";
import { formatBytes } from "@/lib/admin/upload";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "library", label: "Library" },
  { id: "storage", label: "Storage and cleanup" },
] as const;

function Library() {
  const { data, error, isLoading, mutate } = useMedia();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | "image" | "video">("all");
  const [folder, setFolder] = useState("all");
  const [sort, setSort] = useState<SortKey>("newest");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<MediaOut | null>(null);

  const folders = [...new Set((data ?? []).map((item) => mediaFolder(item.publicId)))].sort();
  const items = sortBy(
    (data ?? []).filter(
      (item) => (kind === "all" || item.kind === kind) && (folder === "all" || mediaFolder(item.publicId) === folder) && matchesQuery(query, libraryName(item), item.publicId, item.alt),
    ),
    sort,
    (item) => ({ bytes: item.bytes, createdAt: item.createdAt, name: libraryName(item) }),
  );
  const total = (data ?? []).reduce((sum, item) => sum + item.bytes, 0);

  return (
    <>
      <Dropzone onUploaded={() => void mutate()} />
      <div className="flex flex-wrap items-center gap-2">
        <Input type="search" aria-label="Search the library" placeholder="Search name or alt text" className="max-w-70" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Select label="File type" value={kind} onChange={(v) => setKind(v as typeof kind)} options={[{ value: "all", label: "Images and videos" }, { value: "image", label: "Images" }, { value: "video", label: "Videos" }]} className="max-w-48" />
        {folders.length > 0 && <Select label="Folder" value={folder} onChange={setFolder} options={[{ value: "all", label: "All folders" }, ...folders.map((value) => ({ value, label: value }))]} className="max-w-70" />}
        <Select label="Sort order" value={sort} onChange={(v) => setSort(v as SortKey)} options={SORT_OPTIONS} className="max-w-44" />
        <div className="ml-auto flex gap-1">
          <IconButton label="Grid view" aria-pressed={view === "grid"} className={cn(view === "grid" && "bg-black-a10")} onClick={() => setView("grid")}>
            <IconLayoutGrid className="size-4" />
          </IconButton>
          <IconButton label="List view" aria-pressed={view === "list"} className={cn(view === "list" && "bg-black-a10")} onClick={() => setView("list")}>
            <IconList className="size-4" />
          </IconButton>
        </div>
      </div>
      {data && (
        <p role="status" className="text-[12.5px] text-black-a60">
          {items.length} of {data.length} file{data.length === 1 ? "" : "s"} · {formatBytes(total)} in total
        </p>
      )}
      {error && <ErrorBanner>{errorMessage(error)}</ErrorBanner>}
      {isLoading && <Spinner />}
      {data && items.length === 0 && <EmptyState title="No files" description={data.length ? "Nothing matches these filters." : "Drop images or videos above to upload them."} />}
      {items.length > 0 && view === "grid" && <MediaGrid items={items} onPick={setSelected} columns="grid-cols-2 m:grid-cols-3 l:grid-cols-5" />}
      {items.length > 0 && view === "list" && (
        <ul className="divide-y divide-black-a10 overflow-hidden rounded-[8px] bg-white-token ring-1 ring-black-a10">
          {items.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => setSelected(item)} className="flex w-full cursor-pointer items-center gap-3 px-3 py-2 text-left hover:bg-neutral-50">
                <MediaThumb url={item.url} kind={item.kind} alt="" className="h-11 w-15 flex-none rounded-[4px]" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium">{libraryName(item)}</span>
                  <span className="block truncate text-[12px] text-black-a60">{mediaFolder(item.publicId)}</span>
                </span>
                <span className="hidden flex-none text-right text-[12px] text-black-a60 m:block">
                  {item.format.toUpperCase()}
                  {item.width && item.height ? ` · ${item.width}×${item.height}` : ""} · {formatBytes(item.bytes)}
                  <br />
                  {timeAgo(item.createdAt)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {selected && <MediaDetails key={selected.id} item={selected} onClose={() => setSelected(null)} onChanged={() => void mutate()} />}
    </>
  );
}

export default function MediaPage() {
  const { mutate } = useMedia();
  const { data: overview } = useSWR<Overview>("/api/admin/overview");
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("library");
  const [organizing, setOrganizing] = useState(false);

  const organize = async () => {
    setOrganizing(true);
    try {
      const result = await adminFetch<MediaOrganizeOut>("/api/admin/media/organize", { method: "POST" });
      await mutate();
      toast.success("Cloudinary folders organized", { description: `${result.moved} moved · ${result.shared} shared · ${result.failed.length} failed` });
      if (result.failed.length) toast.error("Some files were not moved", { description: result.failed.join(" · ") });
    } catch (err) {
      toast.error("Could not organize folders", { description: errorMessage(err) });
    } finally {
      setOrganizing(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Media"
        description="Images and videos on Cloudinary. They are resized, compressed and converted when the site shows them; originals are kept."
        actions={
          <Button loading={organizing} icon={<IconRefresh className="size-4" />} onClick={() => void organize()}>
            Organize folders
          </Button>
        }
      />
      {overview && !overview.mediaConfigured && <Notice>Cloudinary is not configured on the API, so uploads are disabled.</Notice>}
      <div role="tablist" aria-label="Media views" className="flex gap-1.5">
        {TABS.map((entry) => (
          <Button key={entry.id} id={`tab-${entry.id}`} role="tab" aria-selected={tab === entry.id} aria-controls="media-panel" size="sm" variant={tab === entry.id ? "primary" : "ghost"} onClick={() => setTab(entry.id)}>
            {entry.label}
          </Button>
        ))}
      </div>
      <div id="media-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="flex flex-col gap-6">
        {tab === "library" ? <Library /> : <MediaCleanup />}
      </div>
    </>
  );
}
