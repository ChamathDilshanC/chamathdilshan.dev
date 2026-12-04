/**
 * @file skeleton.tsx
 * @description The shadcn/ui `skeleton` component (MIT licence,
 * https://github.com/shadcn-ui/ui), added with the shadcn CLI for the admin
 * only. Class names merge with the project's `cn`.
 *
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */
import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-accent", className)}
      {...props}
    />
  )
}

export { Skeleton }
