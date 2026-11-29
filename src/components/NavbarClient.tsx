"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CalendarClock, CalendarDays, Home, LogOut, Search, Users } from "lucide-react";
import { signOut } from "@/app/actions/auth";
import { NAV_LINKS } from "@/lib/constants";
import { cn, initials } from "@/lib/cn";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const ICONS = {
  home: Home,
  today: CalendarClock,
  friends: Users,
  find: Search,
  schedule: CalendarDays,
} as const;

const SHORT: Record<string, string> = {
  Home: "Home",
  Today: "Today",
  "All Friends": "Crew",
  "Find Friends": "Find",
  "My Schedule": "Mine",
};

type Session = { email: string; name: string | null } | null;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

export function NavbarClient({ session }: { session: Session }) {
  const pathname = usePathname();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-surface px-4 py-2 text-sm font-medium text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-line bg-bg/95 backdrop-blur-sm">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-4 sm:px-8" aria-label="Main">
          <Logo />

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-lg px-3 py-1.5 text-sm transition-colors duration-150",
                      active ? "bg-surface-2 font-medium text-ink" : "text-ink-soft hover:text-ink",
                    )}
                  >
                    {link.label === "Today" ? "Today's Schedule" : link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <AccountMenu key={pathname} session={session} />
          </div>
        </nav>
      </header>

      {/* Mobile tab bar */}
      <nav
        className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg/95 backdrop-blur-sm md:hidden"
        aria-label="Mobile"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="grid h-14 grid-cols-5">
          {NAV_LINKS.map((link) => {
            const Icon = ICONS[link.icon];
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-full flex-col items-center justify-center gap-1 text-[11px] transition-colors duration-150",
                    active ? "font-medium text-ink" : "text-muted",
                  )}
                >
                  <Icon className="size-[18px]" strokeWidth={1.5} aria-hidden />
                  {SHORT[link.label]}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

function AccountMenu({ session }: { session: Session }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!session) {
    return (
      <Link
        href="/login"
        className="ml-1 inline-flex h-9 items-center rounded-[10px] bg-brand px-3.5 text-sm font-medium text-brand-ink transition-colors duration-150 hover:bg-brand-strong"
      >
        Sign in
      </Link>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Account menu"
        className="grid size-9 place-items-center rounded-full transition-colors duration-150 hover:bg-surface-2"
      >
        <span className="grid size-7 place-items-center rounded-full bg-lime text-[11px] font-medium text-navy">
          {initials(session.name ?? session.email)}
        </span>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-11 w-60 rounded-xl border border-line bg-surface p-1 shadow-float animate-pop"
        >
          <div className="px-3 py-2">
            <p className="truncate text-sm font-medium text-ink">{session.name ?? "No profile yet"}</p>
            <p className="truncate text-xs text-muted">{session.email}</p>
          </div>
          <div className="my-1 h-px bg-line" />
          <Link
            role="menuitem"
            href="/my-schedule"
            className="flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm text-ink-soft transition-colors duration-150 hover:bg-surface-2 hover:text-ink"
          >
            <CalendarDays className="size-4" strokeWidth={1.5} /> {session.name ? "Edit my schedule" : "Set up my schedule"}
          </Link>
          <form action={signOut}>
            <button
              role="menuitem"
              type="submit"
              className="flex h-9 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm text-ink-soft transition-colors duration-150 hover:bg-surface-2 hover:text-ink"
            >
              <LogOut className="size-4" strokeWidth={1.5} /> Sign out
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
