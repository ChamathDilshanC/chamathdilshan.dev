/**
 * @file article-cover.tsx
 * @description Full-width article cover. Articles are published with short
 * looping video covers: the video plays muted and inline, with a visible
 * pause/play control (WCAG 2.2.2), and stays paused on its poster frame when
 * the visitor prefers reduced motion or has Save-Data on. Playback starts
 * after the page has loaded, so the video never delays the first paint. Image
 * covers render as images.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
"use client";

import { useEffect, useRef, useState } from "react";
import type { MediaAsset } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { prefersReducedMotion } from "@/lib/hooks/use-scroll-progress";
import { videoPoster, videoSrc } from "@/lib/media";

export function ArticleCover({ asset, label }: { asset: MediaAsset; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!video || prefersReducedMotion() || connection?.saveData) return;
    let idle = 0;
    let timer = 0;
    let observer: IntersectionObserver | null = null;
    // The poster is the first paint. The video (often over a megabyte) starts
    // only after the page has loaded and gone idle, and only while the cover is
    // in view, so it never competes with the page's own first load.
    const start = () => {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry?.isIntersecting) return;
        observer?.disconnect();
        // Autoplay can be refused by the browser; the control stays accurate.
        video.play().then(
          () => setPlaying(true),
          () => setPlaying(false),
        );
      });
      observer.observe(video);
    };
    const whenIdle = () => {
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(start, { timeout: 2000 });
      else timer = window.setTimeout(start, 200);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => {
      window.removeEventListener("load", whenIdle);
      if (idle) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, []);

  if (asset.kind !== "video") {
    return <MediaImage asset={asset} sizes="100vw" tone="natural" eager frameClassName="aspect-[16/9] w-full bg-graphite" />;
  }

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().then(() => setPlaying(true));
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <figure className="relative aspect-[16/9] w-full overflow-hidden bg-graphite">
      <video
        ref={videoRef}
        className="size-full object-cover"
        src={videoSrc(asset.src)}
        poster={asset.poster ?? videoPoster(asset.src)}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
      />
      <button
        type="button"
        onClick={toggle}
        className="absolute right-4 bottom-4 bg-ink/70 px-3 py-2 text-label font-bold text-white uppercase backdrop-blur hover:bg-ink"
      >
        {playing ? "Pause" : "Play"}
        <span className="sr-only"> cover video</span>
      </button>
    </figure>
  );
}
