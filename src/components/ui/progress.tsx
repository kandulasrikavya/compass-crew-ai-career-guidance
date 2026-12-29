import { useId } from "react";
import { clamp, cn } from "@/lib/utils";

export type ProgressTone =
  | "primary"
  | "navy"
  | "cyan"
  | "violet"
  | "success"
  | "warning";

export type ProgressSize = "sm" | "md" | "lg";

export interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  tone?: ProgressTone;
  size?: ProgressSize;
  className?: string;
}

const sizeClasses: Record<ProgressSize, string> = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-3.5",
};

/**
 * Accessible native <progress> indicator with centralized design-system tones.
 */
export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  tone = "primary",
  size = "md",
  className,
}: ProgressProps) {
  const id = useId();
  const safeMax = max > 0 ? max : 100;
  const safeValue = clamp(value, 0, safeMax);
  const percentage = Math.round((safeValue / safeMax) * 100);

  return (
    <div className={cn("flex w-full flex-col gap-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-xs">
          {label ? (
            <label
              htmlFor={id}
              className="font-medium text-[var(--text-primary)]"
            >
              {label}
            </label>
          ) : (
            <span />
          )}
          {showValue && (
            <span className="font-medium tabular-nums text-[var(--text-secondary)]">
              {percentage}%
            </span>
          )}
        </div>
      )}

      <progress
        id={id}
        value={safeValue}
        max={safeMax}
        data-tone={tone}
        aria-label={!label ? `Progress: ${percentage}%` : undefined}
        className={cn(
          "ui-progress block w-full rounded-[var(--radius-pill)]",
          sizeClasses[size],
        )}
      >
        {percentage}%
      </progress>
    </div>
  );
}
