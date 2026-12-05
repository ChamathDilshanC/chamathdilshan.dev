/**
 * @file search.ts
 * @description Word matching shared by the command palette and list filters.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

/**
 * @param query - What was typed.
 * @param text - The text searched.
 * @returns True when every typed word appears somewhere in the text.
 * @example matches("pro stu", "GitHub AI Studio projects") // true
 */
export function matches(query: string, text: string): boolean {
  const haystack = text.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}
