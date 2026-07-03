import Link from "next/link";
import { NAV_LINKS, FOOTER_LEGAL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-brand-deep text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="font-serif text-3xl font-semibold">
              YoYu
            </Link>
            <p className="mt-4 text-sm text-white/70 leading-relaxed">
              Connecting you to verified wellness professionals across the UK.
              Wellness simplified, community amplified.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="text-white/80 hover:text-white">
                {l.label}
              </Link>
            ))}
            <Link href="/join" className="text-white/80 hover:text-white">
              Join as Provider
            </Link>
          </nav>

          <div className="text-sm">
            <p className="font-semibold">Need urgent help?</p>
            <p className="mt-2 text-white/70 max-w-[16rem] leading-relaxed">
              YoYu is not an emergency service. In a crisis, call 999 or the
              Samaritans on 116 123.
            </p>
            <div className="mt-4 flex gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M13.5 9H15V6.5h-1.5c-1.93 0-3.5 1.57-3.5 3.5v1.5H8V14h2v6h2.5v-6H15l.5-2.5h-3V10c0-.55.45-1 1-1z" />
                </svg>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-white/60">© {new Date().getFullYear()} YoYu Ltd.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/60">
            {FOOTER_LEGAL.map((l) => (
              <li key={l}>
                <span className="hover:text-white/90 cursor-default">{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
