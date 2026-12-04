/**
 * @file draft-editor.tsx
 * @description The editorial workflow shared by sections, projects, articles,
 * companies and skills: edit, save a draft, preview it by device, publish,
 * discard, unpublish and restore earlier versions into the draft. Visitors only
 * ever see published content.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import { IconDeviceFloppy, IconExternalLink, IconEyeOff, IconHistory, IconTrash, IconWorldUpload } from "@tabler/icons-react";
import { useState, type ReactNode } from "react";
import useSWR from "swr";
import { AdminApiError, adminFetch, errorMessage, type FieldErrors, type JsonSchemaRoot, type Revision } from "@/lib/admin/api";
import { withDefaults } from "@/lib/admin/schema";
import { changedFields, stable } from "@/lib/admin/sections";
import { useUnsavedGuard } from "@/lib/admin/unsaved";
import { toast } from "@/lib/toast";
import { PreviewButtons } from "./preview-buttons";
import { SchemaForm, type FieldGroup } from "./schema-form";
import { Badge, Button, ButtonLink, Card, ConfirmDialog, Dialog, ErrorBanner, PageHeader, Spinner, timeAgo } from "./ui";

type Value = Record<string, unknown>;

/** What the workflow needs to know about one item, whatever the API calls it. */
export type Versioned = {
  /** The content visitors see (or would see if the item were visible). */
  live: Value;
  /** Saved edits that are not published yet. */
  draft: Value | null;
  /** False when the item is hidden from the site; null when it has no such switch. */
  published: boolean | null;
  updatedAt: string | null;
  draftUpdatedAt: string | null;
};

type Props<Raw> = {
  /** Base address of the item: `{endpoint}/draft`, `/publish`, `/revisions`. */
  endpoint: string;
  schema: JsonSchemaRoot;
  /** The API's own representation of the item. */
  record: Raw;
  read: (record: Raw) => Versioned;
  /** Called with every record an action returns. */
  onRecord: (record: Raw) => void;
  /** Singular noun used in dialogs, e.g. "project". */
  noun: string;
  back: { href: string; label: string };
  title: (value: Value, state: Versioned) => ReactNode;
  description?: ReactNode;
  groups?: FieldGroup[];
  /** Top-level fields the form must not offer; publishing controls them. */
  hidden?: readonly string[];
  uploadFolder?: string;
  /** The route that shows this draft, or null when it cannot be previewed. */
  previewPath?: (value: Value) => string | null;
  previewUnavailable?: string;
  viewHref?: (state: Versioned) => string | null;
  /** Hiding the item from the site, for kinds that allow it. */
  canUnpublish?: boolean;
  onDelete?: () => Promise<void>;
  aside?: ReactNode;
};

const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

/** A copy of the schema without the named top-level fields. */
export function withoutFields(schema: JsonSchemaRoot, hidden: readonly string[]): JsonSchemaRoot {
  if (!hidden.length || !schema.properties) return schema;
  return { ...schema, properties: Object.fromEntries(Object.entries(schema.properties).filter(([key]) => !hidden.includes(key))) };
}

/** A copy of a value without the named top-level fields. */
export function omit(value: Value, hidden: readonly string[]): Value {
  return Object.fromEntries(Object.entries(value).filter(([key]) => !hidden.includes(key)));
}

type Busy = "draft" | "publish" | "discard" | "unpublish" | "restore" | "delete";

export function DraftEditor<Raw>({
  endpoint,
  schema,
  record,
  read,
  onRecord,
  noun,
  back,
  title,
  description,
  groups,
  hidden = [],
  uploadFolder,
  previewPath,
  previewUnavailable,
  viewHref,
  canUnpublish,
  onDelete,
  aside,
}: Props<Raw>) {
  const state = read(record);
  const formSchema = withoutFields(schema, hidden);
  const filled = (data: Value) => withDefaults(data, schema, schema) as Value;
  /** Only what the owner can edit, so visibility never counts as a content change. */
  const content = (data: Value) => omit(filled(data), hidden);

  const [value, setValue] = useState<Value>(() => filled(state.draft ?? state.live));
  const [saved, setSaved] = useState<Value>(value);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [problem, setProblem] = useState<string | null>(null);
  const [busy, setBusy] = useState<Busy | null>(null);
  const [dialog, setDialog] = useState<"publish" | "discard" | "unpublish" | "history" | "delete" | null>(null);

  const dirty = stable(value) !== stable(saved);
  const hasDraft = state.draft !== null;
  const isHidden = state.published === false;
  const publishable = dirty || hasDraft || isHidden;
  const changes = changedFields(omit(value, hidden), content(state.live), formSchema);
  useUnsavedGuard(dirty);

  const fail = (err: unknown) => {
    if (err instanceof AdminApiError) setErrors(err.fieldErrors);
    setProblem(errorMessage(err));
    setDialog(null);
    toast.error("That did not work", { description: errorMessage(err) });
  };

  /** Runs one API action, adopting the returned record. Resolves to success. */
  const act = async (kind: Busy, request: () => Promise<Raw>, done: string) => {
    setBusy(kind);
    setProblem(null);
    try {
      const next = await request();
      const after = read(next);
      const fresh = filled(after.draft ?? after.live);
      setValue(fresh);
      setSaved(fresh);
      setErrors({});
      setDialog(null);
      onRecord(next);
      if (done) toast.success(done);
      return true;
    } catch (err) {
      fail(err);
      return false;
    } finally {
      setBusy(null);
    }
  };

  const putDraft = () => adminFetch<Raw>(`${endpoint}/draft`, { method: "PUT", body: value });
  const saveDraft = () => act("draft", putDraft, "Draft saved");
  const publish = () =>
    act(
      "publish",
      async () => {
        if (dirty) {
          // Kept even if publishing is refused, so nothing typed is lost.
          const drafted = await putDraft();
          setSaved(value);
          onRecord(drafted);
        }
        return adminFetch<Raw>(`${endpoint}/publish`, { method: "POST" });
      },
      "Published",
    );
  const discard = () => act("discard", () => adminFetch<Raw>(`${endpoint}/draft`, { method: "DELETE" }), "Draft discarded");
  const unpublish = () => act("unpublish", () => adminFetch<Raw>(`${endpoint}/unpublish`, { method: "POST" }), "Removed from the site");
  const restore = (id: number) =>
    act("restore", () => adminFetch<Raw>(`${endpoint}/revisions/${id}/restore`, { method: "POST" }), "Version copied into the draft");

  const remove = async () => {
    if (!onDelete) return;
    setBusy("delete");
    try {
      setSaved(value); // deleting is deliberate; do not also warn about unsaved edits
      await onDelete();
    } catch (err) {
      fail(err);
      setBusy(null);
    }
  };

  const preview = previewPath?.(value) ?? null;
  const view = viewHref?.(state) ?? null;
  const [tone, status] = dirty
    ? (["warning", "Unsaved changes"] as const)
    : hasDraft
      ? (["warning", "Draft waiting"] as const)
      : isHidden
        ? (["neutral", "Not published"] as const)
        : (["success", "Up to date"] as const);

  const form = <SchemaForm schema={formSchema} value={value} onChange={setValue} errors={errors} groups={groups} uploadFolder={uploadFolder} />;

  return (
    <form
      className="flex flex-col gap-6 pb-20"
      onSubmit={(event) => {
        event.preventDefault();
        if (dirty) void saveDraft();
      }}
    >
      <PageHeader
        back={back}
        title={title(value, state)}
        description={description}
        actions={
          <>
            <Button icon={<IconHistory className="size-4" />} onClick={() => setDialog("history")}>
              History
            </Button>
            {view && (
              <ButtonLink href={view} external icon={<IconExternalLink className="size-4" />}>
                View live
              </ButtonLink>
            )}
            {onDelete && (
              <Button variant="danger" icon={<IconTrash className="size-4" />} onClick={() => setDialog("delete")}>
                Delete {noun}
              </Button>
            )}
            <Button type="submit" disabled={!dirty || busy !== null} loading={busy === "draft"} icon={<IconDeviceFloppy className="size-4" />}>
              Save draft
            </Button>
            <Button variant="primary" disabled={!publishable || busy !== null} icon={<IconWorldUpload className="size-4" />} onClick={() => setDialog("publish")}>
              Publish
            </Button>
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[8px] bg-white-token px-4 py-3 text-[12.5px] ring-1 ring-black-a10">
        <div role="status" className="flex min-w-0 flex-col gap-1">
          <p className="flex flex-wrap items-center gap-2">
            <Badge tone={tone}>{status}</Badge>
            <span className="text-black-a60">
              {state.updatedAt ? (
                <span title={when(state.updatedAt)}>
                  {isHidden ? "Last saved" : "Published version updated"} {timeAgo(state.updatedAt)}
                </span>
              ) : (
                "Showing default content"
              )}
              {state.draftUpdatedAt && <span title={when(state.draftUpdatedAt)}> · draft saved {timeAgo(state.draftUpdatedAt)}</span>}
            </span>
          </p>
          {(dirty || hasDraft) && changes.length > 0 && <p className="text-black-a60">Changed from the published version: {changes.join(", ")}.</p>}
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {dirty && (
            <Button size="sm" variant="ghost" onClick={() => setValue(saved)}>
              Reset unsaved
            </Button>
          )}
          {hasDraft && (
            <Button size="sm" variant="ghost" disabled={busy !== null} onClick={() => setDialog("discard")}>
              Discard draft
            </Button>
          )}
          {canUnpublish && state.published === true && (
            <Button size="sm" variant="ghost" disabled={busy !== null} icon={<IconEyeOff className="size-4" />} onClick={() => setDialog("unpublish")}>
              Unpublish
            </Button>
          )}
          {preview ? (
            <PreviewButtons path={preview} prepare={dirty ? saveDraft : undefined} />
          ) : (
            previewUnavailable && <span className="text-black-a60">{previewUnavailable}</span>
          )}
        </div>
      </div>

      {aside}
      {problem && <ErrorBanner>{problem}</ErrorBanner>}
      {groups ? form : <Card>{form}</Card>}

      <Dialog
        open={dialog === "publish"}
        onClose={() => setDialog(null)}
        title={`Publish this ${noun}?`}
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
          {isHidden ? `This puts the ${noun} on the site. ` : "Visitors will see this version on their next visit. "}
          {changes.length ? `Changed: ${changes.join(", ")}.` : "The content is the same as what is saved."}
        </p>
      </Dialog>

      <ConfirmDialog
        open={dialog === "discard"}
        title="Discard the draft?"
        description="Unpublished changes are removed. The published version is not affected."
        confirmLabel="Discard"
        busy={busy === "discard"}
        onConfirm={() => void discard()}
        onClose={() => setDialog(null)}
      />

      <ConfirmDialog
        open={dialog === "unpublish"}
        title={`Remove this ${noun} from the site?`}
        description="Visitors will no longer see it. The content, any draft and the version history are kept."
        confirmLabel="Unpublish"
        busy={busy === "unpublish"}
        onConfirm={() => void unpublish()}
        onClose={() => setDialog(null)}
      />

      {onDelete && (
        <ConfirmDialog
          open={dialog === "delete"}
          title={`Delete ${noun}?`}
          description="This removes it with its draft and history, and cannot be undone. Files on Cloudinary are kept in the media library."
          busy={busy === "delete"}
          onConfirm={() => void remove()}
          onClose={() => setDialog(null)}
        />
      )}

      <Dialog
        open={dialog === "history"}
        onClose={() => setDialog(null)}
        title="Version history"
        description="Restoring copies a version into the draft. Nothing goes live until you publish."
      >
        {dialog === "history" && (
          <History endpoint={endpoint} live={content(state.live)} read={content} schema={formSchema} replaces={dirty || hasDraft} busy={busy === "restore"} onRestore={(id) => void restore(id)} />
        )}
      </Dialog>
    </form>
  );
}

function History({
  endpoint,
  live,
  read,
  schema,
  replaces,
  busy,
  onRestore,
}: {
  endpoint: string;
  live: Value;
  read: (data: Value) => Value;
  schema: JsonSchemaRoot;
  replaces: boolean;
  busy: boolean;
  onRestore: (id: number) => void;
}) {
  const { data, error, isLoading } = useSWR<Revision[]>(`${endpoint}/revisions`, { revalidateOnFocus: false });
  if (error) return <ErrorBanner>{errorMessage(error)}</ErrorBanner>;
  if (isLoading || !data) return <Spinner />;
  if (data.length === 0) return <p className="text-[13px] text-black-a60">No versions yet. One is kept every time you publish.</p>;
  return (
    <div className="flex flex-col gap-3">
      {replaces && <p className="text-[12.5px] text-amber-600">Restoring replaces your current draft and unsaved edits.</p>}
      <ul className="divide-y divide-black-a10">
        {data.map((revision) => {
          // A stored version may lack read-only fields; compare it over the live content.
          const differs = changedFields(read({ ...live, ...revision.data }), live, schema);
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
