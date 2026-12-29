"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck, X } from "lucide-react";
import { SIDEBAR_NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./brand-logo";
import { NavIcon } from "./sidebar";

export interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation Menu">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0a1428]/50 backdrop-blur-[2px]"
          />

          <motion.nav
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 left-0 flex w-[280px] max-w-[85vw] flex-col border-r border-[var(--border-subtle)] bg-[var(--surface-default)] shadow-[var(--shadow-lg)]"
          >
            <div className="flex h-16 items-center justify-between border-b border-[var(--border-subtle)] px-4">
              <Link href="/" onClick={onClose}>
                <BrandLogo />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4">
              <p className="mb-2 px-3 text-[0.6875rem] font-semibold tracking-[0.08em] uppercase text-[var(--text-muted)]">
                Navigation
              </p>
              <ul className="flex flex-col gap-1">
                {SIDEBAR_NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <li key={item.path}>
                      <Link
                        href={item.path}
                        onClick={onClose}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex h-11 items-center gap-3 rounded-[var(--radius-lg)] px-3 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-[var(--accent-primary-soft)] text-[var(--text-brand)]"
                            : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]",
                        )}
                      >
                        <NavIcon
                          name={item.icon}
                          className={
                            isActive
                              ? "text-[var(--text-brand)]"
                              : "text-[var(--text-muted)]"
                          }
                        />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-[var(--border-subtle)] p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                <ShieldCheck className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                <span>Frontend-only · Saved locally</span>
              </div>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
