/**
 * @file command-palette.tsx
 * @description Global admin search (Ctrl/Cmd+K): jumps to modules, sections,
 * projects and articles, and runs a few actions. Content is only fetched once
 * the palette is opened.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import { IconSearch } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import useSWR from "swr";
import type { PostOut, ProjectOut, SectionSummary } from "@/lib/admin/api";
import { ADMIN, ADMIN_NAV } from "@/lib/admin/navigation";
import { matches } from "@/lib/admin/search";
import { confirmLeave } from "@/lib/admin/unsaved";
import { cn } from "@/lib/utils";

export type Command = { id: string; label: string; hint: string; keywords?: string; run: () => void };

/**
 * @param open - Whether the palette is shown.
 * @param onClose - Called on Escape, backdrop click or after a command runs.
 * @param actions - Shell actions (theme, sign out) offered alongside content.
 */
export function CommandPalette({ open, onClose, actions }: { open: boolean; onClose: () => void; actions: Command[] }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label="Search the admin"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      className="m-auto mt-[12svh] w-[calc(100vw-32px)] max-w-150 overflow-hidden rounded-[12px] bg-white-token p-0 text-black-token shadow-2xl ring-1 ring-black-a10 backdrop:bg-black/50"
    >
      {open ? <Palette onClose={onClose} actions={actions} /> : null}
    </dialog>
  );
}

function Palette({ onClose, actions }: { onClose: () => void; actions: Command[] }) {
  const router = useRouter();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const sections = useSWR<SectionSummary[]>("/api/admin/sections");
  const projects = useSWR<ProjectOut[]>("/api/admin/projects");
  const posts = useSWR<PostOut[]>("/api/admin/posts");

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => {
      if (confirmLeave()) router.push(href);
    };
    return [
      ...ADMIN_NAV.map((entry) => ({ id: entry.href, label: entry.label, hint: "Go to", keywords: entry.keywords, run: go(entry.href) })),
      { id: "new-project", label: "New project", hint: "Action", run: go(`${ADMIN}/projects/new`) },
      { id: "new-article", label: "New article", hint: "Action", keywords: "post thought", run: go(`${ADMIN}/blog/new`) },
      ...actions,
      ...(sections.data ?? []).map((s) => ({ id: `s-${s.key}`, label: s.title, hint: s.group, keywords: `${s.key} ${s.description}`, run: go(`${ADMIN}/sections/${s.key}`) })),
      ...(projects.data ?? []).map((p) => ({ id: `p-${p.id}`, label: p.title, hint: "Project", keywords: p.slug, run: go(`${ADMIN}/projects/${p.id}`) })),
      ...(posts.data ?? []).map((p) => ({ id: `a-${p.id}`, label: p.title, hint: "Article", keywords: p.slug, run: go(`${ADMIN}/blog/${p.id}`) })),
    ];
  }, [actions, posts.data, projects.data, router, sections.data]);

  const found = commands.filter((c) => matches(query, `${c.label} ${c.hint} ${c.keywords ?? ""}`)).slice(0, 40);
  const active = Math.min(index, Math.max(0, found.length - 1));

  const choose = (command: Command | undefined) => {
    if (!command) return;
    onClose();
    command.run();
  };

  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  return (
    <div className="flex max-h-[60svh] flex-col">
      <label className="flex items-center gap-3 border-b border-black-a10 px-4">
        <IconSearch className="size-4.5 text-black-a60" aria-hidden />
        <span className="sr-only">Search</span>
        <input
          autoFocus
          value={query}
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={found.length ? `${listId}-${active}` : undefined}
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setIndex(Math.min(found.length - 1, active + 1));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setIndex(Math.max(0, active - 1));
            } else if (event.key === "Enter") {
              event.preventDefault();
              choose(found[active]);
            }
          }}
          placeholder="Search modules, sections, projects, articles…"
          className="h-12 w-full bg-transparent text-[14px] outline-none placeholder:text-black-a60"
        />
      </label>
      <ul id={listId} role="listbox" aria-label="Results" className="overflow-y-auto p-1.5">
        {found.map((command, i) => (
          <li key={command.id} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
            <button
              type="button"
              tabIndex={-1}
              onMouseMove={() => setIndex(i)}
              onClick={() => choose(command)}
              className={cn("flex w-full cursor-pointer items-center justify-between gap-4 rounded-[7px] px-3 py-2.5 text-left text-[13.5px]", i === active && "bg-black-a10")}
            >
              <span className="truncate">{command.label}</span>
              <span className="flex-none text-[12px] text-black-a60">{command.hint}</span>
            </button>
          </li>
        ))}
        {found.length === 0 ? <li className="px-3 py-6 text-center text-[13px] text-black-a60">No matches.</li> : null}
      </ul>
    </div>
  );
}
