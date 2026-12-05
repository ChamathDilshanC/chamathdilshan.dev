/**
 * @file focal-image-editor.tsx
 * @description Preview of an image inside its slot's aspect ratio, with a
 * focal point set by clicking or with sliders. Cropping is non-destructive:
 * the original file is never altered. Detected pixel size is checked against
 * the slot's requirements.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import Image from "next/image";
import { useId, useState, type ReactNode } from "react";
import { checkMedia, formatOf } from "@/lib/admin/media-specs";
import { thumbnail } from "@/lib/media";
import { MediaRequirements, useMediaSpec } from "./media-requirements";
import { Button, Field, Input } from "./ui";

export type FocalValue = { url: string; alt: string; focalX?: number | null; focalY?: number | null };

interface Props {
  value: FocalValue | null;
  spec?: string;
  onChange: (value: FocalValue) => void;
  onChoose: () => void;
  /** Present when the image may be removed. */
  onRemove?: () => void;
  extra?: ReactNode;
}

export function FocalImageEditor({ value, spec: specKey, onChange, onChoose, onRemove, extra }: Props) {
  const id = useId();
  const spec = useMediaSpec(specKey);
  const [natural, setNatural] = useState<{ url: string; width: number; height: number } | null>(null);
  const x = value?.focalX ?? 50;
  const y = value?.focalY ?? 50;
  const ratio = spec?.ratio ? spec.ratio[0] / spec.ratio[1] : 4 / 3;
  const measured = natural && natural.url === value?.url ? natural : null;
  // The preview is a resized copy, so only proportions can be judged from it.
  const warnings = spec && measured
    ? checkMedia({ ...spec, minWidth: 0, minHeight: 0, width: 0, height: 0 }, { kind: "image", format: formatOf(value?.url ?? "") || spec.formats[0]!, bytes: 0, width: measured.width, height: measured.height }).warnings
    : [];

  return (
    <div className="flex flex-col gap-3 rounded-[8px] bg-neutral-50/70 p-3 ring-1 ring-black-a10 ring-inset m:flex-row">
      <div className="w-full flex-none m:w-56">
        {value?.url ? (
          <button
            type="button"
            aria-label="Set the focal point: click the part of the image that must stay visible"
            onClick={(event) => {
              // Keyboard activation has no position; the sliders serve keyboard users.
              if (event.detail === 0) return;
              const box = event.currentTarget.getBoundingClientRect();
              onChange({
                ...value,
                focalX: Math.round(((event.clientX - box.left) / box.width) * 100),
                focalY: Math.round(((event.clientY - box.top) / box.height) * 100),
              });
            }}
            className="relative block w-full cursor-crosshair overflow-hidden rounded-[6px] bg-black-a10"
            style={{ aspectRatio: ratio }}
          >
            <Image
              src={thumbnail(value.url, 480)}
              alt=""
              fill
              unoptimized
              sizes="224px"
              className="object-cover"
              style={{ objectPosition: `${x}% ${y}%` }}
              onLoad={(event) => setNatural({ url: value.url, width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight })}
            />
            <span aria-hidden className="absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgb(0_0_0/0.6)]" style={{ left: `${x}%`, top: `${y}%` }} />
          </button>
        ) : (
          <button type="button" onClick={onChoose} className="flex w-full cursor-pointer items-center justify-center rounded-[6px] border border-dashed border-black-a16 bg-white-token text-[12px] text-black-a60" style={{ aspectRatio: ratio }}>
            Add image
          </button>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={onChoose}>
            {value?.url ? "Replace" : "Choose"}
          </Button>
          {value?.url && onRemove ? (
            <Button size="sm" variant="ghost" onClick={onRemove}>
              Remove
            </Button>
          ) : null}
          {extra}
        </div>
        <MediaRequirements specKey={specKey} kind="image" />
        {warnings.length > 0 ? <p role="status" className="text-[12px] text-amber-600">{warnings.join(" ")}</p> : null}
        {value?.url ? (
          <>
            <Field label="Alt text" htmlFor={id} description="Describe the image for screen readers. Leave empty only if it is decoration.">
              <Input id={id} value={value.alt ?? ""} maxLength={300} onChange={(e) => onChange({ ...value, alt: e.target.value })} />
            </Field>
            <fieldset className="flex flex-col gap-1.5 text-[12px]">
              <legend className="font-medium">
                Focal point {value.focalX === null || value.focalX === undefined ? "(page default)" : `${x}% across, ${y}% down`}
              </legend>
              {([["Across", "focalX", x], ["Down", "focalY", y]] as const).map(([name, key, current]) => (
                <label key={key} className="flex items-center gap-2">
                  <span className="w-12 text-black-a60">{name}</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={current}
                    onChange={(e) => onChange({ ...value, focalX: x, focalY: y, [key]: Number(e.target.value) })}
                    className="min-w-0 flex-1"
                  />
                </label>
              ))}
              <Button size="sm" variant="ghost" className="w-fit" onClick={() => onChange({ ...value, focalX: null, focalY: null })}>
                Use page default
              </Button>
            </fieldset>
          </>
        ) : null}
      </div>
    </div>
  );
}
