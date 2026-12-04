/**
 * @file site-header.tsx
 * @description Fixed 60px header (reference §4): lower-case wordmark left,
 * rolling uppercase links right. `mix-blend-mode: difference` keeps it legible
 * over black, white, lime and photography without per-section colour logic.
 *
 * Below 810px the links collapse into the white circle button that opens the
 * blurred full-screen menu (reference motion 8.8). The menu is a sibling of
 * the header, not a child, so it is not affected by the blend mode.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-04
 */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import type { LinkItem, MediaAsset, NavigationItem } from "@/content/contracts";
import { RollText } from "@/components/ui/roll-text";
import { cn } from "@/lib/utils";
import { isActive } from "@/lib/nav";

interface SiteHeaderProps {
  wordmark: string;
  /** Logo artwork shown instead of the text wordmark when set. */
  logo: MediaAsset | null;
  name: string;
  primary: NavigationItem[];
  secondary: LinkItem[];
}


/** Elements that stay reachable while the menu is open. */
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SiteHeader({ wordmark, logo, name, primary, secondary }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  // Close when navigation completes (a menu link was followed). Adjusting
  // state while rendering is React's recommended pattern for this.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const page = [document.getElementById("main-content"), document.getElementById("site-footer")];
    // Page content behind the menu leaves the tab order and the
    // accessibility tree; scrolling it is locked.
    page.forEach((element) => element?.setAttribute("inert", ""));
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
        return;
      }
      if (event.key !== "Tab" || !menuRef.current || !buttonRef.current) return;
      // Trap focus within the toggle button and the menu links.
      const items = [buttonRef.current, ...menuRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    // A resize past the tablet breakpoint hides the toggle; close the menu.
    const desktop = window.matchMedia("(min-width: 810px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) close(false);
    };
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      page.forEach((element) => element?.removeAttribute("inert"));
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open, close]);

  const desktopLinks = primary.filter((item) => item.key !== "home");

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex h-[60px] items-center justify-between px-6 text-white mix-blend-difference">
        <Link
          href="/"
          className="text-[1.75rem] leading-none font-bold tracking-[-0.06em] m:text-[2.125rem]"
          aria-label={`${name} — home`}
        >
          {logo ? (
            // Fixed-height artwork from the CMS; may be SVG, which next/image does not optimise.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo.src} alt="" height={30} className="h-[26px] w-auto transition-opacity duration-300 hover:opacity-70 m:h-[30px]" />
          ) : (
            <RollText text={wordmark} />
          )}
        </Link>

        <nav aria-label="Primary" className="hidden m:block">
          <ul className="flex items-center gap-3">
            {desktopLinks.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="block py-2 text-body leading-none font-bold tracking-[-0.04em] uppercase"
                  >
                    <RollText text={item.label} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="group relative grid size-11 place-items-center m:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {/* A solid circle that splits into two dots when open. */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute size-8 rounded-full bg-white transition-[transform,opacity] duration-500 ease-editorial",
              open && "scale-0 opacity-0",
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "absolute size-2.5 rounded-full bg-white transition-transform duration-500 ease-editorial",
              open ? "-translate-y-[7px]" : "scale-0",
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "absolute size-2.5 rounded-full bg-white transition-transform duration-500 ease-editorial",
              open ? "translate-y-[7px]" : "scale-0",
            )}
          />
        </button>
      </header>

      <div
        ref={menuRef}
        id={menuId}
        data-open={open}
        className="mobile-menu fixed inset-0 z-[40] bg-ink/55 px-6 pt-[84px] text-white backdrop-blur-xl m:hidden"
      >
        <nav aria-label="Menu" className="flex flex-col items-end text-right">
          <ul className="flex flex-col items-end">
            {primary.map((item, index) => (
              <li key={item.key} className="menu-item" style={{ "--i": index } as CSSProperties}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="block text-[2.5rem] leading-[1.3] font-bold tracking-[-0.05em] uppercase"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <span aria-hidden="true" className="menu-item my-3 block h-1 w-[13.5rem] bg-white" style={{ "--i": primary.length } as CSSProperties} />
          <ul className="flex flex-col items-end">
            {[...secondary, { label: "404", href: "/404" }].map((item, index) => (
              <li key={item.href} className="menu-item" style={{ "--i": primary.length + 1 + index } as CSSProperties}>
                <Link
                  href={item.href}
                  className="block text-[1.375rem] leading-[1.6] font-bold tracking-[-0.04em] uppercase"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
