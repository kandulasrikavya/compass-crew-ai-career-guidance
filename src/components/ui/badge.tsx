import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone =
  | "neutral"
  | "navy"
  | "primary"
  | "cyan"
  | "violet"
  | "success"
  | "warning"
  | "danger";

export type BadgeSize = "sm" | "md";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: BadgeSize;
  dot?: boolean;
  icon?: ReactNode;
}

const toneClasses: Record<BadgeTone, string> = {
  neutral:
    "border-[var(--border-subtle)] bg-[var(--surface-muted)] text-[var(--palette-slate-700)]",
  navy:
    "border-transparent bg-[var(--accent-navy)] text-[var(--text-inverse)]",
  primary:
    "border-[var(--palette-blue-200)] bg-[var(--accent-primary-soft)] text-[var(--text-brand)]",
  cyan:
    "border-[var(--palette-cyan-200)] bg-[var(--accent-cyan-soft)] text-[var(--text-accent-cyan)]",
  violet:
    "border-[var(--palette-violet-200)] bg-[var(--accent-violet-soft)] text-[var(--text-accent-violet)]",
  success:
    "border-[var(--status-success-border)] bg-[var(--status-success-bg)] text-[var(--status-success)]",
  warning:
    "border-[var(--status-warning-border)] bg-[var(--status-warning-bg)] text-[var(--status-warning)]",
  danger:
    "border-[var(--status-danger-border)] bg-[var(--status-danger-bg)] text-[var(--status-danger)]",
};

const dotClasses: Record<BadgeTone, string> = {
  neutral: "bg-[var(--palette-slate-500)]",
  navy: "bg-[var(--palette-cyan-200)]",
  primary: "bg-[var(--accent-primary)]",
  cyan: "bg-[var(--accent-cyan)]",
  violet: "bg-[var(--accent-violet)]",
  success: "bg-[var(--palette-emerald-600)]",
  warning: "bg-[var(--palette-amber-600)]",
  danger: "bg-[var(--palette-rose-600)]",
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-[0.7rem] gap-1",
  md: "px-2.5 py-1 text-xs gap-1.5",
};

export function Badge({
  className,
  tone = "neutral",
  size = "md",
  dot = false,
  icon,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-pill)] border font-medium leading-none whitespace-nowrap",
        toneClasses[tone],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("h-1.5 w-1.5 shrink-0 rounded-full", dotClasses[tone])}
          aria-hidden="true"
        />
      )}
      {icon && (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}
