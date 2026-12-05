/**
 * @file nav.ts
 * @description Navigation helpers shared by the header, mobile menu and tests.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */

/**
 * True when `href` is the current section, so "/work/docmind" keeps "Work"
 * highlighted. Home only matches itself; otherwise every path would.
 *
 * @param pathname - The current URL path.
 * @param href - A navigation item's target.
 */
export function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
