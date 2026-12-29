import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  rounded?: "sm" | "md" | "lg" | "xl" | "full";
  shimmer?: boolean;
}

const roundedClasses: Record<NonNullable<SkeletonProps["rounded"]>, string> = {
  sm: "rounded-[var(--radius-sm)]",
  md: "rounded-[var(--radius-md)]",
  lg: "rounded-[var(--radius-lg)]",
  xl: "rounded-[var(--radius-xl)]",
  full: "rounded-[var(--radius-pill)]",
};

/**
 * Loading placeholder derived from surface tokens; respects prefers-reduced-motion and forced colors.
 */
export function Skeleton({
  className,
  rounded = "md",
  shimmer = true,
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "ui-skeleton block h-4 w-full",
        shimmer && "ui-skeleton-shimmer",
        roundedClasses[rounded],
        className,
      )}
      {...props}
    />
  );
}

export interface SkeletonRegionProps extends HTMLAttributes<HTMLDivElement> {
  loadingLabel?: string;
}

/**
 * Accessible loading wrapper that announces loading status once while hiding placeholders from assistive tech.
 */
export function SkeletonRegion({
  className,
  loadingLabel = "Loading content",
  children,
  ...props
}: SkeletonRegionProps) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className={cn("contents", className)}
      {...props}
    >
      <span className="sr-only-safe">{loadingLabel}</span>
      {children}
    </div>
  );
}
