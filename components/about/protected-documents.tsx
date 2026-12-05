/**
 * @file protected-documents.tsx
 * @description View-only access to the protected documents of one employer.
 * Client only. The image comes from the backend, which never reveals where the
 * file is stored. Right-click, drag, print and save shortcuts are discouraged
 * and the view is watermarked; none of this can stop a screenshot.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import type { ExperienceDocument, InterfaceText } from "@/content/contracts";

interface ProtectedDocumentsProps {
  text: InterfaceText["about"];
  /** The API's base address. */
  apiUrl: string;
  experienceId: number;
  company: string;
  documents: ExperienceDocument[];
  /** Repeated across the open document. */
  watermark: string;
}

/**
 * @returns The API address that serves one document.
 * @example documentUrl("https://api.example", 3, "abc") // "https://api.example/api/experience/3/documents/abc"
 */
export function documentUrl(apiUrl: string, experienceId: number, documentId: string): string {
  return `${apiUrl}/api/experience/${experienceId}/documents/${encodeURIComponent(documentId)}`;
}

const prevent = (event: SyntheticEvent) => event.preventDefault();

function Viewer({ url, label, watermark }: { url: string; label: string; watermark: string }) {
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const image = useRef<HTMLImageElement>(null);
  // The load event can fire before React attaches its handler.
  useEffect(() => {
    if (image.current?.complete) setState(image.current.naturalWidth > 0 ? "ready" : "failed");
  }, []);

  if (state === "failed") {
    return (
      <p role="alert" className="px-6 py-24 text-center text-lead font-semibold uppercase">
        This document could not be displayed. Please try again later.
      </p>
    );
  }
  return (
    <div className="relative mx-auto w-fit max-w-full">
      {state === "loading" ? (
        <p role="status" className="px-6 py-24 text-center font-plex text-label uppercase">
          Loading document…
        </p>
      ) : null}
      {/* Served per request by the API, so Next's optimiser must not copy or cache it. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={image} src={url} alt={label} draggable={false} onLoad={() => setState("ready")} onError={() => setState("failed")} className="block h-auto max-h-[calc(100dvh-8rem)] w-auto max-w-full select-none" />
      {state === "ready" ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 grid w-[180%] -translate-x-1/2 -translate-y-1/2 -rotate-25 grid-cols-3 gap-x-4 gap-y-16 text-center font-plex text-label text-ink uppercase opacity-25">
            {Array.from({ length: 24 }, (_, index) => (
              <span key={index}>{watermark} — view only</span>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ProtectedDocuments({ apiUrl, experienceId, company, documents, watermark, text }: ProtectedDocumentsProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<ExperienceDocument | null>(null);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    const block = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && ["p", "s", "u"].includes(event.key.toLowerCase())) event.preventDefault();
    };
    document.addEventListener("keydown", block, true);
    return () => document.removeEventListener("keydown", block, true);
  }, [open]);

  if (documents.length === 0) return null;
  return (
    <>
      <ul aria-label={`Documents from ${company}`} className="flex flex-wrap gap-2">
        {documents.map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => setOpen(item)} aria-haspopup="dialog" className="min-h-9 border border-white/30 px-3 py-2 text-left font-plex text-label uppercase transition-colors hover:border-lime hover:bg-lime hover:text-ink">
              {text.viewDocument} {item.label}
            </button>
          </li>
        ))}
      </ul>
      {open ? (
        <dialog ref={dialog} aria-label={open.label} onClose={() => setOpen(null)} onContextMenu={prevent} className="protected-document bg-ink p-0 text-fog">
          <div className="flex h-full min-h-0 flex-col">
            <header className="flex items-center justify-between gap-4 border-b border-white/20 px-5 py-3">
              <div className="min-w-0">
                <h2 className="truncate text-[1.25rem] leading-tight font-bold tracking-[-0.04em] uppercase">{open.label}</h2>
                <p className="font-plex text-label text-ash uppercase">{company} — view only</p>
              </div>
              <button type="button" onClick={() => dialog.current?.close()} className="min-h-9 shrink-0 font-plex text-label text-lime uppercase underline-offset-4 hover:underline">
                Close
              </button>
            </header>
            <div tabIndex={0} aria-label="Document" role="region" data-lenis-prevent className="min-h-0 flex-1 overflow-auto bg-graphite p-4">
              <Viewer key={open.id} url={documentUrl(apiUrl, experienceId, open.id)} label={open.label} watermark={watermark} />
            </div>
          </div>
        </dialog>
      ) : null}
    </>
  );
}
