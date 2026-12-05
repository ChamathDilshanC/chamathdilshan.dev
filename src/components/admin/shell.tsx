/**
 * @file shell.tsx
 * @description The admin frame: session check, grouped collapsible sidebar,
 * mobile sheet, breadcrumbs, command palette and theme switch. The session
 * check here is a convenience redirect; the API authorizes every request.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-05
 */
"use client";

import {
  ChevronRightIcon,
  ExternalLinkIcon,
  LogOutIcon,
  MenuIcon,
  MonitorIcon,
  MoonIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  SearchIcon,
  SunIcon,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import useSWR, { SWRConfig } from "swr";
import { Sheet, SheetContent, SheetTitle } from "@/components/admin/shadcn/sheet";
import { ToggleGroup, ToggleGroupItem } from "@/components/admin/shadcn/toggle-group";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/admin/shadcn/tooltip";
import { confirmLeave } from "@/lib/admin/unsaved";
import { AdminApiError, adminFetch, fetcher, type Me } from "@/lib/admin/api";
import { ADMIN, activeEntry, breadcrumbs, NAV_GROUPS } from "@/lib/admin/navigation";
import { useAdminTheme, type Theme } from "@/lib/admin/theme";
import { OWNER_FLAG } from "@/lib/analytics";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { CommandPalette, type Command } from "./command-palette";
import { IconButton, Spinner } from "./ui";

export { ADMIN, ADMIN_NAV } from "@/lib/admin/navigation";

const AdminContext = createContext<Me | null>(null);
export const useAdmin = () => useContext(AdminContext);

export function AdminBrand({ compact }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2 text-black-token">
      <span aria-hidden className="block size-3.5 flex-none rounded-full bg-current [mask:radial-gradient(circle_at_72%_28%,transparent_34%,#000_35%)]" />
      <span className={cn("font-geist text-[15px] leading-none font-extrabold tracking-[-0.02em]", compact && "sr-only")}>
        CHAMATH <span className="ml-1 text-[12px] font-medium tracking-normal text-black-a60">Admin</span>
      </span>
    </span>
  );
}

const COLLAPSED = "pf_admin_sidebar";
const COLLAPSE_EVENT = "pf-admin-sidebar";

function useCollapsed(): [boolean, () => void] {
  const collapsed = useSyncExternalStore(
    (notify) => {
      window.addEventListener(COLLAPSE_EVENT, notify);
      return () => window.removeEventListener(COLLAPSE_EVENT, notify);
    },
    () => window.localStorage.getItem(COLLAPSED) === "1",
    () => false,
  );
  const toggle = () => {
    window.localStorage.setItem(COLLAPSED, collapsed ? "0" : "1");
    window.dispatchEvent(new Event(COLLAPSE_EVENT));
  };
  return [collapsed, toggle];
}

function Navigation({ collapsed, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  const current = activeEntry(usePathname());
  return (
    <nav aria-label="Admin" className="flex flex-col gap-4">
      {NAV_GROUPS.map((group) => (
        <div key={group.title} className="flex flex-col gap-0.5">
          <p className={cn("px-3 pb-1 text-[11px] font-semibold tracking-[0.06em] text-black-a60 uppercase", collapsed && "sr-only")}>{group.title}</p>
          {group.items.map(({ href, label, icon: Icon }) => {
            const active = current?.href === href;
            const link = (
              <Link
                key={href}
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-8.5 items-center gap-2.5 rounded-[7px] px-3 text-[13.5px] transition-colors",
                  collapsed && "justify-center px-0",
                  active ? "bg-primary font-medium text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                <Icon className="size-4.5 flex-none" strokeWidth={1.75} aria-hidden />
                <span className={cn("truncate", collapsed && "sr-only")}>{label}</span>
              </Link>
            );
            // Icons alone need their name on hover and keyboard focus.
            return collapsed ? (
              <Tooltip key={href}>
                <TooltipTrigger asChild>{link}</TooltipTrigger>
                <TooltipContent side="right" sideOffset={6}>
                  {label}
                </TooltipContent>
              </Tooltip>
            ) : (
              link
            );
          })}
        </div>
      ))}
    </nav>
  );
}

function Account({ me, collapsed, onSignOut }: { me: Me; collapsed?: boolean; onSignOut: () => void }) {
  return (
    <div className="flex flex-col gap-1 border-t border-black-a10 pt-3">
      <a
        href="/"
        target="_blank"
        rel="noreferrer"
        title={collapsed ? "View site" : undefined}
        className={cn("flex h-8.5 items-center gap-2.5 rounded-[7px] px-3 text-[13.5px] text-black-a60 hover:bg-black-a10 hover:text-black-token", collapsed && "justify-center px-0")}
      >
        <ExternalLinkIcon className="size-4.5 flex-none" strokeWidth={1.75} aria-hidden />
        <span className={cn(collapsed && "sr-only")}>View site</span>
      </a>
      <div className={cn("flex items-center gap-2.5 px-3 py-1", collapsed && "flex-col px-0")}>
        <span aria-hidden className="flex size-8 flex-none items-center justify-center rounded-full bg-black-a10 text-[12px] font-semibold uppercase">
          {(me.name || me.email).charAt(0)}
        </span>
        <span className={cn("flex min-w-0 flex-1 flex-col", collapsed && "sr-only")}>
          <span className="truncate text-[12.5px]">{me.name || "Owner"}</span>
          <span className="truncate text-[11.5px] text-black-a60">{me.email}</span>
        </span>
        <IconButton label="Sign out" onClick={onSignOut}>
          <LogOutIcon className="size-4" />
        </IconButton>
      </div>
    </div>
  );
}

const THEMES: Array<{ value: Theme; label: string; icon: typeof SunIcon }> = [
  { value: "light", label: "Light theme", icon: SunIcon },
  { value: "dark", label: "Dark theme", icon: MoonIcon },
  { value: "system", label: "System theme", icon: MonitorIcon },
];

function ThemeSwitch({ theme, onChange }: { theme: Theme; onChange: (theme: Theme) => void }) {
  return (
    <ToggleGroup type="single" aria-label="Theme" value={theme} onValueChange={(next) => next && onChange(next as Theme)} spacing={0.5} className="w-fit rounded-[9px] border p-0.5">
      {THEMES.map(({ value, label, icon: Icon }) => (
        <ToggleGroupItem key={value} value={value} aria-label={label} title={label} className="size-7 min-w-7 cursor-pointer rounded-[7px]! px-0 text-muted-foreground data-[state=on]:text-foreground">
          <Icon className="size-4" aria-hidden />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

function Breadcrumbs() {
  const trail = breadcrumbs(usePathname());
  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex min-w-0 items-center gap-1.5 text-[13px]">
        {trail.map((crumb, i) => (
          <li key={crumb.label} className="flex min-w-0 items-center gap-1.5">
            {i > 0 ? <ChevronRightIcon className="size-3.5 flex-none text-black-a60" aria-hidden /> : null}
            {crumb.href ? (
              <Link href={crumb.href} className="truncate text-black-a60 hover:text-black-token">
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page" className="truncate font-medium">
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Frame({ me, children }: { me: Me; children: ReactNode }) {
  const router = useRouter();
  const [theme, setTheme] = useAdminTheme();
  const [collapsed, toggleCollapsed] = useCollapsed();
  const [menu, setMenu] = useState(false);
  const [searching, setSearching] = useState(false);

  // The owner's own browsing is not a visit.
  useEffect(() => window.localStorage.setItem(OWNER_FLAG, "1"), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // The editor uses Ctrl+K for links while it has focus.
      if (event.defaultPrevented) return;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearching((current) => !current);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const signOut = useMemo(
    () => async () => {
      if (!confirmLeave()) return;
      try {
        await adminFetch("/api/auth/logout", { method: "POST" });
      } catch {
        /* the session is gone either way */
      }
      router.replace(`${ADMIN}/login`);
    },
    [router],
  );

  const actions = useMemo<Command[]>(
    () => [
      { id: "theme", label: "Switch between light and dark", hint: "Action", keywords: "theme appearance", run: () => setTheme(document.documentElement.dataset.adminTheme === "dark" ? "light" : "dark") },
      { id: "view", label: "View the public site", hint: "Action", run: () => window.open("/", "_blank", "noopener") },
      { id: "logout", label: "Sign out", hint: "Action", run: () => void signOut() },
    ],
    [setTheme, signOut],
  );

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex min-h-svh bg-neutral-50 text-black-token">
        <a href="#admin-main" className="fixed top-2 left-2 z-[60] -translate-y-16 rounded-[6px] bg-black-token px-3 py-2 text-[13px] text-white-token focus:translate-y-0">
          Skip to content
        </a>

        <aside className={cn("sticky top-0 hidden h-svh flex-none flex-col gap-4 border-r border-black-a10 bg-white-token p-3 l:flex", collapsed ? "w-17" : "w-64")}>
          <div className={cn("flex h-9 items-center justify-between gap-2 px-2", collapsed && "justify-center px-0")}>
            {collapsed ? null : (
              <Link href={`${ADMIN}/dashboard`}>
                <AdminBrand />
              </Link>
            )}
            <IconButton label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed} onClick={toggleCollapsed}>
              {collapsed ? <PanelLeftOpenIcon className="size-4.5" /> : <PanelLeftCloseIcon className="size-4.5" />}
            </IconButton>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <Navigation collapsed={collapsed} />
          </div>
          <Account me={me} collapsed={collapsed} onSignOut={() => void signOut()} />
        </aside>

        <Sheet open={menu} onOpenChange={setMenu}>
          <SheetContent side="left" showCloseButton={false} aria-describedby={undefined} className="w-72 max-w-[85vw] gap-4 p-3">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <div className="flex items-center justify-between px-2">
              <AdminBrand />
              <IconButton label="Close menu" onClick={() => setMenu(false)}>
                <XIcon className="size-4.5" />
              </IconButton>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <Navigation onNavigate={() => setMenu(false)} />
            </div>
            <div className="px-2 m:hidden">
              <ThemeSwitch theme={theme} onChange={setTheme} />
            </div>
            <Account me={me} onSignOut={() => void signOut()} />
          </SheetContent>
        </Sheet>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-black-a10 bg-white-token/90 px-3 backdrop-blur m:px-6">
            <IconButton label="Open menu" className="l:hidden" onClick={() => setMenu(true)}>
              <MenuIcon className="size-5" />
            </IconButton>
            <Breadcrumbs />
            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearching(true)}
                aria-keyshortcuts="Control+K Meta+K"
                className="flex h-8.5 cursor-pointer items-center gap-2 rounded-[8px] px-2.5 text-[12.5px] text-black-a60 ring-1 ring-black-a10 hover:text-black-token"
              >
                <SearchIcon className="size-4" aria-hidden />
                <span className="sr-only m:not-sr-only">Search</span>
                <kbd className="hidden rounded border border-black-a10 px-1 font-plex text-[10.5px] m:inline">Ctrl K</kbd>
              </button>
              <div className="hidden m:block">
                <ThemeSwitch theme={theme} onChange={setTheme} />
              </div>
            </div>
          </header>
          <main id="admin-main" tabIndex={-1} className="mx-auto flex w-full max-w-[1500px] flex-col gap-7 px-4 py-7 outline-none m:px-8 m:py-9">
            {children}
          </main>
        </div>

        <CommandPalette open={searching} onClose={() => setSearching(false)} actions={actions} />
      </div>
    </TooltipProvider>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { data: me, error } = useSWR<Me>("/api/auth/me", fetcher, {
    revalidateOnFocus: true,
    shouldRetryOnError: false,
  });

  const unauthorized = error instanceof AdminApiError && error.status === 401;
  useEffect(() => {
    if (unauthorized) router.replace(`${ADMIN}/login`);
  }, [unauthorized, router]);

  if (!me) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-neutral-50">
        {error && !unauthorized ? (
          <p role="alert" className="max-w-80 text-center text-[13.5px] text-black-a60">
            {error.message}
          </p>
        ) : (
          <Spinner label="Checking your session" />
        )}
      </div>
    );
  }

  return (
    <SWRConfig
      value={{
        fetcher,
        onError: (err) => {
          if (err instanceof AdminApiError && err.status === 401) {
            toast.error("Signed out", { description: "Your session ended. Sign in again." });
            router.replace(`${ADMIN}/login`);
          }
        },
      }}
    >
      <AdminContext.Provider value={me}>
        <Frame me={me}>{children}</Frame>
      </AdminContext.Provider>
    </SWRConfig>
  );
}
