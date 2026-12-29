"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "navy"
  | "secondary"
  | "outline"
  | "ghost"
  | "subtle"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-transparent bg-[var(--accent-primary)] text-[var(--text-inverse)] shadow-[var(--shadow-xs)] hover:bg-[var(--accent-primary-hover)] active:translate-y-px",
  navy:
    "border border-transparent bg-[var(--accent-navy)] text-[var(--text-inverse)] shadow-[var(--shadow-xs)] hover:bg-[var(--accent-navy-hover)] active:translate-y-px",
  secondary:
    "border border-[var(--border-default)] bg-[var(--surface-default)] text-[var(--text-primary)] shadow-[var(--shadow-xs)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]",
  outline:
    "border border-[var(--border-brand)] bg-transparent text-[var(--text-brand)] hover:bg-[var(--accent-primary-soft)]",
  ghost:
    "border border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]",
  subtle:
    "border border-transparent bg-[var(--accent-primary-soft)] text-[var(--text-brand)] hover:bg-[var(--palette-blue-100)]",
  danger:
    "border border-transparent bg-[var(--status-danger)] text-[var(--text-inverse)] shadow-[var(--shadow-xs)] hover:bg-[var(--palette-rose-600)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm gap-1.5 rounded-[var(--radius-md)]",
  md: "h-10 px-4 text-sm gap-2 rounded-[var(--radius-lg)]",
  lg: "h-11 px-5 text-[0.9375rem] gap-2 rounded-[var(--radius-lg)]",
  icon: "h-10 w-10 rounded-[var(--radius-lg)] p-0",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant = "primary",
    size = "md",
    type = "button",
    disabled,
    isLoading = false,
    leftIcon,
    rightIcon,
    children,
    ...props
  },
  ref,
) {
  const isDisabled = Boolean(disabled) || isLoading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap transition-colors duration-150 select-none",
        "disabled:cursor-not-allowed disabled:opacity-55 disabled:pointer-events-none",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        leftIcon && (
          <span className="inline-flex shrink-0 items-center" aria-hidden="true">
            {leftIcon}
          </span>
        )
      )}
      {children}
      {!isLoading && rightIcon && (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </button>
  );
});

Button.displayName = "Button";
