/**
 * @file visibility.tsx
 * @description Publishing and unpublishing from a list. Making an item visible
 * goes through the publish workflow, so waiting edits are never skipped over
 * silently.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import { useState } from "react";
import useSWR from "swr";
import { adminFetch, errorMessage, type ContentDraftSummary, type ContentKind } from "@/lib/admin/api";
import { CONTENT_DRAFTS, contentPath, draftIds } from "@/lib/admin/content";
import { toast } from "@/lib/toast";
import { ConfirmDialog } from "./ui";

/**
 * State: which item is being changed and which one awaits confirmation. Side
 * effects: reads the waiting drafts, and publishes or unpublishes on request.
 *
 * @param kind - The collection shown by the list.
 * @param reload - Refreshes the list after a change.
 * @returns `drafts` (ids with unpublished edits), `busy`, `set(id, name, visible)`
 * and `dialog`, which the list must render.
 */
export function useVisibility(kind: Exclude<ContentKind, "skill">, reload: () => Promise<unknown>) {
  const waiting = useSWR<ContentDraftSummary[]>(CONTENT_DRAFTS);
  const drafts = draftIds(waiting.data, kind);
  const [busy, setBusy] = useState<number | null>(null);
  const [asking, setAsking] = useState<{ id: number; name: string } | null>(null);

  const publish = async (id: number, name: string) => {
    setBusy(id);
    try {
      // Asked at the moment of the click: the cached list may not know a draft yet.
      const current = await adminFetch<ContentDraftSummary[]>(CONTENT_DRAFTS);
      if (!draftIds(current, kind).has(id)) return await apply(id, true);
      setAsking({ id, name });
      setBusy(null);
    } catch (err) {
      toast.error("Not published", { description: errorMessage(err) });
      setBusy(null);
    }
  };

  const apply = async (id: number, visible: boolean) => {
    setBusy(id);
    try {
      await adminFetch(`${contentPath(kind, id)}/${visible ? "publish" : "unpublish"}`, { method: "POST" });
      await Promise.all([reload(), waiting.mutate()]);
      toast.success(visible ? "Published" : "Removed from the site");
    } catch (err) {
      toast.error(visible ? "Not published" : "Not saved", { description: errorMessage(err) });
    } finally {
      setBusy(null);
      setAsking(null);
    }
  };

  return {
    drafts,
    busy,
    set: (id: number, name: string, visible: boolean) => void (visible ? publish(id, name) : apply(id, false)),
    dialog: (
      <ConfirmDialog
        open={asking !== null}
        title="Publish the waiting draft too?"
        description={`${asking?.name ?? "This item"} has unpublished edits. Making it visible publishes them.`}
        confirmLabel="Publish"
        tone="primary"
        busy={asking !== null && busy === asking.id}
        onConfirm={() => asking && void apply(asking.id, true)}
        onClose={() => setAsking(null)}
      />
    ),
  };
}
