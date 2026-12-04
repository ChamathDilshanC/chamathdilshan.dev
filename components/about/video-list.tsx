/**
 * @file video-list.tsx
 * @description Owner videos on the About page. Nothing is fetched until the
 * visitor presses play: no autoplay and no preload. Hidden while empty.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
import type { MediaAsset } from "@/content/contracts";

export function VideoList({ title, videos }: { title: string; videos: MediaAsset[] }) {
  const playable = videos.filter((video) => video.kind === "video" && video.src);
  if (playable.length === 0) return null;
  return (
    <section aria-labelledby="videos-heading" className="bg-ink px-6 py-24 text-fog">
      <h2 id="videos-heading" className="text-display-l font-bold uppercase">
        {title}
      </h2>
      <ul className="mt-12 grid gap-8 m:grid-cols-2">
        {playable.map((video) => (
          <li key={video.src}>
            <figure>
              {/* Captions are part of the uploaded file; the title names the clip. */}
              <video
                controls
                playsInline
                preload="none"
                poster={video.poster ?? posterFor(video.src)}
                aria-label={video.alt || title}
                className="aspect-video w-full bg-graphite"
              >
                <source src={video.src} />
              </video>
              {video.alt ? <figcaption className="mt-3 font-plex text-label uppercase">{video.alt}</figcaption> : null}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Cloudinary renders a still from the first frame of any of its videos. */
function posterFor(src: string): string | undefined {
  if (!src.includes("/video/upload/")) return undefined;
  return src.replace("/video/upload/", "/video/upload/so_0,w_1200,q_auto/").replace(/\.[a-z0-9]+$/i, ".jpg");
}
