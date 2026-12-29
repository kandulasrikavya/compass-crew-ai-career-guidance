"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

export type TooltipSide = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: TooltipSide;
  delayMs?: number;
  className?: string;
  contentClassName?: string;
}

const sidePositionClasses: Record<TooltipSide, string> = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
};

/**
 * WCAG 1.4.13 compliant tooltip:
 * - Triggered by hover or keyboard focus
 * - Dismissible via Escape without moving pointer or focus
 * - Hoverable tooltip content so pointer users can read/inspect safely
 * - Wired with role="tooltip" and aria-describedby
 */
export function Tooltip({
  content,
  children,
  side = "top",
  delayMs = 150,
  className,
  contentClassName,
}: TooltipProps) {
  const tooltipId = useId();
  const [open, setOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const showWithDelay = useCallback(() => {
    clearTimer();
    timerRef.current = setTimeout(() => setOpen(true), delayMs);
  }, [clearTimer, delayMs]);

  const showImmediately = useCallback(() => {
    clearTimer();
    setOpen(true);
  }, [clearTimer]);

  const hideWithGrace = useCallback(() => {
    clearTimer();
    timerRef.current = setTimeout(() => setOpen(false), 90);
  }, [clearTimer]);

  const hideImmediately = useCallback(() => {
    clearTimer();
    setOpen(false);
  }, [clearTimer]);

  useEffect(() => {
    return clearTimer;
  }, [clearTimer]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        hideImmediately();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, hideImmediately]);

  return (
    <span
      className={cn("relative inline-flex items-center", className)}
      onPointerEnter={showWithDelay}
      onPointerLeave={hideWithGrace}
      onFocus={showImmediately}
      onBlur={hideWithGrace}
    >
      <span aria-describedby={open ? tooltipId : undefined} className="inline-flex">
        {children}
      </span>

      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          onPointerEnter={showImmediately}
          onPointerLeave={hideWithGrace}
          className={cn(
            "absolute z-50 w-max max-w-xs rounded-[var(--radius-md)] border border-[var(--palette-navy-800)] bg-[var(--accent-navy)] px-2.5 py-1.5 text-xs font-medium leading-snug text-[var(--text-inverse)] shadow-[var(--shadow-md)]",
            sidePositionClasses[side],
            contentClassName,
          )}
        >
          {content}
        </span>
      )}
    </span>
  );
}
