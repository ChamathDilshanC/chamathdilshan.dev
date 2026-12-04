/**
 * @file media-requirements.tsx
 * @description The requirements shown beside every upload field, split into
 * what the API enforces and what is only advised.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/admin/api";
import { requirements, type Line, type MediaSpec } from "@/lib/admin/media-specs";
import { formatBytes, LIMITS } from "@/lib/admin/upload";

const ENDPOINT = "/api/admin/media/specs";

/** The videos a mixed image-or-video slot is checked against. */
export const VIDEO_FALLBACK = "video.landscape";

/** The whole registry, fetched once and shared. */
export function useMediaSpecs() {
  return useSWR<MediaSpec[]>(ENDPOINT, fetcher, { revalidateOnFocus: false, revalidateIfStale: false });
}

/** One registry entry, or undefined while loading or when no slot is named. */
export function useMediaSpec(key: string | undefined): MediaSpec | undefined {
  const { data } = useMediaSpecs();
  return key ? data?.find((spec) => spec.key === key) : undefined;
}

function List({ title, lines }: { title: string; lines: Line[] }) {
  return (
    <div>
      <p className="font-semibold">{title}</p>
      <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
        {lines.map((line) => (
          <div key={line.label} className="contents">
            <dt className="text-black-a60">{line.label}</dt>
            <dd>{line.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * @param specKey - Registry key; without one the general upload limits are shown.
 * @param kind - What the field accepts, for the general limits.
 */
export function MediaRequirements({ specKey, kind = "any" }: { specKey?: string; kind?: "image" | "video" | "any" }) {
  const spec = useMediaSpec(specKey);
  // A slot that takes either kind checks videos against the landscape video entry
  // (see specFor in media.tsx), so both sets of requirements are shown.
  const video = useMediaSpec(kind !== "image" && spec && !spec.kinds.includes("video") ? VIDEO_FALLBACK : undefined);
  if (specKey && !spec) return null;
  if (!spec) {
    return (
      <p className="text-[12px] leading-[1.5] text-black-a60">
        <strong className="font-semibold text-black-token">Required:</strong>
        {kind !== "video" ? ` images in JPG, PNG, WebP, AVIF, GIF, ICO, HEIC or inert SVG, up to ${formatBytes(LIMITS.image)}.` : ""}
        {kind !== "image" ? ` Videos in MP4, WebM or MOV, up to ${formatBytes(LIMITS.video)}.` : ""}
      </p>
    );
  }
  if (video) {
    return (
      <div className="flex flex-col gap-2">
        <SpecDetails spec={spec} prefix="Images" />
        <SpecDetails spec={video} prefix="Videos" />
      </div>
    );
  }
  return <SpecDetails spec={spec} />;
}

function SpecDetails({ spec, prefix }: { spec: MediaSpec; prefix?: string }) {
  const { required, recommended } = requirements(spec);
  const summary = required.map((line) => line.value).join(" · ");
  return (
    <details className="rounded-[8px] bg-neutral-50 px-3 py-2 text-[12px] leading-[1.5] ring-1 ring-black-a10 ring-inset">
      <summary className="cursor-pointer">
        <strong className="font-semibold">{prefix ? `${prefix}: ${spec.label}` : spec.label}</strong> <span className="text-black-a60">— {summary}</span>
      </summary>
      <p className="mt-2 text-black-a60">{spec.purpose}</p>
      <div className="mt-2 flex flex-col gap-2.5">
        <List title="Required (enforced)" lines={required} />
        <List title="Recommended" lines={recommended} />
      </div>
    </details>
  );
}
