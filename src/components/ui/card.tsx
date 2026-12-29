import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type CardVariant = "default" | "subtle" | "elevated" | "interactive" | "navy";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  variant?: CardVariant;
  padded?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  default:
    "border border-[var(--border-subtle)] bg-[var(--surface-default)] shadow-[var(--shadow-xs)]",
  subtle:
    "border border-[var(--border-subtle)] bg-[var(--surface-subtle)]",
  elevated:
    "border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-md)]",
  interactive:
    "border border-[var(--border-subtle)] bg-[var(--surface-default)] shadow-[var(--shadow-xs)] transition-[border-color,box-shadow,transform] duration-200 hover:border-[var(--palette-blue-200)] hover:shadow-[var(--shadow-md)]",
  navy:
    "border border-[var(--palette-navy-800)] bg-[var(--surface-navy)] text-[var(--text-inverse)] shadow-[var(--shadow-md)]",
};

/**
 * Semantic <article> card container with container-query support for responsive internal layouts.
 */
export function Card({
  className,
  variant = "default",
  padded = true,
  ...props
}: CardProps) {
  return (
    <article
      className={cn(
        "@container rounded-[var(--radius-xl)]",
        padded && "p-5 sm:p-6",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <header
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-base font-semibold tracking-[-0.015em] text-[var(--text-primary)]",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-sm leading-relaxed text-[var(--text-secondary)]",
        className,
      )}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-4", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <footer
      className={cn(
        "mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4",
        className,
      )}
      {...props}
    />
  );
}
