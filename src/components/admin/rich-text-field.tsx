/**
 * @file rich-text-field.tsx
 * @description The article body field: write or preview the rich text, or
 * convert an article's classic Markdown sections into it. Converting never
 * deletes the sections.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import { Eye, FileInput, PenLine } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { RichBody } from "@/components/thoughts/rich-body";
import type { RichNode } from "@/content/contracts";
import { cleanDocument, sectionsToDocument, type ClassicSection } from "@/lib/richtext";
import { Button, ConfirmDialog, Field, Spinner } from "./ui";

const RichTextEditor = dynamic(() => import("./rich-text/editor"), { ssr: false, loading: () => <Spinner label="Loading the editor" /> });

type Props = {
  value: RichNode | null;
  onChange: (value: RichNode | null) => void;
  label: string;
  description?: string;
  error?: string;
  /** The article's classic sections, offered for conversion. */
  sections: ClassicSection[];
  uploadFolder?: string;
};

export function RichTextField({ value, onChange, label, description, error, sections, uploadFolder }: Props) {
  const [mode, setMode] = useState<"write" | "preview">("write");
  const [started, setStarted] = useState(false);
  const [removing, setRemoving] = useState(false);
  const converted = sectionsToDocument(sections);
  // Writing here replaces the sections on the site, so ask which way to go first.
  const choosing = !value && !started && converted !== null;

  return (
    <Field label={label} description={description} error={error}>
      {choosing ? (
        <div className="flex flex-col items-start gap-3 rounded-[8px] bg-neutral-100 p-4 text-[13.5px]">
          <p>This article uses classic sections. Convert them to continue in the editor; the sections are kept unchanged.</p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="primary"
              icon={<FileInput className="size-4" />}
              onClick={() => {
                setStarted(true);
                onChange(converted);
              }}
            >
              Convert classic sections
            </Button>
            <Button onClick={() => setStarted(true)}>Start with an empty body</Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <div role="group" aria-label="Editor view" className="flex gap-1">
              <Button size="sm" aria-pressed={mode === "write"} variant={mode === "write" ? "primary" : "secondary"} icon={<PenLine className="size-3.5" />} onClick={() => setMode("write")}>
                Write
              </Button>
              <Button size="sm" aria-pressed={mode === "preview"} variant={mode === "preview" ? "primary" : "secondary"} icon={<Eye className="size-3.5" />} onClick={() => setMode("preview")}>
                Preview
              </Button>
            </div>
            {value && converted && (
              <Button size="sm" variant="ghost" className="ml-auto" onClick={() => setRemoving(true)}>
                Use classic sections instead
              </Button>
            )}
          </div>
          {/* Kept mounted so previewing does not lose the undo history. */}
          <div hidden={mode !== "write"}>
            <RichTextEditor value={value} onChange={onChange} label={label} uploadFolder={uploadFolder} />
          </div>
          {mode === "preview" && (
            <div role="region" aria-label="Content preview" className="light-preview overflow-hidden rounded-[8px] bg-white pb-8 text-ink ring-1 ring-black-a10">
              {cleanDocument(value) ? <RichBody document={value!} /> : <p className="p-6 text-[13.5px]">Nothing to preview yet.</p>}
            </div>
          )}
        </div>
      )}

      <ConfirmDialog
        open={removing}
        title="Remove the rich text body?"
        description="The article goes back to its classic sections. Text written only in the editor is removed from this draft."
        confirmLabel="Remove"
        onConfirm={() => {
          onChange(null);
          setStarted(false);
          setRemoving(false);
        }}
        onClose={() => setRemoving(false)}
      />
    </Field>
  );
}
