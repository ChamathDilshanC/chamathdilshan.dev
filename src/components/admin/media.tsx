/**
 * @file media.tsx
 * @description Admin media building blocks: thumbnails, the upload zone with
 * requirements, progress, cancel and retry, the library grid and the picker.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-05
 */
"use client";

import { CheckIcon, CloudUploadIcon, ImageIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import { useCallback, useRef, useState, type DragEvent } from "react";
import useSWR from "swr";
import { errorMessage, fetcher, type MediaOut } from "@/lib/admin/api";
import { acceptFor, checkMedia, formatOf, readFacts, type MediaSpec } from "@/lib/admin/media-specs";
import { ACCEPT, rejectReason, uploadToCloudinary } from "@/lib/admin/upload";
import { thumbnail } from "@/lib/media";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { MediaRequirements, useMediaSpec, useMediaSpecs, VIDEO_FALLBACK } from "./media-requirements";
import { Button, Dialog, EmptyState, Select, Spinner } from "./ui";

export type MediaKind = keyof typeof ACCEPT;

export function mediaFolder(publicId: string): string {
  const parts = publicId.split("/").filter(Boolean);
  parts.pop();
  return parts.join("/") || "root";
}

/* --- preview -------------------------------------------------------------- */

export function MediaThumb({
  url,
  kind,
  alt = "",
  className,
  width = 320,
}: {
  url: string;
  kind: "image" | "video";
  alt?: string;
  className?: string;
  width?: number;
}) {
  return (
    <span className={cn("relative block overflow-hidden bg-neutral-900", className)}>
      {url ? (
        <Image src={thumbnail(url, width)} alt={alt} fill unoptimized sizes={`${width}px`} className="object-cover" />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center text-white-a50">
          <ImageIcon className="size-6" />
        </span>
      )}
      {kind === "video" && (
        <span className="absolute bottom-1.5 left-1.5 flex size-6 items-center justify-center rounded-full bg-black/60 text-white">
          <PlayIcon fill="currentColor" className="size-3" />
        </span>
      )}
    </span>
  );
}

/* --- upload --------------------------------------------------------------- */

type Job = { id: string; file: File; kind: MediaKind; progress: number; error: string | null; controller: AbortController };

/** Videos dropped on an image-and-video field answer to the video requirements. */
function specFor(file: File, spec: MediaSpec | undefined): string | undefined {
  if (!spec) return undefined;
  return file.type.startsWith("video/") && !spec.kinds.includes("video") ? VIDEO_FALLBACK : spec.key;
}

export function useUploader(onUploaded: (items: MediaOut[]) => void, folder?: string, specKey?: string) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const { data: specs } = useMediaSpecs();

  const patch = useCallback((id: string, change: Partial<Job>) => setJobs((list) => list.map((j) => (j.id === id ? { ...j, ...change } : j))), []);
  const dismiss = useCallback((id: string) => setJobs((list) => list.filter((j) => j.id !== id)), []);

  const run = useCallback(
    async (job: Job): Promise<MediaOut | null> => {
      const chosen = specFor(
        job.file,
        specs?.find((spec) => spec.key === specKey),
      );
      try {
        const item = await uploadToCloudinary(job.file, (progress) => patch(job.id, { progress }), {
          folder,
          spec: chosen,
          signal: job.controller.signal,
        });
        dismiss(job.id);
        if (item.warnings?.length) toast.warning(`Uploaded with advice: ${job.file.name}`, { description: item.warnings.join(" ") });
        return item;
      } catch (err) {
        if (job.controller.signal.aborted) dismiss(job.id);
        else patch(job.id, { error: errorMessage(err), progress: 0 });
        return null;
      }
    },
    [dismiss, folder, patch, specKey, specs],
  );

  const upload = useCallback(
    async (files: File[], kind: MediaKind) => {
      const accepted: Job[] = [];
      for (const file of files) {
        const reason = rejectReason(file, kind);
        const spec = specs?.find((entry) => entry.key === specFor(file, specs.find((s) => s.key === specKey)));
        const problems = reason ? [reason] : spec ? checkMedia(spec, await readFacts(file)).errors : [];
        if (problems.length) toast.error(`Cannot upload ${file.name}`, { description: problems.join(" ") });
        else accepted.push({ id: `${file.name}-${file.size}-${crypto.randomUUID()}`, file, kind, progress: 0, error: null, controller: new AbortController() });
      }
      if (accepted.length === 0) return;
      setJobs((list) => [...list, ...accepted]);
      const done = (await Promise.all(accepted.map(run))).filter((item): item is MediaOut => item !== null);
      if (done.length) {
        toast.success(done.length === 1 ? "Uploaded" : `Uploaded ${done.length} files`);
        onUploaded(done);
      }
    },
    [onUploaded, run, specKey, specs],
  );

  const retry = useCallback(
    async (id: string) => {
      const job = jobs.find((j) => j.id === id);
      if (!job) return;
      const fresh = { ...job, error: null, progress: 0, controller: new AbortController() };
      patch(id, fresh);
      const item = await run(fresh);
      if (item) onUploaded([item]);
    },
    [jobs, onUploaded, patch, run],
  );

  const cancel = useCallback(
    (id: string) => {
      const job = jobs.find((j) => j.id === id);
      job?.controller.abort();
      dismiss(id);
    },
    [dismiss, jobs],
  );

  return { jobs, upload, retry, cancel };
}

export function Dropzone({
  kind = "any",
  multiple = true,
  onUploaded,
  compact,
  folder,
  spec: specKey,
}: {
  kind?: MediaKind;
  multiple?: boolean;
  onUploaded: (items: MediaOut[]) => void;
  compact?: boolean;
  folder?: string;
  /** Media requirements key for the field being filled. */
  spec?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const { jobs, upload, retry, cancel } = useUploader(onUploaded, folder, specKey);
  const spec = useMediaSpec(specKey);

  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    setOver(false);
    const files = Array.from(event.dataTransfer.files);
    void upload(multiple ? files : files.slice(0, 1), kind);
  };

  const what = kind === "image" ? "images" : kind === "video" ? "videos" : "images or videos";
  return (
    <div className="flex flex-col gap-2">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-[8px] border border-dashed text-center transition-colors",
          compact ? "px-4 py-5" : "px-6 py-10",
          over ? "border-black-token bg-neutral-50" : "border-black-a16 bg-white-token",
        )}
      >
        <CloudUploadIcon className="size-6 text-black-a60" />
        <p className="text-[13.5px] text-black-token">
          Drop {what} here or{" "}
          <button type="button" onClick={() => input.current?.click()} className="cursor-pointer font-medium underline underline-offset-2">
            browse
          </button>
        </p>
        <input
          ref={input}
          type="file"
          hidden
          accept={spec && kind !== "any" ? acceptFor(spec) : ACCEPT[kind]}
          multiple={multiple}
          onChange={(e) => {
            void upload(Array.from(e.target.files ?? []), kind);
            e.target.value = "";
          }}
        />
      </div>
      <MediaRequirements specKey={specKey} kind={kind} />
      {jobs.length > 0 && (
        <ul className="flex flex-col gap-1.5" aria-live="polite">
          {jobs.map((job) => (
            <li key={job.id} className="flex flex-wrap items-center gap-3 rounded-[6px] bg-neutral-50 px-3 py-2 text-[12.5px]">
              <span className="min-w-0 flex-1 truncate">{job.file.name}</span>
              {job.error ? (
                <>
                  <span className="w-full text-red-600">{job.error}</span>
                  <Button size="sm" onClick={() => void retry(job.id)}>
                    Retry
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => cancel(job.id)}>
                    Dismiss
                  </Button>
                </>
              ) : (
                <>
                  <progress className="h-1.5 w-28" max={1} value={job.progress} aria-label={`Uploading ${job.file.name}`} />
                  <span className="w-9 text-right text-black-a60 tabular-nums">{Math.round(job.progress * 100)}%</span>
                  <Button size="sm" variant="ghost" onClick={() => cancel(job.id)}>
                    Cancel
                  </Button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* --- library + picker ----------------------------------------------------- */

export function useMedia() {
  return useSWR<MediaOut[]>("/api/admin/media", fetcher);
}

export function MediaGrid({
  items,
  selected,
  onPick,
  columns = "grid-cols-2 m:grid-cols-4 l:grid-cols-5",
}: {
  items: MediaOut[];
  selected?: Set<number>;
  onPick: (item: MediaOut) => void;
  columns?: string;
}) {
  return (
    <ul className={cn("grid gap-3", columns)}>
      {items.map((item) => {
        const active = selected?.has(item.id);
        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onPick(item)}
              aria-pressed={selected ? active : undefined}
              className={cn(
                "group flex w-full cursor-pointer flex-col gap-1.5 rounded-[8px] p-1 text-left transition-colors",
                active ? "bg-black-token text-white-token" : "hover:bg-neutral-50",
              )}
            >
              <span className="relative block">
                <MediaThumb url={item.url} kind={item.kind} alt={item.alt} className="aspect-[4/3] w-full rounded-[6px]" />
                {active && (
                  <span className="absolute top-1.5 right-1.5 flex size-5.5 items-center justify-center rounded-full bg-white-token text-black-token">
                    <CheckIcon className="size-3.5" />
                  </span>
                )}
              </span>
              <span className={cn("truncate px-1 pb-0.5 text-[11.5px]", active ? "text-white-a85" : "text-black-a60")}>
                {item.originalFilename || item.publicId.split("/").pop()}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function MediaPicker({
  open,
  onClose,
  kind = "any",
  multiple = false,
  onSelect,
  title,
  folder,
  spec: specKey,
}: {
  open: boolean;
  onClose: () => void;
  kind?: MediaKind;
  multiple?: boolean;
  onSelect: (items: MediaOut[]) => void;
  title?: string;
  folder?: string;
  spec?: string;
}) {
  const spec = useMediaSpec(specKey);
  const { data, error, isLoading, mutate } = useMedia();
  const [selected, setSelected] = useState<Map<number, MediaOut>>(new Map());
  const [filter, setFilter] = useState<"all" | "image" | "video">("all");
  // A slot's files live in its own folder, but any library file may be reused.
  const [folderFilter, setFolderFilter] = useState(specKey ? "all" : (folder ?? "all"));

  const close = () => {
    setSelected(new Map());
    onClose();
  };
  const finish = (items: MediaOut[]) => {
    if (items.length === 0) return;
    onSelect(items);
    close();
  };

  /** Library files must meet the same mandatory rules as new uploads. */
  const allowed = (item: MediaOut) => {
    if (!spec || !spec.kinds.includes(item.kind)) return true;
    const report = checkMedia(spec, { ...item, format: item.format || formatOf(item.url) });
    if (report.errors.length) {
      toast.error("This file does not fit here", { description: report.errors.join(" ") });
      return false;
    }
    if (report.warnings.length) toast.warning("Check this choice", { description: report.warnings.join(" ") });
    return true;
  };

  const toggle = (item: MediaOut) => {
    if (!selected.has(item.id) && !allowed(item)) return;
    if (!multiple) return finish([item]);
    setSelected((current) => {
      const next = new Map(current);
      if (next.has(item.id)) next.delete(item.id);
      else next.set(item.id, item);
      return next;
    });
  };

  const folders = [...new Set((data ?? []).map((item) => mediaFolder(item.publicId)))].sort();
  const items = (data ?? []).filter(
    (item) =>
      (kind === "any" ? filter === "all" || item.kind === filter : item.kind === kind) &&
      (folderFilter === "all" || mediaFolder(item.publicId) === folderFilter),
  );

  if (!open) return null;

  return (
    <Dialog
      open={open}
      onClose={close}
      size="xl"
      title={title ?? (multiple ? "Choose files" : kind === "video" ? "Choose a video" : kind === "image" ? "Choose an image" : "Choose a file")}
      description="Upload new files or pick from the library."
      footer={
        multiple ? (
          <>
            <Button onClick={close}>Cancel</Button>
            <Button variant="primary" disabled={selected.size === 0} onClick={() => finish([...selected.values()])}>
              Add {selected.size || ""} selected
            </Button>
          </>
        ) : undefined
      }
    >
      <div className="flex flex-col gap-5">
        <Dropzone
          kind={kind}
          multiple={multiple}
          compact
          folder={folder}
          spec={specKey}
          onUploaded={(uploaded) => {
            void mutate();
            if (!multiple) finish(uploaded.slice(0, 1));
            else
              setSelected((current) => {
                const next = new Map(current);
                for (const item of uploaded) next.set(item.id, item);
                return next;
              });
          }}
        />
        {kind === "any" && (
          <div className="flex gap-1.5">
            {(["all", "image", "video"] as const).map((value) => (
              <Button key={value} size="sm" variant={filter === value ? "primary" : "ghost"} onClick={() => setFilter(value)}>
                {value === "all" ? "All" : value === "image" ? "Images" : "Videos"}
              </Button>
            ))}
          </div>
        )}
        {folders.length > 0 && (
          <Select
            label="Folder"
            value={folderFilter}
            onChange={setFolderFilter}
            options={[{ value: "all", label: "All folders" }, ...folders.map((value) => ({ value, label: value }))]}
            className="max-w-80"
          />
        )}
        {isLoading ? (
          <Spinner label="Loading library" />
        ) : error ? (
          <p className="text-[13px] text-red-600">{errorMessage(error)}</p>
        ) : items.length === 0 ? (
          <EmptyState title="Nothing here yet" description="Uploaded files appear here." />
        ) : (
          <MediaGrid items={items} selected={multiple ? new Set(selected.keys()) : undefined} onPick={toggle} />
        )}
      </div>
    </Dialog>
  );
}
