/**
 * @file form-editor.tsx
 * @description A schema-driven form that saves directly: new records and
 * settings that have no draft state.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-04
 */
"use client";

import { IconDeviceFloppy } from "@tabler/icons-react";
import { useState, type ReactNode } from "react";
import { AdminApiError, errorMessage, type FieldErrors, type JsonSchemaRoot } from "@/lib/admin/api";
import { useUnsavedGuard } from "@/lib/admin/unsaved";
import { toast } from "@/lib/toast";
import { SchemaForm, type FieldGroup } from "./schema-form";
import { Button, ErrorBanner, PageHeader } from "./ui";

type Props = {
  title: ReactNode;
  description?: ReactNode;
  back: { href: string; label: string };
  schema: JsonSchemaRoot;
  initial: Record<string, unknown>;
  groups?: FieldGroup[];
  saveLabel?: string;
  /** Shown under "Saved". */
  savedMessage?: string;
  onSave: (value: Record<string, unknown>) => Promise<void>;
  aside?: ReactNode;
  uploadFolder?: string;
};

/**
 * A schema-driven form that saves directly, with field errors and an
 * unsaved-changes guard. Existing content is edited with `DraftEditor` instead.
 */
export function FormEditor({ title, description, back, schema, initial, groups, saveLabel = "Save changes", savedMessage, onSave, aside, uploadFolder }: Props) {
  const [value, setValue] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [problem, setProblem] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(value) !== JSON.stringify(saved);

  useUnsavedGuard(dirty);

  const save = async () => {
    setSaving(true);
    setProblem(null);
    try {
      await onSave(value);
      setSaved(value);
      setErrors({});
      toast.success("Saved", { description: savedMessage });
    } catch (err) {
      if (err instanceof AdminApiError) setErrors(err.fieldErrors);
      setProblem(errorMessage(err));
      toast.error("Not saved", { description: errorMessage(err) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      className="flex flex-col gap-6 pb-20"
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
    >
      <PageHeader
        back={back}
        title={title}
        description={description}
        actions={
          <Button type="submit" variant="primary" loading={saving} icon={<IconDeviceFloppy className="size-4" />}>
            {saveLabel}
          </Button>
        }
      />
      {aside}
      {problem && <ErrorBanner>{problem}</ErrorBanner>}
      <SchemaForm schema={schema} value={value} onChange={setValue} errors={errors} groups={groups} uploadFolder={uploadFolder} />

      {dirty && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-4 l:pl-64">
          <div className="flex w-full max-w-160 items-center justify-between gap-3 rounded-[10px] bg-neutral-900 py-2.5 pr-2.5 pl-4 text-white-token shadow-2xl">
            <span className="text-[13px]">Unsaved changes</span>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" className="text-white-a50 hover:bg-white-a10 hover:text-white-token" onClick={() => setValue(saved)}>
                Discard
              </Button>
              <Button size="sm" type="submit" loading={saving} className="bg-white-token text-black-token ring-0 hover:bg-white-a85">
                {saveLabel}
              </Button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
