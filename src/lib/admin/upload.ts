/**
 * @file upload.ts
 * @description Direct browser → Cloudinary uploads.
 *
 * 1. The API signs the upload (it alone holds the Cloudinary secret).
 * 2. The file goes straight to Cloudinary, with progress and cancel — large
 *    videos never pass through the API.
 * 3. The API verifies Cloudinary's signed response, checks the file against
 *    the slot's requirements and records the asset.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-05
 */

import { adminFetch, AdminApiError, type ExperienceDocumentOut, type MediaOut } from "./api";

type Signature = {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  folder: string;
  signature: string;
  uploadUrl: string;
  allowedFormats?: string | null;
};

export type UploadOptions = {
  folder?: string;
  /** Media requirements key; decides the folder and enforced rules. */
  spec?: string;
  signal?: AbortSignal;
};

type CloudinaryResult = {
  public_id: string;
  version: number;
  signature: string;
  resource_type: string;
  format?: string;
  secure_url: string;
  width?: number;
  height?: number;
  bytes?: number;
  duration?: number;
  original_filename?: string;
  type?: string;
  pages?: number;
  error?: { message: string };
};

/** Cloudinary free-plan limits. */
export const LIMITS = { image: 10 * 1024 * 1024, video: 100 * 1024 * 1024 };

export const ACCEPT = {
  image: "image/*",
  video: "video/*",
  any: "image/*,video/*",
} as const;

/** Keep client-provided upload folders compatible with the API's path rules. */
export function normalizeUploadFolder(folder?: string): string | undefined {
  const normalized = folder
    ?.split("/")
    .map((segment) => segment.replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^[-_]+|[-_]+$/g, ""))
    .filter(Boolean)
    .join("/");

  return normalized || undefined;
}

export const DOCUMENT_ACCEPT = "image/png";
export const DOCUMENT_LIMIT = 15 * 1024 * 1024;

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/** Why this file cannot be uploaded, or null when it can. */
export function rejectReason(file: File, kind: keyof typeof ACCEPT): string | null {
  const isImage = file.type.startsWith("image/");
  const isVideo = file.type.startsWith("video/");
  if (!isImage && !isVideo) return `${file.name} is not an image or a video.`;
  if (kind === "image" && !isImage) return `${file.name} is not an image.`;
  if (kind === "video" && !isVideo) return `${file.name} is not a video.`;
  const limit = isVideo ? LIMITS.video : LIMITS.image;
  if (file.size > limit) return `${file.name} is ${formatBytes(file.size)} — the limit is ${formatBytes(limit)}.`;
  return null;
}

export function rejectDocumentReason(file: File): string | null {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const acceptedType = DOCUMENT_ACCEPT.split(",").includes(file.type);
  const acceptedExtension = extension === "png";
  if (!acceptedType && !acceptedExtension) {
    return `${file.name} must be a PNG image.`;
  }
  if (file.size > DOCUMENT_LIMIT) {
    return `${file.name} is ${formatBytes(file.size)} — the limit is ${formatBytes(DOCUMENT_LIMIT)}.`;
  }
  return null;
}

function send(url: string, form: FormData, onProgress?: (fraction: number) => void, signal?: AbortSignal): Promise<CloudinaryResult> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new AdminApiError(0, "Upload cancelled."));
    const xhr = new XMLHttpRequest();
    signal?.addEventListener("abort", () => xhr.abort(), { once: true });
    xhr.onabort = () => reject(new AdminApiError(0, "Upload cancelled."));
    xhr.open("POST", url);
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(event.loaded / event.total);
    };
    xhr.onload = () => {
      let body: CloudinaryResult | null = null;
      try {
        body = JSON.parse(xhr.responseText) as CloudinaryResult;
      } catch {
        /* handled below */
      }
      if (xhr.status >= 200 && xhr.status < 300 && body) resolve(body);
      else reject(new AdminApiError(xhr.status, body?.error?.message ?? `Cloudinary upload failed (${xhr.status}).`));
    };
    xhr.onerror = () => reject(new AdminApiError(0, "Upload failed — check your connection."));
    xhr.send(form);
  });
}

export async function uploadToCloudinary(
  file: File,
  onProgress?: (fraction: number) => void,
  { folder, spec, signal }: UploadOptions = {},
): Promise<MediaOut> {
  const safeFolder = normalizeUploadFolder(folder);
  const sig = await adminFetch<Signature>("/api/admin/media/sign", {
    method: "POST",
    body: spec ? { spec } : safeFolder ? { folder: safeFolder } : {},
  });
  const form = new FormData();
  form.append("file", file);
  form.append("api_key", sig.apiKey);
  form.append("timestamp", String(sig.timestamp));
  form.append("folder", sig.folder);
  form.append("signature", sig.signature);
  // Part of the signature, so Cloudinary refuses other formats outright.
  if (sig.allowedFormats) form.append("allowed_formats", sig.allowedFormats);

  const result = await send(sig.uploadUrl, form, onProgress, signal);
  if (result.resource_type !== "image" && result.resource_type !== "video") {
    throw new AdminApiError(400, `${file.name} was not recognised as an image or a video.`);
  }
  return adminFetch<MediaOut>("/api/admin/media", {
    method: "POST",
    body: {
      publicId: result.public_id,
      version: result.version,
      signature: result.signature,
      resourceType: result.resource_type,
      format: result.format ?? "",
      secureUrl: result.secure_url,
      width: result.width ?? null,
      height: result.height ?? null,
      bytes: result.bytes ?? file.size,
      duration: result.duration ?? null,
      originalFilename: (result.original_filename ?? file.name).slice(0, 300),
      alt: "",
      ...(spec ? { spec } : {}),
    },
  });
}

/** Upload a document as an authenticated Cloudinary asset, then verify it server-side. */
export async function uploadProtectedDocument(
  file: File,
  onProgress?: (fraction: number) => void,
  folder?: string,
): Promise<ExperienceDocumentOut> {
  const sig = await adminFetch<Signature & { deliveryType: "authenticated" }>("/api/admin/experience-documents/sign", {
    method: "POST",
    body: folder ? { folder } : {},
  });
  const form = new FormData();
  form.append("file", file);
  form.append("api_key", sig.apiKey);
  form.append("timestamp", String(sig.timestamp));
  form.append("folder", sig.folder);
  form.append("type", sig.deliveryType);
  form.append("signature", sig.signature);

  const result = await send(sig.uploadUrl, form, onProgress);
  const format = (result.format ?? file.name.split(".").pop() ?? "").toLowerCase();
  if (result.resource_type !== "image" || format !== "png") {
    throw new AdminApiError(400, `${file.name} must be a PNG image.`);
  }
  if (result.type !== "authenticated") {
    throw new AdminApiError(400, `${file.name} was not stored as a protected document.`);
  }
  return adminFetch<ExperienceDocumentOut>("/api/admin/experience-documents", {
    method: "POST",
    body: {
      publicId: result.public_id,
      version: result.version,
      signature: result.signature,
      resourceType: result.resource_type,
      deliveryType: result.type,
      format,
      secureUrl: result.secure_url,
      pages: result.pages ?? 1,
      bytes: result.bytes ?? file.size,
      originalFilename: (result.original_filename ?? file.name).slice(0, 300),
    },
  });
}
