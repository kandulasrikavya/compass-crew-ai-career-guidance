"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  CheckCheck,
  ChevronRight,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  UserRound,
} from "lucide-react";
import { ROUTE_TITLES, SIDEBAR_NAV_ITEMS } from "@/lib/constants";
import { CAREERS_CATALOG } from "@/data";
import { useCareerApp } from "@/context/career-context";
import { Badge } from "@/components/ui";

export interface TopNavbarProps {
  onOpenMobileMenu: () => void;
}

export function TopNavbar({ onOpenMobileMenu }: TopNavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    profile,
    state,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
    toggleTheme,
    setSelectedCareer,
  } = useCareerApp();

  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const pageTitle = ROUTE_TITLES[pathname] ?? "Workspace";

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { pages: SIDEBAR_NAV_ITEMS.slice(0, 4), careers: CAREERS_CATALOG.slice(0, 4) };
    return {
      pages: SIDEBAR_NAV_ITEMS.filter(
        (p) =>
          p.label.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      ).slice(0, 4),
      careers: CAREERS_CATALOG.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.branch.toLowerCase().includes(q),
      ).slice(0, 5),
    };
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (searchRef.current && !searchRef.current.contains(target)) setSearchOpen(false);
      if (notifRef.current && !notifRef.current.contains(target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(target)) setProfileOpen(false);
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const initials = profile.fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--surface-default)]/95 px-4 backdrop-blur-sm sm:px-6">
      {/* Left: Mobile Trigger + Breadcrumb & Title */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="hidden items-center gap-1 text-[0.7rem] text-[var(--text-muted)] sm:flex">
            <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">
              AI Career Guidance
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate font-medium text-[var(--text-secondary)]">{pageTitle}</span>
          </nav>
          <p className="truncate text-sm font-semibold tracking-[-0.015em] text-[var(--text-primary)] sm:text-[0.9375rem]">
            {pageTitle}
          </p>
        </div>
      </div>

      {/* Right: Search, Theme, Notifications, Profile */}
      <div className="flex shrink-0 items-center gap-2">
        {/* Global Search */}
        <div ref={searchRef} className="relative hidden md:block">
          <div className="relative flex items-center">
            <Search
              className="pointer-events-none absolute start-3 h-4 w-4 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
              }}
              placeholder="Search careers or pages..."
              aria-label="Search careers or pages"
              className="h-9 w-52 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] ps-9 pe-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all focus:w-72 focus:border-[var(--border-brand)] focus:bg-[var(--surface-default)] focus:outline-none lg:w-64"
            />
          </div>

          {searchOpen && (
            <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-lg)]">
              <div className="max-h-80 overflow-y-auto p-2">
                {searchResults.pages.length > 0 && (
                  <div className="mb-2">
                    <p className="px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                      Pages
                    </p>
                    {searchResults.pages.map((p) => (
                      <button
                        key={p.path}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setQuery("");
                          router.push(p.path);
                        }}
                        className="flex w-full flex-col items-start rounded-[var(--radius-md)] px-2.5 py-2 text-left transition-colors hover:bg-[var(--surface-muted)]"
                      >
                        <span className="text-xs font-semibold text-[var(--text-primary)]">
                          {p.label}
                        </span>
                        <span className="truncate text-[0.7rem] text-[var(--text-muted)]">
                          {p.description}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.careers.length > 0 && (
                  <div>
                    <p className="px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                      Careers
                    </p>
                    {searchResults.careers.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setSelectedCareer(c.id);
                          setSearchOpen(false);
                          setQuery("");
                          router.push(`/career-explorer?role=${c.id}`);
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-[var(--radius-md)] px-2.5 py-2 text-left transition-colors hover:bg-[var(--surface-muted)]"
                      >
                        <span className="truncate text-xs font-medium text-[var(--text-primary)]">
                          {c.title}
                        </span>
                        <Badge
                          size="sm"
                          tone={c.branch === "IT" ? "primary" : "cyan"}
                        >
                          {c.branch}
                        </Badge>
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.pages.length === 0 &&
                  searchResults.careers.length === 0 && (
                    <p className="px-3 py-6 text-center text-xs text-[var(--text-muted)]">
                      No matching pages or careers for &ldquo;{query}&rdquo;.
                    </p>
                  )}
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            state.theme === "light" ? "Switch to dark mode" : "Switch to light mode"
          }
          className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-default)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
        >
          {state.theme === "light" ? (
            <Moon className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Sun className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        {/* Notifications Panel */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((v) => !v);
              setProfileOpen(false);
            }}
            aria-label="Open notifications"
            aria-expanded={notifOpen}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-default)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            {unreadNotificationsCount > 0 && (
              <span
                className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[var(--accent-primary)] ring-2 ring-[var(--surface-default)]"
                aria-hidden="true"
              />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-lg)]">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  Notifications
                  {unreadNotificationsCount > 0 && (
                    <span className="ms-1.5 rounded-full bg-[var(--accent-primary-soft)] px-1.5 py-0.5 text-[0.65rem] text-[var(--text-brand)]">
                      {unreadNotificationsCount}
                    </span>
                  )}
                </span>
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="inline-flex items-center gap-1 text-[0.7rem] font-medium text-[var(--text-brand)] hover:underline"
                >
                  <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Mark all read
                </button>
              </div>
              <ul className="max-h-72 divide-y divide-[var(--border-subtle)] overflow-y-auto">
                {state.notifications.map((n) => (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => {
                        markNotificationRead(n.id);
                        setNotifOpen(false);
                        if (n.href) router.push(n.href);
                      }}
                      className={`flex w-full flex-col items-start gap-1 px-4 py-3 text-left transition-colors hover:bg-[var(--surface-muted)] ${
                        n.read ? "opacity-75" : ""
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--text-primary)]">
                          {!n.read && (
                            <span
                              className="me-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] align-middle"
                              aria-hidden="true"
                            />
                          )}
                          {n.title}
                        </span>
                        <span className="shrink-0 text-[0.65rem] text-[var(--text-muted)]">
                          {n.timestamp}
                        </span>
                      </div>
                      <p className="text-[0.72rem] leading-relaxed text-[var(--text-secondary)]">
                        {n.description}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div ref={profileRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((v) => !v);
              setNotifOpen(false);
            }}
            aria-label="Open student profile menu"
            aria-expanded={profileOpen}
            className="inline-flex h-9 items-center gap-2 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-default)] ps-1.5 pe-2.5 transition-colors hover:bg-[var(--surface-muted)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-navy)] text-[0.65rem] font-semibold text-white">
              {initials || "ST"}
            </span>
            <span className="hidden max-w-[110px] truncate text-xs font-medium text-[var(--text-primary)] sm:inline">
              {profile.fullName}
            </span>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-lg)]">
              <div className="border-b border-[var(--border-subtle)] px-4 py-3">
                <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                  {profile.fullName}
                </p>
                <p className="truncate text-xs text-[var(--text-muted)]">
                  {profile.branch} · Semester {profile.semester}
                </p>
                {profile.isDemoProfile && (
                  <Badge tone="violet" size="sm" className="mt-2">
                    Demo Profile
                  </Badge>
                )}
              </div>
              <div className="p-1.5">
                <Link
                  href="/onboarding"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2.5 rounded-[var(--radius-md)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
                >
                  <UserRound className="h-4 w-4" aria-hidden="true" />
                  Edit My Profile
                </Link>
                <Link
                  href="/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2.5 rounded-[var(--radius-md)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
                >
                  <Settings className="h-4 w-4" aria-hidden="true" />
                  Settings &amp; Data
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
