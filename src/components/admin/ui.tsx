/**
 * @file ui.tsx
 * @description The admin's shared controls: buttons, fields, cards, badges,
 * dialogs and formatting helpers. They keep one small API for the panel and
 * draw with the shadcn/ui primitives in components/admin/shadcn.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-05
 */
"use client";

import { CircleAlertIcon, InfoIcon, LoaderCircleIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { cloneElement, isValidElement, useId, type ComponentProps, type ReactElement, type ReactNode } from "react";
import { Alert, AlertDescription } from "@/components/admin/shadcn/alert";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
} from "@/components/admin/shadcn/alert-dialog";
import { Badge as BadgeBase } from "@/components/admin/shadcn/badge";
import { Button as ButtonBase } from "@/components/admin/shadcn/button";
import { Card as CardBase, CardContent } from "@/components/admin/shadcn/card";
import { Checkbox as CheckboxBase } from "@/components/admin/shadcn/checkbox";
import { Dialog as DialogRoot, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/admin/shadcn/dialog";
import { Input as InputBase } from "@/components/admin/shadcn/input";
import { Label } from "@/components/admin/shadcn/label";
import { NativeSelect, NativeSelectOption } from "@/components/admin/shadcn/native-select";
import { Skeleton } from "@/components/admin/shadcn/skeleton";
import { Switch as SwitchBase } from "@/components/admin/shadcn/switch";
import { Textarea as TextareaBase } from "@/components/admin/shadcn/textarea";
import { cn } from "@/lib/utils";

/* --- buttons -------------------------------------------------------------- */

type Variant = "primary" | "secondary" | "ghost" | "danger";

const BASE: Record<Variant, "default" | "outline" | "ghost"> = { primary: "default", secondary: "outline", ghost: "ghost", danger: "outline" };

const tones: Record<Variant, string> = {
  primary: "",
  secondary: "bg-card shadow-none",
  ghost: "text-muted-foreground hover:text-foreground",
  danger: "border-red-200 bg-card text-red-600 shadow-none hover:bg-red-50 hover:text-red-600",
};

const buttonClass = (variant: Variant, size: "sm" | "md", className?: string) =>
  cn(
    "cursor-pointer gap-1.5 rounded-[7px] font-medium tracking-[-0.2px] disabled:opacity-60",
    size === "sm" ? "h-8 px-2.5 text-[12.5px] has-[>svg]:px-2.5" : "h-9.5 px-3.5 text-[13.5px] has-[>svg]:px-3.5",
    tones[variant],
    className,
  );

type ButtonProps = Omit<ComponentProps<"button">, "size"> & {
  variant?: Variant;
  size?: "sm" | "md";
  loading?: boolean;
  icon?: ReactNode;
};

export function Button({ variant = "secondary", size = "md", loading, icon, className, children, disabled, type = "button", ...rest }: ButtonProps) {
  return (
    <ButtonBase type={type} variant={BASE[variant]} disabled={disabled || loading} className={buttonClass(variant, size, className)} {...rest}>
      {loading ? <LoaderCircleIcon className="size-4 animate-spin" aria-hidden /> : icon}
      {children}
    </ButtonBase>
  );
}

export function ButtonLink({
  href,
  variant = "secondary",
  icon,
  children,
  className,
  external,
}: {
  href: string;
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  return (
    <ButtonBase asChild variant={BASE[variant]} className={buttonClass(variant, "md", className)}>
      {external ? (
        <a href={href} target="_blank" rel="noreferrer">
          {icon}
          {children}
        </a>
      ) : (
        <Link href={href}>
          {icon}
          {children}
        </Link>
      )}
    </ButtonBase>
  );
}

const iconButtonClass = "size-8 flex-none cursor-pointer rounded-[7px] text-muted-foreground hover:text-foreground disabled:opacity-40";

export function IconButton({ label, children, className, type = "button", ...rest }: ComponentProps<"button"> & { label: string }) {
  return (
    <ButtonBase type={type} variant="ghost" size="icon-sm" aria-label={label} title={label} className={cn(iconButtonClass, className)} {...rest}>
      {children}
    </ButtonBase>
  );
}

/** An icon-only link that looks like `IconButton`. */
export function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <ButtonBase asChild variant="ghost" size="icon-sm" className={iconButtonClass}>
      <Link href={href} aria-label={label} title={label}>
        {children}
      </Link>
    </ButtonBase>
  );
}

/* --- inputs --------------------------------------------------------------- */

const control = "rounded-[7px] bg-card px-3 text-[13.5px] shadow-none md:text-[13.5px] dark:bg-card";

export function Input({ className, ...rest }: ComponentProps<"input">) {
  return <InputBase className={cn(control, "h-9.5", className)} {...rest} />;
}

export function Textarea({ className, rows = 4, ...rest }: ComponentProps<"textarea">) {
  return <TextareaBase rows={rows} className={cn(control, "field-sizing-fixed min-h-20 resize-y py-2 leading-[1.5]", className)} {...rest} />;
}

/** The platform's own select: fast with long lists and native on phones. */
export function Select({
  value,
  onChange,
  options,
  className,
  id,
  invalid,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  /** Accessible name when no visible label points at the control. */
  label?: string;
  options: Array<{ value: string; label: string }>;
  /** Applied to the wrapper, so width utilities work. */
  className?: string;
  id?: string;
  invalid?: boolean;
}) {
  return (
    <NativeSelect
      id={id}
      value={value}
      aria-label={label}
      aria-invalid={invalid || undefined}
      onChange={(e) => onChange(e.target.value)}
      wrapperClassName={className}
      className={cn(control, "h-9.5 cursor-pointer pr-9")}
    >
      {options.map((option) => (
        <NativeSelectOption key={option.value} value={option.value}>
          {option.label}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}

export function Switch({
  checked,
  onChange,
  label,
  description,
  id,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: ReactNode;
  description?: ReactNode;
  id?: string;
}) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className="flex items-start gap-3">
      <SwitchBase
        id={inputId}
        checked={checked}
        onCheckedChange={onChange}
        aria-describedby={description ? `${inputId}-hint` : undefined}
        className="mt-px cursor-pointer data-[size=default]:h-5 data-[size=default]:w-9"
      />
      <span className="flex flex-col gap-0.5">
        <label htmlFor={inputId} className="cursor-pointer text-[13.5px] font-medium">
          {label}
        </label>
        {description && (
          <span id={`${inputId}-hint`} className="text-[12.5px] leading-[1.45] text-muted-foreground">
            {description}
          </span>
        )}
      </span>
    </div>
  );
}

export function Checkbox({
  checked,
  onChange,
  label,
  children,
  className,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Accessible name for a box with no visible text. */
  label?: string;
  children?: ReactNode;
  className?: string;
}) {
  const id = useId();
  return (
    <span className={cn("flex items-start gap-2", className)}>
      <CheckboxBase id={id} checked={checked} aria-label={label} onCheckedChange={(next) => onChange(next === true)} className="mt-0.5 cursor-pointer bg-card" />
      {children ? (
        <label htmlFor={id} className="min-w-0 cursor-pointer">
          {children}
        </label>
      ) : null}
    </span>
  );
}

/* --- layout --------------------------------------------------------------- */

export function Field({
  label,
  htmlFor,
  description,
  error,
  children,
  aside,
}: {
  label: ReactNode;
  htmlFor?: string;
  description?: ReactNode;
  error?: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  const auto = useId();
  // A lone text control gets the label without every caller inventing an id.
  const lone = !htmlFor && isValidElement<{ id?: string }>(children) && (children.type === Input || children.type === Textarea) && !children.props.id;
  const target = lone ? auto : htmlFor;
  return (
    <div className="flex w-full min-w-0 flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <Label htmlFor={target} className="text-[12.5px] leading-[1.35] tracking-[-0.1px]">
          {label}
        </Label>
        {aside}
      </div>
      {lone ? cloneElement(children as ReactElement<{ id?: string }>, { id: auto }) : children}
      {error ? (
        <p role="alert" className="text-[12px] text-red-600">
          {error}
        </p>
      ) : (
        description && <p className="text-[12px] leading-[1.45] text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

export function Card({ title, description, actions, children, className }: {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <CardBase className={cn("gap-0 rounded-[10px] py-0 shadow-none", className)}>
      {(title || actions) && (
        <header className={cn("flex flex-wrap justify-between gap-3 border-b px-5 py-4", description ? "items-start" : "items-center")}>
          <div className="flex min-w-0 flex-col gap-0.5">
            {title && <h2 className="font-geist text-[15px] font-semibold tracking-[-0.3px]">{title}</h2>}
            {description && <p className="text-[12.5px] leading-[1.45] text-muted-foreground">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </header>
      )}
      <CardContent className="flex flex-col gap-5 p-5">{children}</CardContent>
    </CardBase>
  );
}

export function PageHeader({
  title,
  description,
  actions,
  back,
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col gap-3">
      {back && (
        <Link href={back.href} className="w-fit text-[12.5px] text-muted-foreground transition-colors hover:text-foreground">
          ← {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="font-geist text-[26px] leading-[1.15] font-semibold tracking-[-0.9px]">{title}</h1>
          {description && <p className="max-w-150 text-[13.5px] leading-[1.5] text-muted-foreground">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}

export function Badge({ tone = "neutral", children }: { tone?: "neutral" | "success" | "warning" | "dark"; children: ReactNode }) {
  const styles = {
    neutral: "bg-secondary text-muted-foreground",
    success: "border-emerald-200 bg-emerald-50 text-emerald-700",
    warning: "border-amber-200 bg-amber-50 text-amber-800",
    dark: "bg-primary text-primary-foreground",
  };
  return (
    <BadgeBase variant="secondary" className={cn("h-5.5 text-[11.5px]", styles[tone])}>
      {children}
    </BadgeBase>
  );
}

export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <div role="status" className="flex flex-col gap-3 py-8">
      <span className="flex items-center gap-2 text-[13px] text-muted-foreground">
        <LoaderCircleIcon className="size-4 animate-spin" aria-hidden />
        {label}…
      </span>
      <span aria-hidden className="flex max-w-120 flex-col gap-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </span>
    </div>
  );
}

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-[10px] border border-dashed border-input px-6 py-14 text-center">
      <p className="font-geist text-[15px] font-semibold tracking-[-0.3px]">{title}</p>
      {description && <p className="max-w-90 text-[13px] leading-[1.5] text-muted-foreground">{description}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

export function ErrorBanner({ children }: { children: ReactNode }) {
  return (
    <Alert className="border-red-200 bg-red-50 text-red-700">
      <CircleAlertIcon aria-hidden />
      <AlertDescription className="block text-[13px] leading-[1.5] text-red-700">{children}</AlertDescription>
    </Alert>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return (
    <Alert role="note" className="border-amber-200 bg-amber-50 text-amber-900">
      <InfoIcon aria-hidden />
      <AlertDescription className="block text-[13px] leading-[1.5] text-amber-900">{children}</AlertDescription>
    </Alert>
  );
}

/* --- dialog --------------------------------------------------------------- */

/** A toast is not "outside" the dialog: dismissing one must not close it. */
const keepForToasts = (event: { target: EventTarget | null; preventDefault: () => void }) => {
  if (event.target instanceof Element && event.target.closest("[data-sonner-toaster]")) event.preventDefault();
};

const WIDTHS = { sm: "sm:max-w-110", md: "sm:max-w-160", lg: "sm:max-w-230", xl: "sm:max-w-300" };

const surface = "flex max-h-[calc(100svh-32px)] flex-col gap-0 overflow-hidden rounded-[12px] p-0 shadow-2xl";

/** A modal with a fixed header and footer around a scrolling body. */
export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
}: {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  size?: keyof typeof WIDTHS;
}) {
  return (
    <DialogRoot open={open} onOpenChange={(next) => (next ? undefined : onClose())}>
      <DialogContent
        showCloseButton={false}
        onInteractOutside={keepForToasts}
        {...(description ? {} : { "aria-describedby": undefined })}
        className={cn(surface, WIDTHS[size])}
      >
        <header className="flex items-start justify-between gap-4 border-b px-5 py-4">
          <div className="flex min-w-0 flex-col gap-0.5">
            <DialogTitle className="font-geist text-[16px] leading-[1.3] tracking-[-0.3px]">{title}</DialogTitle>
            {description && <DialogDescription className="text-[12.5px]">{description}</DialogDescription>}
          </div>
          <DialogClose asChild>
            <IconButton label="Close">
              <XIcon className="size-4" />
            </IconButton>
          </DialogClose>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto p-5">{children}</div>
        {footer && <footer className="flex flex-wrap justify-end gap-2 border-t px-5 py-3.5">{footer}</footer>}
      </DialogContent>
    </DialogRoot>
  );
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Delete",
  tone = "danger",
  busy,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  description: ReactNode;
  confirmLabel?: string;
  /** "primary" for actions that lose nothing. */
  tone?: "danger" | "primary";
  busy?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={(next) => (next ? undefined : onClose())}>
      <AlertDialogContent className={cn(surface, "data-[size=default]:sm:max-w-110")}>
        <div className="flex min-h-0 flex-col gap-2 overflow-y-auto p-5">
          <AlertDialogTitle className="font-geist text-[16px] leading-[1.3] tracking-[-0.3px]">{title}</AlertDialogTitle>
          <AlertDialogDescription asChild>
            <div className="text-[13.5px] leading-[1.55]">{description}</div>
          </AlertDialogDescription>
        </div>
        <AlertDialogFooter className="flex-row flex-wrap justify-end border-t px-5 py-3.5">
          <AlertDialogCancel className={buttonClass("secondary", "md")}>Cancel</AlertDialogCancel>
          <Button variant="primary" className={tone === "danger" ? "bg-red-600 text-white-token hover:bg-red-700" : undefined} loading={busy} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/* --- formatting ----------------------------------------------------------- */

export function timeAgo(iso: string | null | undefined): string {
  if (!iso) return "never";
  const seconds = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 45) return "just now";
  const units: Array<[number, Intl.RelativeTimeFormatUnit]> = [
    [60, "minute"],
    [3600, "hour"],
    [86_400, "day"],
    [604_800, "week"],
    [2_629_800, "month"],
    [31_557_600, "year"],
  ];
  let unit: Intl.RelativeTimeFormatUnit = "second";
  let size = 1;
  for (const [s, u] of units) if (seconds >= s) [size, unit] = [s, u];
  return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.round(seconds / size), unit);
}
