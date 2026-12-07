/**
 * @file CredentialFilter.tsx
 * @description Kind filter (all / badges / certificates) above the
 *              credentials grid.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

"use client";

import { useState, type ReactNode } from "react";
import type { Credential } from "@/content/contracts";
import { CREDENTIAL_LABELS } from "@/lib/credentials";

type Filter = "all" | Credential["kind"];

/**
 * Wraps the server-rendered grid and filters it with CSS (`data-filter` on
 * the wrapper), so every card stays in the HTML for search engines and no
 * card re-renders on a click. The buttons only show when both kinds exist.
 *
 * State: the chosen filter. Client-only.
 *
 * @param props.counts - Credentials per kind.
 * @param props.children - The grid.
 * @returns The filter bar and the grid.
 * @example
 * <CredentialFilter counts={{ all: 3, badge: 1, certificate: 2 }}><ul>…</ul></CredentialFilter>
 */
export function CredentialFilter({ counts, children }: { counts: Record<Filter, number>; children: ReactNode }): React.JSX.Element {
  const [filter, setFilter] = useState<Filter>("all");
  const options: Filter[] = ["all", "badge", "certificate"];
  return (
    <div className="cred-filtered" data-filter={filter}>
      {counts.badge > 0 && counts.certificate > 0 && (
        <div className="cred-filter" role="group" aria-label={CREDENTIAL_LABELS.filter}>
          {options.map((option) => (
            <button key={option} type="button" className="cred-filter-option" aria-pressed={filter === option} onClick={() => setFilter(option)}>
              {CREDENTIAL_LABELS[option]}
              <span className="cred-filter-count">{counts[option]}</span>
            </button>
          ))}
        </div>
      )}
      {children}
    </div>
  );
}
