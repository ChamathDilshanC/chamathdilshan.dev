/**
 * @file phone-menu.ts
 * @description Phone navigation menu. The navigation component has two
 *              phone variants, "Phone - Closed" and "Phone - Expanded";
 *              tapping the menu button switches between them:
 *              - the bar's backdrop grows to cover the screen (CSS of the
 *                expanded variant class, animated with FLIP),
 *              - the link list fades in and un-blurs,
 *              - the links rise in one after another (0.1 s stagger),
 *              - the two-line icon morphs into its "close" variant,
 *              - a divider line, rendered only in the expanded variant,
 *                draws in between the primary and secondary links.
 *              Closing reverses the variant after a 100 ms delay, like the
 *              original `onTap` handler.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { animate } from "motion";
import { FxNode } from "../fx-node";
import { isRendered } from "../observe";
import type { Cleanup, FxTarget, FxTransition } from "../types";
import { switchVariant } from "./variants";

const NAV = "nav.framer-LvqtL";
const MENU = ".framer-18fo7v1";
const TOGGLE = ".framer-u8umlp";

const NAV_VARIANTS = { closed: "framer-v-l0tesr", open: "framer-v-1foczkq" } as const;
const ICON = { component: "framer-WzYnb", closed: "framer-v-763lt6", open: "framer-v-yisfly" } as const;
const LINE = { component: "framer-rUASS", obscured: "framer-v-1djmaao", visible: "framer-v-jkgpt5" } as const;

/** Menu list fade/blur transition (navigation component transition). */
const MENU_TRANSITION = { duration: 0.6, ease: [0, 0.85, 0.56, 1] as const };
/** Start state of each link before it rises in. */
const ITEM_ENTER: FxTarget = { opacity: 0, y: 20 };

/**
 * Staggered transition of the n-th link (delays 0, 0.1, … 0.7 s).
 *
 * @param {number} index - Link position in the menu.
 * @returns {FxTransition} Tween transition.
 */
const itemTransition = (index: number): FxTransition => ({
  type: "tween",
  delay: index * 0.1,
  duration: 1,
  ease: [0, 0.72, 0.34, 0.93],
});

/**
 * Whether an element is one of the phone menu links, which this module
 * animates itself (the generic in-view reveal must skip them).
 *
 * @param {Element} el - Element carrying `data-fx`.
 * @returns {boolean} `true` for links inside a phone navigation menu.
 */
export function isPhoneMenuItem(el: Element): boolean {
  return !!el.closest(MENU) && !!el.closest(NAV)?.querySelector(TOGGLE);
}

/**
 * Builds the divider shown between primary and secondary links when the
 * menu is expanded (a "Line" component rotated 180° so it draws from the right).
 *
 * @returns {{ container: HTMLElement; line: HTMLElement }} Container and line component root.
 */
function createDivider(): { container: HTMLElement; line: HTMLElement } {
  const container = document.createElement("div");
  container.className = "framer-htnwra-container";
  container.style.transform = "rotate(180deg)";
  const line = document.createElement("div");
  line.className = `${LINE.component} framer-1djmaao ${LINE.obscured}`;
  line.dataset.framerName = "Start";
  line.style.height = "100%";
  line.style.width = "100%";
  const fill = document.createElement("div");
  fill.className = "framer-1dzriyq";
  fill.dataset.framerName = "Line";
  fill.style.backgroundColor = "var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))";
  line.appendChild(fill);
  container.appendChild(line);
  return { container, line };
}

/**
 * Wires one phone navigation bar.
 *
 * @param {HTMLElement} nav - Navigation component root (phone variant).
 * @param {boolean} reduced - Reduced motion: switch states without animation.
 * @returns {Cleanup} Removes listeners and closes the menu.
 */
function attach(nav: HTMLElement, reduced: boolean): Cleanup {
  const toggle = nav.querySelector<HTMLElement>(TOGGLE);
  const menu = nav.querySelector<HTMLElement>(MENU);
  if (!toggle || !menu) return () => undefined;
  const items = Array.from(menu.querySelectorAll<HTMLElement>("[data-fx]"));
  const icon = nav.querySelector<HTMLElement>(`.${ICON.component}`);
  const iconTop = icon?.querySelector<HTMLElement>(".framer-9asrxg");
  const iconMid = icon?.querySelector<HTMLElement>(".framer-mcw3g");
  const secondary = menu.querySelector<HTMLElement>(".framer-1aw7spn");
  let divider: HTMLElement | null = null;
  let open = false;
  let closeTimer: number | undefined;

  // Move the server-rendered centring transform of the icon's top bar onto
  // `translate` (see `setIcon`).
  if (iconTop) {
    iconTop.style.transform = "";
    iconTop.style.translate = "-50% -50%";
  }

  toggle.setAttribute("role", "button");
  toggle.setAttribute("aria-label", "Toggle menu");
  toggle.setAttribute("aria-expanded", "false");

  const setIcon = (expanded: boolean) => {
    if (!icon) return;
    const from = expanded ? ICON.closed : ICON.open;
    const to = expanded ? ICON.open : ICON.closed;
    const apply = () => {
      // The icon's transform template differs per variant (centred vs.
      // top-aligned bars). It is expressed with the independent `translate`
      // property so the FLIP animation, which writes `transform`, cannot clobber it.
      if (iconTop) iconTop.style.translate = expanded ? "-50% 0" : "-50% -50%";
      if (iconMid) iconMid.style.translate = expanded ? "-50% 0" : "";
      icon.dataset.framerName = expanded ? "Variant 2" : "From";
    };
    if (reduced) {
      icon.classList.replace(from, to);
      apply();
    } else {
      apply();
      switchVariant(icon, ICON.component, from, to);
    }
  };

  const openMenu = () => {
    open = true;
    toggle.setAttribute("aria-expanded", "true");
    if (reduced) nav.classList.replace(NAV_VARIANTS.closed, NAV_VARIANTS.open);
    else switchVariant(nav, "framer-LvqtL", NAV_VARIANTS.closed, NAV_VARIANTS.open);
    nav.dataset.framerName = "Phone - Expanded";
    setIcon(true);

    if (reduced) {
      menu.style.opacity = "1";
      menu.style.filter = "blur(0px)";
    } else {
      animate(menu, { opacity: 1, filter: "blur(0px)" }, MENU_TRANSITION);
      items.forEach((item, i) => {
        const node = FxNode.for(item);
        node.set("styleAppear", ITEM_ENTER);
        void node.to("styleAppear", undefined, itemTransition(i));
      });
    }

    if (secondary && !divider) {
      const { container, line } = createDivider();
      divider = container;
      secondary.before(container);
      if (reduced) line.classList.replace(LINE.obscured, LINE.visible);
      else requestAnimationFrame(() => switchVariant(line, LINE.component, LINE.obscured, LINE.visible));
    }
  };

  const closeMenu = () => {
    open = false;
    toggle.setAttribute("aria-expanded", "false");
    if (reduced) nav.classList.replace(NAV_VARIANTS.open, NAV_VARIANTS.closed);
    else switchVariant(nav, "framer-LvqtL", NAV_VARIANTS.open, NAV_VARIANTS.closed);
    nav.dataset.framerName = "Phone - Closed";
    setIcon(false);
    if (reduced) menu.style.opacity = "0";
    else animate(menu, { opacity: 0 }, MENU_TRANSITION);
    divider?.remove();
    divider = null;
  };

  const onTap = (e: Event) => {
    e.preventDefault();
    if (!open) openMenu();
    else {
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(closeMenu, 100);
    }
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") onTap(e);
  };

  toggle.addEventListener("click", onTap);
  toggle.addEventListener("keydown", onKey);
  return () => {
    window.clearTimeout(closeTimer);
    toggle.removeEventListener("click", onTap);
    toggle.removeEventListener("keydown", onKey);
    if (open) closeMenu();
  };
}

/**
 * Initialises every rendered phone navigation menu inside `root`.
 *
 * @param {ParentNode} root - Subtree to scan.
 * @param {boolean} reduced - Reduced-motion mode.
 * @returns {Cleanup} Detaches every menu.
 * @example
 * const stop = initPhoneMenu(document, prefersReducedMotion());
 */
export function initPhoneMenu(root: ParentNode, reduced: boolean): Cleanup {
  const cleanups = Array.from(root.querySelectorAll<HTMLElement>(NAV))
    .filter((nav) => isRendered(nav) && nav.querySelector(TOGGLE))
    .map((nav) => attach(nav, reduced));
  return () => cleanups.forEach((c) => c());
}
