"use client";

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
  wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    className,
    wrapperClassName,
    id,
    label,
    hint,
    error,
    leftIcon,
    rightElement,
    required,
    type = "text",
    "aria-describedby": ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [ariaDescribedBy, hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex w-full flex-col gap-1.5", wrapperClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-[var(--text-primary)]"
        >
          {label}
          {required && (
            <span className="ms-0.5 text-[var(--status-danger)]" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span
            className="pointer-events-none absolute start-3 inline-flex items-center text-[var(--text-muted)]"
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          type={type}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "min-h-11 w-full rounded-[var(--radius-lg)] border bg-[var(--surface-default)] px-3.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] sm:min-h-10 sm:text-sm",
            "border-[var(--border-control)] shadow-[var(--shadow-xs)] transition-colors duration-150",
            "hover:border-[var(--palette-navy-800)]",
            "focus-visible:border-[var(--border-brand)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--focus-ring-color)]",
            "disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:text-[var(--text-muted)] disabled:opacity-80",
            error &&
              "border-[var(--status-danger)] hover:border-[var(--status-danger)] focus-visible:border-[var(--status-danger)] focus-visible:outline-[var(--status-danger)]",
            leftIcon && "ps-10",
            rightElement && "pe-10",
            className,
          )}
          {...props}
        />

        {rightElement && (
          <span className="absolute end-3 inline-flex items-center text-[var(--text-muted)]">
            {rightElement}
          </span>
        )}
      </div>

      {hint && !error && (
        <p id={hintId} className="text-xs leading-relaxed text-[var(--text-muted)]">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--status-danger)]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
});

Input.displayName = "Input";
