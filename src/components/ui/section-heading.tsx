import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2" | "h3" | "h4";
  align?: "left" | "center";
  actions?: ReactNode;
  className?: string;
}

const headingSizes: Record<NonNullable<SectionHeadingProps["as"]>, string> = {
  h1: "text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.15]",
  h2: "text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.025em] leading-[1.2]",
  h3: "text-xl font-semibold tracking-[-0.02em] leading-[1.25]",
  h4: "text-base font-semibold tracking-[-0.015em] leading-[1.35]",
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: HeadingTag = "h2",
  align = "left",
  actions,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        !isCentered && actions && "sm:flex-row sm:items-end sm:justify-between",
        isCentered && "items-center text-center",
        className,
      )}
    >
      <div className={cn("flex max-w-2xl flex-col gap-2", isCentered && "items-center")}>
        {eyebrow && (
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[var(--text-brand)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)]"
              aria-hidden="true"
            />
            {eyebrow}
          </p>
        )}

        <HeadingTag className={cn(headingSizes[HeadingTag], "text-[var(--text-primary)]")}>
          {title}
        </HeadingTag>

        {description && (
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.9375rem]">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div>
      )}
    </div>
  );
}
