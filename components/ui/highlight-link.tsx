/**
 * @file highlight-link.tsx
 * @description The lime "VIEW THE WORK ▸▸" action: a highlighter slab behind
 * uppercase text that inverts on hover/focus. Handles internal routes,
 * external links (new tab, `rel=noopener`) and mailto.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import Link from "next/link";
import { DoubleArrow } from "@/components/ui/icons";
import { RollText } from "@/components/ui/roll-text";
import { cn } from "@/lib/utils";

interface HighlightLinkProps {
  href: string;
  label: string;
  tone?: "lime" | "ink";
  className?: string;
}

export function HighlightLink({ href, label, tone = "lime", className }: HighlightLinkProps) {
  const external = /^https?:\/\//.test(href);
  const content = (
    <>
      <RollText text={label} />
      <DoubleArrow />
    </>
  );
  const classes = cn("btn-highlight text-[clamp(1.125rem,0.9rem+0.9vw,1.75rem)]", className);
  if (external || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes} data-tone={tone} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} data-tone={tone}>
      {content}
    </Link>
  );
}
