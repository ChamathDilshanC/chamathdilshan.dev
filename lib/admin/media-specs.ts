/**
 * @file media-specs.ts
 * @description The media requirements registry as the admin uses it: the wire
 * type, the client-side copy of the server's checks, and the wording shown
 * beside upload fields. The API remains the authority; this gives an early,
 * friendly answer.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

export type MediaSpec = {
  key: string;
  label: string;
  purpose: string;
  kinds: Array<"image" | "video">;
  formats: string[];
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  maxBytes: number;
  recommendedBytes: number;
  crop: string;
  folder: string;
  ratio: [number, number] | null;
  focalPoint: string;
  transparency: string;
  maxDuration: number | null;
  videoNotes: string;
  mobile: string;
};

export type FileFacts = {
  kind: "image" | "video";
  format: string;
  bytes: number;
  width?: number | null;
  height?: number | null;
  duration?: number | null;
};

export type MediaReport = { errors: string[]; warnings: string[] };

const MB = 1024 * 1024;
/** Matches the API's tolerance before it warns about cropping. */
const RATIO_TOLERANCE = 0.04;

const size = (bytes: number) => (bytes >= MB ? `${Math.round((bytes / MB) * 10) / 10} MB` : `${Math.round(bytes / 1024)} KB`);

/**
 * @param name - File name or URL.
 * @param mime - Browser-reported type, if known.
 * @returns A lower-case format name, with "jpeg" folded into "jpg".
 * @example formatOf("photo.JPEG") // "jpg"
 */
export function formatOf(name: string, mime = ""): string {
  const extension = /\.([a-z0-9]+)(?:$|\?)/i.exec(name)?.[1] ?? mime.split("/")[1]?.split("+")[0] ?? "";
  const format = extension.toLowerCase();
  if (format === "jpeg") return "jpg";
  return format === "quicktime" ? "mov" : format;
}

/**
 * @param spec - The slot being filled.
 * @param facts - What is known about the file.
 * @returns Mandatory failures and advisory warnings, mirroring the API.
 */
export function checkMedia(spec: MediaSpec, facts: FileFacts): MediaReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (!spec.kinds.includes(facts.kind)) return { errors: [`${spec.label} accepts ${spec.kinds.join(" or ")} files, not ${facts.kind}.`], warnings };

  const format = formatOf(`.${facts.format}`);
  if (!spec.formats.includes(format)) errors.push(`${format.toUpperCase() || "This format"} is not allowed here. Use ${spec.formats.join(", ").toUpperCase()}.`);
  if (facts.bytes > spec.maxBytes) errors.push(`The file is ${size(facts.bytes)}; the limit is ${size(spec.maxBytes)}.`);
  else if (facts.bytes > spec.recommendedBytes) warnings.push(`Large file (${size(facts.bytes)}). Aim for about ${size(spec.recommendedBytes)} or less.`);

  const { width, height } = facts;
  if (format !== "svg" && width && height) {
    if (width < spec.minWidth || height < spec.minHeight) errors.push(`${width}×${height} is below the minimum ${spec.minWidth}×${spec.minHeight}.`);
    else if (width < spec.width || height < spec.height) warnings.push(`Recommended size is ${spec.width}×${spec.height}.`);
    if (spec.ratio) {
      const wanted = spec.ratio[0] / spec.ratio[1];
      if (Math.abs(width / height - wanted) / wanted > RATIO_TOLERANCE) warnings.push(`Aspect ratio differs from ${spec.ratio[0]}:${spec.ratio[1]}; the edges will be cropped.`);
    }
  }
  if (spec.maxDuration && facts.duration && facts.duration > spec.maxDuration) {
    warnings.push(`The video runs ${Math.round(facts.duration)}s; ${spec.maxDuration}s or less is recommended.`);
  }
  return { errors, warnings };
}

export type Line = { label: string; value: string };

/** The requirements as two lists: what is enforced, and what is advised. */
export function requirements(spec: MediaSpec): { required: Line[]; recommended: Line[] } {
  const required: Line[] = [
    { label: "Formats", value: spec.formats.join(", ").toUpperCase() },
    { label: "Maximum file size", value: size(spec.maxBytes) },
  ];
  if (spec.minWidth && spec.minHeight) required.push({ label: "Minimum resolution", value: `${spec.minWidth} × ${spec.minHeight}` });

  const recommended: Line[] = [{ label: "Resolution", value: `${spec.width} × ${spec.height}` }];
  if (spec.ratio) recommended.push({ label: "Aspect ratio", value: `${spec.ratio[0]}:${spec.ratio[1]}` });
  recommended.push({ label: "File size", value: `about ${size(spec.recommendedBytes)} or less` }, { label: "Cropping", value: spec.crop });
  const optional: Array<[string, string]> = [
    ["Focal point", spec.focalPoint],
    ["Transparency", spec.transparency],
    ["Length", spec.maxDuration ? `${spec.maxDuration} seconds or less` : ""],
    ["Video", spec.videoNotes],
    ["On phones", spec.mobile],
  ];
  for (const [label, value] of optional) if (value) recommended.push({ label, value });
  return { required, recommended };
}

/** `accept` attribute for a file input bound to a slot. */
export function acceptFor(spec: MediaSpec): string {
  return spec.formats.map((format) => (format === "jpg" ? ".jpg,.jpeg" : `.${format}`)).join(",");
}

/**
 * Reads a chosen file's pixels or duration in the browser.
 *
 * @param file - The selected file.
 * @returns Facts for {@link checkMedia}; unknown measurements are null.
 */
export function readFacts(file: File): Promise<FileFacts> {
  const kind = file.type.startsWith("video/") ? ("video" as const) : ("image" as const);
  const facts: FileFacts = { kind, format: formatOf(file.name, file.type), bytes: file.size, width: null, height: null, duration: null };
  const url = URL.createObjectURL(file);
  return new Promise<FileFacts>((resolve) => {
    // A file the browser cannot decode is left to the server to judge.
    const done = (extra: Partial<FileFacts> = {}) => {
      clearTimeout(timer);
      URL.revokeObjectURL(url);
      resolve({ ...facts, ...extra });
    };
    const timer = setTimeout(done, 8000);
    if (kind === "video") {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => done({ width: video.videoWidth || null, height: video.videoHeight || null, duration: Number.isFinite(video.duration) ? video.duration : null });
      video.onerror = () => done();
      video.src = url;
    } else {
      const image = new window.Image();
      image.onload = () => done({ width: image.naturalWidth || null, height: image.naturalHeight || null });
      image.onerror = () => done();
      image.src = url;
    }
  });
}
