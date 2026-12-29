"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BrainCircuit,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  FileUp,
  Gamepad2,
  LayoutDashboard,
  MessageSquareCode,
  MessagesSquare,
  Mic,
  Route,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  UserRound,
} from "lucide-react";
import { SIDEBAR_NAV_ITEMS, type NavItemConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Tooltip } from "@/components/ui";
import { BrandLogo } from "./brand-logo";

export function NavIcon({
  name,
  className,
}: {
  name: NavItemConfig["icon"];
  className?: string;
}) {
  const icons = {
    "layout-dashboard": LayoutDashboard,
    "user-round": UserRound,
    sparkles: Sparkles,
    target: Target,
    route: Route,
    compass: Compass,
    "brain-circuit": BrainCircuit,
    "message-square-code": MessageSquareCode,
    "file-text": FileText,
    settings: Settings,
    "gamepad-2": Gamepad2,
    mic: Mic,
    "file-up": FileUp,
    briefcase: Briefcase,
    award: Award,
    "messages-square": MessagesSquare,
  } as const;
  const Icon = icons[name];
  return <Icon className={cn("h-[18px] w-[18px] shrink-0", className)} aria-hidden="true" />;
}

export interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Primary Sidebar Navigation"
      className={cn(
        "hidden lg:flex lg:flex-col lg:shrink-0 border-r border-[var(--border-subtle)] bg-[var(--surface-default)] transition-[width] duration-200 ease-out sticky top-0 h-svh z-30",
        collapsed ? "lg:w-[76px]" : "lg:w-[260px]",
      )}
    >
      {/* Top Brand Header */}
      <div
        className={cn(
          "flex h-16 items-center border-b border-[var(--border-subtle)] px-4",
          collapsed ? "justify-center px-2" : "justify-between",
        )}
      >
        <Link
          href="/"
          className="rounded-[var(--radius-md)] transition-opacity hover:opacity-90"
          aria-label="AI Career Guidance Home"
        >
          <BrandLogo compact={collapsed} />
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-4">
        {(
          [
            { key: "core", title: "Core Platform" },
            { key: "features", title: "Interactive Features" },
            { key: "tools", title: "Insights & Tools" },
          ] as const
        ).map((group) => {
          const items = SIDEBAR_NAV_ITEMS.filter((i) => (i.group ?? "core") === group.key);
          if (items.length === 0) return null;
          return (
            <div key={group.key}>
              {!collapsed && (
                <p className="mb-1.5 px-3 text-[0.65rem] font-semibold tracking-[0.08em] uppercase text-[var(--text-muted)]">
                  {group.title}
                </p>
              )}
              <ul className="flex flex-col gap-1">
                {items.map((item) => {
                  const isActive =
                    pathname === item.path ||
                    (item.path !== "/" && pathname.startsWith(`${item.path}/`));

                  const linkEl = (
                    <Link
                      href={item.path}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "group relative flex items-center rounded-[var(--radius-lg)] text-sm font-medium transition-colors duration-150",
                        collapsed
                          ? "h-10 w-10 justify-center mx-auto"
                          : "h-9 gap-3 px-3",
                        isActive
                          ? "bg-[var(--accent-primary-soft)] text-[var(--text-brand)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]",
                      )}
                    >
                      {isActive && (
                        <span
                          className={cn(
                            "absolute rounded-full bg-[var(--accent-primary)]",
                            collapsed
                              ? "-left-3 top-2 bottom-2 w-1"
                              : "left-0 top-2 bottom-2 w-[3px]",
                          )}
                          aria-hidden="true"
                        />
                      )}
                      <NavIcon
                        name={item.icon}
                        className={cn(
                          isActive
                            ? "text-[var(--text-brand)]"
                            : "text-[var(--text-muted)] group-hover:text-[var(--text-primary)]",
                        )}
                      />
                      {!collapsed && (
                        <span className="flex flex-1 items-center justify-between gap-2 min-w-0">
                          <span className="truncate text-[0.83rem]">{item.label}</span>
                          {item.badge && (
                            <span className="shrink-0 rounded-full bg-[var(--accent-cyan-soft)] px-1.5 py-0.5 text-[0.6rem] font-bold tracking-wider text-[var(--text-accent-cyan)]">
                              {item.badge}
                            </span>
                          )}
                        </span>
                      )}
                    </Link>
                  );

                  return (
                    <li key={item.path}>
                      {collapsed ? (
                        <Tooltip content={item.label} side="right" className="w-full justify-center">
                          {linkEl}
                        </Tooltip>
                      ) : (
                        linkEl
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* Bottom Status & Collapse Control */}
      <div className="border-t border-[var(--border-subtle)] p-3 flex flex-col gap-2">
        {!collapsed && (
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
              <ShieldCheck className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
              <span>100% Local Engine</span>
            </div>
            <p className="mt-1 text-[0.7rem] leading-relaxed text-[var(--text-muted)]">
              Rule-based matching &amp; browser storage. Zero external APIs or keys.
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "flex h-9 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-default)] text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]",
          )}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
