/**
 * @file page.tsx
 * @description Project list: order, publish, feature, duplicate and archive.
 * Edits waiting to be published are marked.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-06
 */
"use client";

import {
  ArchiveIcon,
  ArchiveRestoreIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  CopyIcon,
  ExternalLinkIcon,
  PencilIcon,
  PlusIcon,
  SparklesIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";
import { toInput } from "@/components/admin/entity-editor";
import { MediaThumb } from "@/components/admin/media";
import { useVisibility } from "@/components/admin/visibility";
import { ADMIN } from "@/components/admin/shell";
import { Badge, ButtonLink, EmptyState, ErrorBanner, IconButton, PageHeader, Spinner, Switch, timeAgo } from "@/components/admin/ui";
import { adminFetch, errorMessage, type ProjectOut } from "@/lib/admin/api";
import { toast } from "@/lib/toast";

export default function ProjectsPage() {
  const { data, error, isLoading, mutate } = useSWR<ProjectOut[]>("/api/admin/projects");
  const [busy, setBusy] = useState<number | null>(null);
  const [showArchived, setShowArchived] = useState(false);
  const visibility = useVisibility("project", () => mutate());
  const visible = (data ?? []).filter((p) => Boolean(p.archived) === showArchived);
  const archivedCount = (data ?? []).filter((p) => p.archived).length;

  const reorder = async (index: number, by: number) => {
    const item = visible[index];
    const other = visible[index + by];
    if (!data || !item || !other) return;
    // Swap within the full list, so hidden projects keep their places.
    const next = data.map((p) => (p.id === item.id ? other : p.id === other.id ? item : p));
    try {
      await mutate(
        adminFetch<ProjectOut[]>("/api/admin/projects/reorder", { method: "POST", body: { ids: next.map((p) => p.id) } }),
        { optimisticData: next, rollbackOnError: true, revalidate: false },
      );
    } catch (err) {
      toast.error("Could not reorder", { description: errorMessage(err) });
    }
  };

  const update = async (project: ProjectOut, patch: Partial<ProjectOut>) => {
    setBusy(project.id);
    try {
      const saved = await adminFetch<ProjectOut>(`/api/admin/projects/${project.id}`, {
        method: "PUT",
        body: { ...toInput(project), ...patch },
      });
      await mutate((list) => list?.map((p) => (p.id === saved.id ? saved : p)), { revalidate: false });
    } catch (err) {
      toast.error("Not saved", { description: errorMessage(err) });
    } finally {
      setBusy(null);
    }
  };

  const duplicate = async (project: ProjectOut) => {
    setBusy(project.id);
    try {
      const copy = await adminFetch<ProjectOut>("/api/admin/projects", {
        method: "POST",
        body: { ...toInput(project), title: `${project.title} (copy)`.slice(0, 120), slug: null, published: false, featured: false, archived: false },
      });
      await mutate();
      toast.success("Duplicated as a draft", { description: copy.title });
    } catch (err) {
      toast.error("Not duplicated", { description: errorMessage(err) });
    } finally {
      setBusy(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Projects"
        description="Case studies on /work. New projects and edits stay private until you publish them. Featured ones also stack up in Selected Work on the home page, in this order; featuring, ordering and archiving apply at once."
        actions={
          <div className="flex flex-wrap gap-2"><ButtonLink href={`${ADMIN}/projects/studio`} variant="secondary" icon={<SparklesIcon className="size-4" />}>Import from GitHub</ButtonLink><ButtonLink href={`${ADMIN}/projects/new`} variant="primary" icon={<PlusIcon className="size-4" />}>New project</ButtonLink></div>
        }
      />
      {error && <ErrorBanner>{errorMessage(error)}</ErrorBanner>}
      {isLoading && <Spinner />}
      {data && data.length === 0 && (
        <EmptyState
          title="No projects yet"
          description="Import a repository or start from scratch. Images are optional: add a thumbnail, hero and gallery whenever you are ready."
          action={
            <div className="flex flex-wrap gap-2"><ButtonLink href={`${ADMIN}/projects/studio`} variant="secondary" icon={<SparklesIcon className="size-4" />}>Import from GitHub</ButtonLink><ButtonLink href={`${ADMIN}/projects/new`} variant="primary" icon={<PlusIcon className="size-4" />}>New project</ButtonLink></div>
          }
        />
      )}
      {data && archivedCount > 0 && (
        <Switch checked={showArchived} onChange={setShowArchived} label={`Show archived (${archivedCount})`} />
      )}
      {data && data.length > 0 && visible.length === 0 && <EmptyState title={showArchived ? "Nothing archived" : "Every project is archived"} />}
      {visible.length > 0 && (
        <ol className="overflow-hidden rounded-[8px] bg-white-token ring-1 ring-black-a10">
          {visible.map((project, i) => (
            <li key={project.id} className="flex flex-col gap-4 border-b border-black-a10 p-4 last:border-0 m:flex-row m:items-center">
              <Link href={`${ADMIN}/projects/${project.id}`} className="flex min-w-0 flex-1 items-center gap-4">
                <MediaThumb
                  url={project.thumbnail?.url ?? ""}
                  kind="image"
                  className="aspect-[16/10] w-28 flex-none rounded-[6px]"
                />
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-[14.5px] font-medium tracking-[-0.2px]">{project.title}</span>
                    {project.hero?.kind === "video" && <Badge>Video hero</Badge>}
                    {visibility.drafts.has(project.id) && <Badge tone="warning">Draft waiting</Badge>}
                  </span>
                  <span className="truncate text-[12.5px] text-black-a60">
                    {[project.category, project.year].filter(Boolean).join(" · ") || "No category"} · edited {timeAgo(project.updatedAt)}
                  </span>
                </span>
              </Link>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                {!project.archived && (
                  <>
                    <Switch
                      checked={project.published}
                      onChange={(published) => visibility.set(project.id, project.title, published)}
                      label={busy === project.id || visibility.busy === project.id ? "Saving…" : project.published ? "Published" : "Not published"}
                    />
                    <Switch checked={project.featured} onChange={(featured) => void update(project, { featured })} label="Featured" />
                  </>
                )}
                <div className="flex items-center">
                  <IconButton label="Move up" disabled={i === 0} onClick={() => reorder(i, -1)}>
                    <ArrowUpIcon className="size-4" />
                  </IconButton>
                  <IconButton label="Move down" disabled={i === visible.length - 1} onClick={() => reorder(i, 1)}>
                    <ArrowDownIcon className="size-4" />
                  </IconButton>
                  {project.published && (
                    <a
                      href={`/work/${project.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="View on site"
                      title="View on site"
                      className="inline-flex size-8 items-center justify-center rounded-[6px] text-black-a60 hover:bg-black-a10/60 hover:text-black-token"
                    >
                      <ExternalLinkIcon className="size-4" />
                    </a>
                  )}
                  <IconButton label="Duplicate" disabled={busy === project.id} onClick={() => void duplicate(project)}>
                    <CopyIcon className="size-4" />
                  </IconButton>
                  <IconButton label={project.archived ? "Restore from archive" : "Archive"} disabled={busy === project.id} onClick={() => void update(project, { archived: !project.archived, ...(project.archived ? {} : { published: false }) })}>
                    {project.archived ? <ArchiveRestoreIcon className="size-4" /> : <ArchiveIcon className="size-4" />}
                  </IconButton>
                  <Link
                    href={`${ADMIN}/projects/${project.id}`}
                    aria-label="Edit"
                    title="Edit"
                    className="inline-flex size-8 items-center justify-center rounded-[6px] text-black-a60 hover:bg-black-a10/60 hover:text-black-token"
                  >
                    <PencilIcon className="size-4" />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
      {visibility.dialog}
    </>
  );
}
