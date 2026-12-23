"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { navLinks, site } from "@/lib/site";

function NavLinkList({
  onNavigate,
  className,
}: {
  onNavigate?: () => void;
  className?: string;
}) {
  return (
    <ul className={className}>
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            onClick={onNavigate}
            className="link-underline inline-block py-1.5 font-mono text-[12px] tracking-wide text-ink/80 transition-colors hover:text-ink focus-visible:outline-none focus-visible:text-ink"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      {/* Desktop left rail */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[var(--rail)] flex-col border-r border-border bg-surface px-5 py-8 lg:flex">
        <Link
          href="/"
          className="font-heading text-base font-semibold tracking-tight text-ink transition-colors hover:text-accent"
        >
          {site.name}
        </Link>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          Android · SDE-II
        </p>

        <nav className="mt-10 flex-1" aria-label="Primary">
          <NavLinkList className="flex flex-col gap-1" />
        </nav>

        <div className="mt-auto flex flex-col gap-3 border-t border-border pt-5">
          <Button href={site.resumePath} variant="secondary" size="sm">
            Download CV
          </Button>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              Theme
            </span>
            <ThemeToggle />
          </div>
        </div>
      </aside>

      {/* Mobile / tablet top bar */}
      <header className="sticky top-0 z-50 border-b border-border bg-background lg:hidden">
        <div className="flex h-14 items-center justify-between gap-3 px-5 sm:px-8">
          <Link
            href="/"
            className="min-w-0 truncate font-heading text-[0.95rem] font-semibold tracking-tight text-ink"
            onClick={() => setOpen(false)}
          >
            {site.name}
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-ink"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                {open ? (
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open ? (
          <div id={menuId} className="border-t border-border bg-surface px-5 py-4 sm:px-8">
            <nav aria-label="Mobile">
              <NavLinkList
                className="flex flex-col gap-1"
                onNavigate={() => setOpen(false)}
              />
            </nav>
            <Button
              href={site.resumePath}
              variant="secondary"
              size="md"
              className="mt-4 w-full"
              onClick={() => setOpen(false)}
            >
              Download CV
            </Button>
          </div>
        ) : null}
      </header>
    </>
  );
}
