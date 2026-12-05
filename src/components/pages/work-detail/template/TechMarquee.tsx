/**
 * @file TechMarquee.tsx
 * @description A case study's tech stack as an endless, slowly scrolling row
 *              of logos and names (CSS only; styles in runtime.css).
 * @author ChamathDilshanC
 * @created 2026-12-06
 * @lastModified 2026-12-06
 */

import type { CSSProperties } from "react";
import type { TechLogo } from "@/lib/tech-icons";

/** Seconds one logo takes to cross, so long and short stacks move at the same pace. */
const SECONDS_PER_ITEM = 3.2;

/** Shortest loop, so a two-item stack does not race. */
const MIN_SECONDS = 14;

/**
 * Tech stack marquee. Server component; the motion is a CSS animation, so
 * no JavaScript runs. The row is drawn twice and shifted by half its width
 * for a seamless loop; the copy is hidden from assistive technology. It
 * pauses on hover, and with reduced motion it stops and wraps instead.
 *
 * @param props.items - Technologies with their logos, in order. Renders
 *                      nothing when empty.
 * @param props.label - Accessible name of the list.
 * @returns The marquee, or null.
 * @example
 * <TechMarquee items={techLogos(project.tech, skills)} />
 */
export function TechMarquee({ items, label = "Tech stack" }: { items: readonly TechLogo[]; label?: string }): React.JSX.Element | null {
  if (items.length === 0) return null;
  const duration = Math.max(MIN_SECONDS, items.length * SECONDS_PER_ITEM);
  const style = { "--tech-marquee-duration": `${duration}s` } as CSSProperties;
  return (
    <div className="tech-marquee" style={style}>
      <ul className="tech-marquee-track" aria-label={label}>
        {[...items, ...items].map((item, i) => {
          const copy = i >= items.length;
          return (
            <li key={`${item.name}-${i}`} className="tech-marquee-item" aria-hidden={copy || undefined} data-copy={copy || undefined}>
              {item.icon ? (
                <img className="tech-marquee-icon" src={item.icon} alt="" width={20} height={20} loading="lazy" decoding="async" />
              ) : null}
              <p className="framer-text framer-styles-preset-v1zc9k">
                <span style={{ "--framer-text-color": "var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))" } as CSSProperties} className="framer-text">
                  {item.name}
                </span>
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
