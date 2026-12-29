import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--accent-navy)] text-white shadow-[var(--shadow-sm)]"
        aria-hidden="true"
      >
        <Compass className="h-5 w-5 text-[var(--palette-cyan-200)]" strokeWidth={2} />
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="text-[0.9375rem] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            AI Career Guidance
          </span>
          <span className="text-[0.6875rem] font-medium text-[var(--text-muted)]">
            IT &amp; ECE Intelligence
          </span>
        </span>
      )}
    </span>
  );
}
