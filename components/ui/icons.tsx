/**
 * @file icons.tsx
 * @description The handful of line icons the editorial design uses, drawn
 * inline so they inherit `currentColor` and cost no extra requests. All are
 * decorative (`aria-hidden`); the control that contains one carries the
 * accessible name.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-04
 */
import type { SocialNetwork } from "@/content/contracts";
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = { "aria-hidden": true, focusable: false } as const;

/** "▸▸" double play arrow used on highlight actions. */
export function DoubleArrow(props: IconProps) {
  return (
    <svg viewBox="0 0 24 12" width="1.2em" height="0.6em" fill="currentColor" {...base} {...props}>
      <path d="M0 0 L10 6 L0 12 Z M12 0 L22 6 L12 12 Z" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg viewBox="0 0 32 20" width="32" height="20" fill="none" stroke="currentColor" strokeWidth="1.4" {...base} {...props}>
      <path d="M0 10h30M21 1l9 9-9 9" />
    </svg>
  );
}

export function ArrowUp(props: IconProps) {
  return (
    <svg viewBox="0 0 20 24" width="16" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" {...base} {...props}>
      <path d="M10 24V2M2 10l8-8 8 8" />
    </svg>
  );
}

/** Diagonal arrow for external links. */
export function ArrowUpRight(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="0.75em" height="0.75em" fill="none" stroke="currentColor" strokeWidth="1.8" {...base} {...props}>
      <path d="M3 13L13 3M5 3h8v8" />
    </svg>
  );
}

export function PlayCircle(props: IconProps) {
  return (
    <svg viewBox="0 0 36 36" width="36" height="36" {...base} {...props}>
      <circle cx="18" cy="18" r="18" fill="currentColor" />
      <path d="M14 11l12 7-12 7z" fill="var(--icon-contrast, #81ff28)" />
    </svg>
  );
}

export function FolderIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 14" width="16" height="14" fill="none" stroke="currentColor" strokeWidth="1.2" {...base} {...props}>
      <path d="M1 2.5h5l1.5 1.5H15v8.5H1z M1 5.5h14" />
    </svg>
  );
}

/** Tiny barcode glyph used beside category labels. */
export function BarsGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 12 10" width="12" height="10" fill="currentColor" {...base} {...props}>
      <path d="M0 0h1.5v10H0zM3 0h1.5v10H3zM6 0h1v10H6zM8.5 0h1.5v10H8.5zM11 0h1v10h-1z" />
    </svg>
  );
}

/** Four-step level glyph under the hero phase labels (first step lit). */
export function LevelGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 15 4" width="15" height="4" {...base} {...props}>
      <rect width="5" height="4" fill="var(--color-lime)" />
      <rect x="6" width="2" height="4" fill="currentColor" opacity="0.5" />
      <rect x="9" width="2" height="4" fill="currentColor" opacity="0.5" />
      <rect x="12" width="2" height="4" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

/** Stacked short lines with one lime tick (module index rows). */
export function LinesGlyph({ active = 2, ...props }: IconProps & { active?: number }) {
  return (
    <svg viewBox="0 0 32 46" width="32" height="46" {...base} {...props}>
      {[0, 1, 2, 3, 4].map((row) => (
        <rect
          key={row}
          y={row * 10}
          width={row === active ? 32 : 16}
          height="1.5"
          fill={row === active ? "var(--color-lime)" : "currentColor"}
          opacity={row === active ? 0.7 : 0.55}
        />
      ))}
    </svg>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...base} {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" {...base} {...props}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="M3 6l9 7 9-7" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" {...base} {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="2" />
      <path d="M7.5 10v7M7.5 7v.01M11.5 17v-7M11.5 13a3 3 0 0 1 6 0v4" />
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" {...base} {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19M12 2.5c3 3.2 3 15.8 0 19M12 2.5c-3 3.2-3 15.8 0 19" />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" {...base} {...props}>
      <path d="M3.5 3.5h4.6l12.4 17h-4.6Z" />
      <path d="m3.8 20.5 6.9-7.3M20.2 3.5l-6.9 7.3" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" {...base} {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M17.4 6.6v.01" />
    </svg>
  );
}

export function YouTubeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" {...base} {...props}>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function VimeoIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" {...base} {...props}>
      <path d="M2.5 8.5 6 6.4c1.7-.9 2.6.2 3 2.6l1.1 6.4c.6 2.4 1.6 3.6 3.2 2.8 2.6-1.4 7.4-6.9 8.1-10.7.5-3.2-4.6-3.9-5.9.2 2.6-1.1 3.7.4 1.6 3.4" />
    </svg>
  );
}

/** Icon for a social network. */
export function SocialIcon({ network, ...props }: IconProps & { network: SocialNetwork }) {
  switch (network) {
    case "x":
      return <XIcon {...props} />;
    case "instagram":
      return <InstagramIcon {...props} />;
    case "youtube":
      return <YouTubeIcon {...props} />;
    case "vimeo":
      return <VimeoIcon {...props} />;
    case "github":
      return <GitHubIcon {...props} />;
    case "linkedin":
      return <LinkedInIcon {...props} />;
    case "email":
      return <MailIcon {...props} />;
    default:
      return <GlobeIcon {...props} />;
  }
}
