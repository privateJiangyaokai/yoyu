"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/constants";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile menu on route change
  useEffect(() => setOpen(false), [pathname]);

  const overlay = isHome && !scrolled && !open;
  const position = isHome ? "fixed" : "sticky";

  return (
    <header
      className={`${position} top-0 inset-x-0 z-50 transition-colors duration-300 ${
        overlay
          ? "bg-transparent text-white"
          : "bg-white/90 backdrop-blur-md border-b border-line text-ink"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          <Link href="/" className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight">
            YoYu
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-[15px]">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="opacity-90 hover:opacity-100 transition-opacity"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/join"
              className={`hidden sm:inline-flex items-center rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-wide uppercase transition-colors ${
                overlay
                  ? "bg-white text-ink hover:bg-white/90"
                  : "bg-brand text-white hover:bg-brand-dark"
              }`}
            >
              Join as Provider
            </Link>

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/20"
            >
              <span className="sr-only">Menu</span>
              {open ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white text-ink border-t border-line">
          <nav className="mx-auto max-w-7xl px-5 py-4 flex flex-col">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="py-3 border-b border-line/70 text-[15px]"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/join"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-brand px-5 py-3 text-[13px] font-semibold uppercase tracking-wide text-white"
            >
              Join as Provider
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
