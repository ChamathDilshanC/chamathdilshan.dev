/**
 * @file section-editor.tsx
 * @description Editorial workflow for one section: edit, save a draft, preview
 * it by device, publish, discard, and restore earlier versions into the draft.
 * Visitors only ever see published content.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import { IconDeviceFloppy, IconExternalLink, IconHistory, IconWorldUpload } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import useSWR from "swr";
import { AdminApiError, adminFetch, errorMessage, type FieldErrors, type Revision, type SectionDetail } from "@/lib/admin/api";
import { previewPath } from "@/lib/admin/pages";
import { withDefaults } from "@/lib/admin/schema";
import { changedFields, stable } from "@/lib/admin/sections";
import { toast } from "@/lib/toast";
import { PreviewButtons } from "./preview-buttons";
import { SchemaForm } from "./schema-form";
import { ADMIN } from "./shell";
import { Badge, Button, ButtonLink, Card, ConfirmDialog, Dialog, ErrorBanner, PageHeader, Spinner, timeAgo } from "./ui";

type Value = Record<string, unknown>;

/** Where a section of the current production site appears. */
function livePath(key: string): string {
  if (key === "page.projects") return "/projects";
  if (key === "page.blog") return "/blog";
  if (key === "page.contact") return "/contact";
  if (key === "page.about" || key.startsWith("about.")) return "/about";
  return "/";
}

const filled = (detail: SectionDetail, data: Value) => withDefaults(data, detail.schema, detail.schema) as Value;
const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

export function SectionEditor({ detail, onChange }: { detail: SectionDetail; onChange: (next: SectionDetail) => void }) {
  const path = `/api/admin/sections/${encodeURIComponent(detail.key)}`;
  const [value, setValue] = useState<Value>(() => filled(detail, detail.draft ?? detail.data));
  const [saved, setSaved] = useState<Value>(value);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [problem, setProblem] = useState<string | null>(null);
  const [busy, setBusy] = useState<"draft" | "publish" | "discard" | "restore" | null>(null);
  const [dialog, setDialog] = useState<"publish" | "discard" | "history" | null>(null);

  const dirty = stable(value) !== stable(saved);
  const hasDraft = detail.draft !== null;
  const draftPage = previewPath(detail.key);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  /** Runs one API action, adopting the returned section. Resolves to success. */
  const act = async (kind: NonNullable<typeof busy>, request: () => Promise<SectionDetail>, done: string) => {
    setBusy(kind);
    setProblem(null);
    try {
      const next = await request();
      const fresh = filled(next, next.draft ?? next.data);
      setValue(fresh);
      setSaved(fresh);
      setErrors({});
      setDialog(null);
      onChange(next);
      if (done) toast.success(done);
      return true;
    } catch (err) {
      if (err instanceof AdminApiError) setErrors(err.fieldErrors);
      setProblem(errorMessage(err));
      setDialog(null);
      toast.error("That did not work", { description: errorMessage(err) });
      return false;
    } finally {
      setBusy(null);
    }
  };

  const putDraft = () => adminFetch<SectionDetail>(`${path}/draft`, { method: "PUT", body: value });
  const saveDraft = () => act("draft", putDraft, "Draft saved");
  const publish = () =>
    act(
      "publish",
      async () => {
        if (dirty || !hasDraft) await putDraft();
        return adminFetch<SectionDetail>(`${path}/publish`, { method: "POST" });
      },
      "Published",
    );
  const discard = () => act("discard", () => adminFetch<SectionDetail>(`${path}/draft`, { method: "DELETE" }), "Draft discarded");
  const restore = (id: number) =>
    act("restore", () => adminFetch<SectionDetail>(`${path}/revisions/${id}/restore`, { method: "POST" }), "Version copied into the draft");

  const publishable = dirty || hasDraft;
  const changes = changedFields(value, filled(detail, detail.data), detail.schema);

  return (
    <form
      className="flex flex-col gap-6 pb-20"
      onSubmit={(event) => {
        event.preventDefault();
        void saveDraft();
      }}
    >
      <PageHeader
        back={{ href: `${ADMIN}/sections`, label: "Sections" }}
        title={detail.title}
        description={detail.description}
        actions={
          <>
            <Button icon={<IconHistory className="size-4" />} onClick={() => setDialog("history")}>
              History
            </Button>
            <ButtonLink href={draftPage ?? livePath(detail.key)} external icon={<IconExternalLink className="size-4" />}>
              View live
            </ButtonLink>
            <Button type="submit" disabled={!dirty} loading={busy === "draft"} icon={<IconDeviceFloppy className="size-4" />}>
              Save draft
            </Button>
            <Button variant="primary" disabled={!publishable || busy !== null} icon={<IconWorldUpload className="size-4" />} onClick={() => setDialog("publish")}>
              Publish
            </Button>
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[8px] bg-white-token px-4 py-3 text-[12.5px] ring-1 ring-black-a10">
        <p role="status" className="flex flex-wrap items-center gap-2">
          <Badge tone={dirty || hasDraft ? "warning" : "success"}>{dirty ? "Unsaved changes" : hasDraft ? "Draft waiting" : "Up to date"}</Badge>
          <span className="text-black-a60">
            {detail.updatedAt ? `Published ${timeAgo(detail.updatedAt)}` : "Showing default content"}
            {detail.draftUpdatedAt ? ` · draft saved ${timeAgo(detail.draftUpdatedAt)}` : ""}
          </span>
        </p>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {dirty && (
            <Button size="sm" variant="ghost" onClick={() => setValue(saved)}>
              Reset unsaved
            </Button>
          )}
          {hasDraft && (
            <Button size="sm" variant="ghost" onClick={() => setDialog("discard")}>
              Discard draft
            </Button>
          )}
          {draftPage ? (
            <PreviewButtons path={draftPage} prepare={dirty ? saveDraft : undefined} />
          ) : (
            <span className="text-black-a60">Draft preview is available for new-site sections.</span>
          )}
        </div>
      </div>

      {problem && <ErrorBanner>{problem}</ErrorBanner>}
      <Card>
        <SchemaForm schema={detail.schema} value={value} onChange={setValue} errors={errors} uploadFolder={`sections/${detail.key}`} />
      </Card>

      <Dialog
        open={dialog === "publish"}
        onClose={() => setDialog(null)}
        title="Publish this section?"
        size="sm"
        footer={
          <>
            <Button onClick={() => setDialog(null)}>Cancel</Button>
            <Button variant="primary" loading={busy === "publish"} onClick={() => void publish()}>
              Publish now
            </Button>
          </>
        }
      >
        <p className="text-[13.5px] leading-[1.55] text-black-a60">
          Visitors will see this version on their next visit. {changes.length ? `Changed: ${changes.join(", ")}.` : "It matches what is live."}
        </p>
      </Dialog>

      <ConfirmDialog
        open={dialog === "discard"}
        title="Discard the draft?"
        description="Unpublished changes are removed. The published section is not affected."
        confirmLabel="Discard"
        busy={busy === "discard"}
        onConfirm={() => void discard()}
        onClose={() => setDialog(null)}
      />

      <Dialog
        open={dialog === "history"}
        onClose={() => setDialog(null)}
        title="Version history"
        description="Restoring copies a version into the draft. Nothing goes live until you publish."
      >
        {dialog === "history" && <History path={path} detail={detail} dirty={dirty} busy={busy === "restore"} onRestore={(id) => void restore(id)} />}
      </Dialog>
    </form>
  );
}

function History({ path, detail, dirty, busy, onRestore }: { path: string; detail: SectionDetail; dirty: boolean; busy: boolean; onRestore: (id: number) => void }) {
  const { data, error, isLoading } = useSWR<Revision[]>(`${path}/revisions`, { revalidateOnFocus: false });
  if (error) return <ErrorBanner>{errorMessage(error)}</ErrorBanner>;
  if (isLoading || !data) return <Spinner />;
  if (data.length === 0) return <p className="text-[13px] text-black-a60">No versions yet. One is kept every time you publish.</p>;
  const live = filled(detail, detail.data);
  return (
    <div className="flex flex-col gap-3">
      {(dirty || detail.draft) && <p className="text-[12.5px] text-amber-600">Restoring replaces your current draft and unsaved edits.</p>}
      <ul className="divide-y divide-black-a10">
        {data.map((revision) => {
          const differs = changedFields(filled(detail, revision.data), live, detail.schema);
          return (
            <li key={revision.id} className="flex items-center gap-3 py-2.5 text-[13px]">
              <div className="min-w-0 flex-1">
                <p className="font-medium">{when(revision.createdAt)}</p>
                <p className="text-[12px] text-black-a60">
                  {revision.actor || "unknown"} · {differs.length ? `differs from live in ${differs.join(", ")}` : "same as live"}
                </p>
              </div>
              <Button size="sm" disabled={busy || differs.length === 0} onClick={() => onRestore(revision.id)}>
                Restore
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
