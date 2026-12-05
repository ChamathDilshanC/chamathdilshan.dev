/**
 * @file use-content-state.ts
 * @description Loads the versions of one collection item for an editor.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import { useState } from "react";
import useSWR from "swr";
import type { ContentKind, ContentState } from "@/lib/admin/api";
import { contentPath } from "@/lib/admin/content";

/**
 * State: the item's record and whether a fresh copy has arrived. A cached record
 * may be older than what is saved (a list switch, say), so nothing is returned
 * until the first reload finishes; later reloads never withdraw it, which would
 * remount the editor and drop unsaved edits.
 *
 * Side effects: reads `/api/admin/content/{kind}/{id}` on mount.
 *
 * @param kind - The collection.
 * @param id - The item.
 * @returns The record once fresh, the load error, and a setter for records
 * returned by actions.
 */
export function useContentState(kind: ContentKind, id: number) {
  const { data, error, isValidating, mutate } = useSWR<ContentState>(contentPath(kind, id), {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    revalidateOnMount: true,
  });
  const [fresh, setFresh] = useState(false);
  if (!fresh && data && !isValidating) setFresh(true);

  return {
    state: fresh ? data : undefined,
    error: error as unknown,
    adopt: (next: ContentState) => void mutate(next, { revalidate: false }),
  };
}
