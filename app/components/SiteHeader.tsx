"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Always dark, on purpose: it carries the home page's espresso-and-gold
// look across every inner page. It is pinned to the top (sticky), so you
// always know where you are: the wordmark sits in the middle, the current
// section is underlined in gold, and the other sections are one tap away.
const LEFT = [
  { label: "Menu", short: "Menu", href: "/menu" },
  { label: "Gallery", short: "Gallery", href: "/gallery" },
];
const RIGHT = [{ label: "Reservations", short: "Reserve", href: "/reservations" }];

export default function SiteHeader() {
  const pathname = usePathname() ?? "";

  function renderLink(link: { label: string; short: string; href: string }) {
    const active = pathname === link.href || pathname.startsWith(link.href + "/");
    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={active ? "page" : undefined}
        className={`font-display font-medium uppercase text-[11px] sm:text-[13px] tracking-[0.12em] py-1 border-b transition-colors duration-300 ${
          active
            ? "text-[#c9a66b] border-[#c9a66b]"
            : "text-[#d6deea] border-transparent hover:text-[#f1e9d8]"
        }`}
      >
        <span className="sm:hidden">{link.short}</span>
        <span className="hidden sm:inline">{link.label}</span>
      </Link>
    );
  }

  return (
    <header className="sticky top-0 z-40 h-[var(--header-h)] bg-[#0f3350]">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-12">
        <nav aria-label="Main" className="flex items-center gap-3 sm:gap-9">
          {LEFT.map(renderLink)}
        </nav>

        <Link
          href="/"
          aria-label="AHADU — home"
          className="font-display font-semibold uppercase text-lg sm:text-[28px] tracking-[0.15em] text-[#f1e9d8] hover:text-[#c9a66b] transition-colors duration-300"
        >
          AHADU
        </Link>

        <nav aria-label="Reservations" className="flex items-center justify-end gap-3 sm:gap-9">
          {RIGHT.map(renderLink)}
        </nav>
      </div>
      {/* the woven border: pure trim, sits below the bar and under nothing */}
      <div aria-hidden="true" className="band-h h-[var(--band-h)] w-full" />
    </header>
  );
}
