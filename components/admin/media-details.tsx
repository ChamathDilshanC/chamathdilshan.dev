/**
 * @file media-details.tsx
 * @description Details of one library file: preview, facts, address, default
 * alt text, where it is used, replace-everywhere and dependency-aware delete.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import { IconCopy, IconReplace, IconTrash } from "@tabler/icons-react";
import Image from "next/image";
import { useState } from "react";
import useSWR from "swr";
import { AdminApiError, adminFetch, errorMessage, type MediaOut } from "@/lib/admin/api";
import { libraryName } from "@/lib/admin/inventory";
import { formatBytes } from "@/lib/admin/upload";
import { thumbnail, videoSrc } from "@/lib/media";
import { toast } from "@/lib/toast";
import { MediaPicker, MediaThumb } from "./media";
import { Button, ConfirmDialog, Dialog, ErrorBanner, Field, Input, Spinner } from "./ui";

type Usage = { where: string; label: string };

export function MediaDetails({ item, onClose, onChanged }: { item: MediaOut; onClose: () => void; onChanged: () => void }) {
  const usagePath = `/api/admin/media/${item.id}/usages`;
  const usages = useSWR<Usage[]>(usagePath, { revalidateOnFocus: false });
  const [alt, setAlt] = useState(item.alt);
  const [saving, setSaving] = useState(false);
  const [confirm, setConfirm] = useState<{ usages: Usage[] } | null>(null);
  const [asking, setAsking] = useState(false);
  const [picking, setPicking] = useState(false);
  const [replacement, setReplacement] = useState<MediaOut | null>(null);
  const [busy, setBusy] = useState<"delete" | "replace" | null>(null);

  const saveAlt = async () => {
    setSaving(true);
    try {
      await adminFetch(`/api/admin/media/${item.id}`, { method: "PATCH", body: { alt } });
      toast.success("Alt text saved");
      onChanged();
    } catch (err) {
      toast.error("Not saved", { description: errorMessage(err) });
    } finally {
      setSaving(false);
    }
  };

  const remove = async (force: boolean) => {
    setBusy("delete");
    try {
      await adminFetch(`/api/admin/media/${item.id}${force ? "?force=true" : ""}`, { method: "DELETE" });
      toast.success("Deleted from Cloudinary");
      onChanged();
      onClose();
    } catch (err) {
      const used = (err instanceof AdminApiError && (err.detail as { usages?: Usage[] } | null)?.usages) || null;
      setAsking(false);
      if (used) setConfirm({ usages: used });
      else toast.error("Not deleted", { description: errorMessage(err) });
    } finally {
      setBusy(null);
    }
  };

  const replace = async () => {
    if (!replacement) return;
    setBusy("replace");
    try {
      const result = await adminFetch<{ replaced: Usage[] }>(`/api/admin/media/${item.id}/replace`, { method: "POST", body: { replacementId: replacement.id } });
      toast.success(result.replaced.length ? `Replaced in ${result.replaced.length} place${result.replaced.length === 1 ? "" : "s"}` : "Nothing was using this file");
      setReplacement(null);
      await usages.mutate();
      onChanged();
    } catch (err) {
      toast.error("Not replaced", { description: errorMessage(err) });
    } finally {
      setBusy(null);
    }
  };

  const facts = [
    item.kind === "video" ? "Video" : "Image",
    item.format.toUpperCase(),
    item.width && item.height ? `${item.width} × ${item.height}` : null,
    formatBytes(item.bytes),
    item.duration ? `${item.duration.toFixed(1)} s` : null,
  ].filter(Boolean);

  // The follow-up dialogs are siblings: nested, their close events would also
  // close this one.
  return (
    <>
    <Dialog
      open
      onClose={onClose}
      size="lg"
      title={libraryName(item)}
      description={facts.join(" · ")}
      footer={
        <>
          <Button variant="danger" icon={<IconTrash className="size-4" />} onClick={() => setAsking(true)}>
            Delete
          </Button>
          <Button icon={<IconReplace className="size-4" />} onClick={() => setPicking(true)}>
            Replace everywhere
          </Button>
          <Button onClick={onClose}>Close</Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <div className="relative flex max-h-[45svh] items-center justify-center overflow-hidden rounded-[8px] bg-neutral-900">
          {item.kind === "video" ? (
            <video src={videoSrc(item.url)} poster={item.poster ?? undefined} controls playsInline preload="metadata" className="max-h-[45svh] w-full" />
          ) : (
            <Image src={thumbnail(item.url, 1400)} alt={item.alt} width={item.width ?? 1400} height={item.height ?? 900} unoptimized className="max-h-[45svh] w-auto object-contain" />
          )}
        </div>
        <Field
          label="URL"
          aside={
            <Button size="sm" variant="ghost" icon={<IconCopy className="size-3.5" />} onClick={() => void navigator.clipboard.writeText(item.url).then(() => toast.success("URL copied"))}>
              Copy
            </Button>
          }
        >
          <Input readOnly value={item.url} className="font-mono text-[12px]" onFocus={(e) => e.target.select()} />
        </Field>
        <Field label="Default alt text" description="Suggested when this file is picked for a field.">
          <div className="flex gap-2">
            <Input value={alt} maxLength={300} onChange={(e) => setAlt(e.target.value)} />
            <Button loading={saving} disabled={alt === item.alt} onClick={saveAlt}>
              Save
            </Button>
          </div>
        </Field>
        <section aria-label="Where this file is used" className="flex flex-col gap-1.5">
          <h3 className="text-[12.5px] font-medium">Used in</h3>
          {usages.error ? (
            <ErrorBanner>{errorMessage(usages.error)}</ErrorBanner>
          ) : !usages.data ? (
            <Spinner />
          ) : usages.data.length === 0 ? (
            <p className="text-[12.5px] text-black-a60">No page, draft or collection refers to this file. Earlier versions may.</p>
          ) : (
            <ul className="list-disc pl-5 text-[13px]">
              {usages.data.map((u) => (
                <li key={`${u.where}-${u.label}`}>{u.label}</li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </Dialog>

      <MediaPicker
        open={picking}
        onClose={() => setPicking(false)}
        kind={item.kind}
        title="Choose the replacement"
        onSelect={([next]) => {
          if (!next) return;
          if (next.id === item.id) return void toast.error("Choose a different file");
          setReplacement(next);
        }}
      />

      <Dialog
        open={replacement !== null}
        onClose={() => setReplacement(null)}
        size="sm"
        title="Replace everywhere?"
        footer={
          <>
            <Button onClick={() => setReplacement(null)}>Cancel</Button>
            <Button variant="primary" loading={busy === "replace"} onClick={() => void replace()}>
              Replace
            </Button>
          </>
        }
      >
        {replacement && (
          <div className="flex flex-col gap-3 text-[13px] leading-[1.55] text-black-a60">
            <MediaThumb url={replacement.url} kind={replacement.kind} alt={replacement.alt} className="aspect-video w-full rounded-[6px]" />
            <p>
              {usages.data?.length ?? 0} place{usages.data?.length === 1 ? "" : "s"} will show “{libraryName(replacement)}” instead, live pages included. The old file stays in the library, and changed sections keep a version you can restore.
            </p>
          </div>
        )}
      </Dialog>

      <ConfirmDialog
        open={asking}
        title="Delete this file?"
        description="It is removed from Cloudinary for good. If anything still uses it you will be told first."
        busy={busy === "delete"}
        onClose={() => setAsking(false)}
        onConfirm={() => void remove(false)}
      />
      <ConfirmDialog
        open={confirm !== null}
        title="This file is in use"
        confirmLabel="Delete anyway"
        busy={busy === "delete"}
        onClose={() => setConfirm(null)}
        onConfirm={() => void remove(true)}
        description={
          <>
            <p>It is used in:</p>
            <ul className="mt-2 list-disc pl-5 text-black-token">
              {confirm?.usages.map((u) => <li key={u.where}>{u.label}</li>)}
            </ul>
            <p className="mt-3">Deleting it leaves those places without an image until you pick a new one.</p>
          </>
        }
      />
    </>
  );
}
