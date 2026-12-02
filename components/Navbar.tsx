"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/#industries", label: "Industries" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerClass = isHome
    ? scrolled
      ? "glass-nav border-b border-white/10 shadow-lg shadow-black/20"
      : "bg-transparent"
    : "border-b border-hornvin-border bg-hornvin-white/95 shadow-sm backdrop-blur-md";

  const linkClass = isHome
    ? "text-slate-200/90 hover:bg-white/5 hover:text-white"
    : "text-hornvin-muted hover:bg-hornvin-surface hover:text-hornvin-blue";

  const menuBtnClass = isHome ? "text-white" : "text-hornvin-black";

  const mobilePanelClass = isHome
    ? "border-white/10 bg-hornvin-navy/95 backdrop-blur-xl"
    : "border-hornvin-border bg-hornvin-white/98 backdrop-blur-xl";

  const mobileLinkClass = isHome
    ? "text-slate-100 hover:bg-white/5"
    : "text-hornvin-black hover:bg-hornvin-surface";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-all duration-300 ${headerClass}`}
    >
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,auto)_minmax(0,1fr)_auto] items-center gap-2 px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] sm:h-[4.25rem] sm:gap-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 max-w-[min(100%,11rem)] shrink-0 items-center gap-2 transition-opacity hover:opacity-90 sm:max-w-none"
          onClick={() => setOpen(false)}
        >
          <Logo className="h-8 w-auto sm:h-9" variant={isHome ? "light" : "dark"} />
        </Link>

        <nav className="hidden min-w-0 items-center justify-center gap-0.5 md:flex lg:gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-2 py-2 text-sm font-medium transition-colors lg:px-3 ${linkClass}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2 sm:gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-hornvin-red px-4 py-2 text-sm font-semibold text-white shadow-md shadow-hornvin-red/25 transition hover:bg-hornvin-red-hover sm:inline-flex"
          >
            Contact Now
          </Link>
          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg md:hidden ${menuBtnClass}`}
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden border-t transition-[max-height] duration-300 ease-out ${mobilePanelClass} ${
          open ? "max-h-[min(28rem,85dvh)]" : "max-h-0 border-transparent"
        }`}
      >
        <nav className="flex max-h-[min(26rem,80dvh)] flex-col overflow-y-auto overscroll-contain px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-3 py-3 text-base font-medium ${mobileLinkClass}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 inline-flex justify-center rounded-full bg-hornvin-red px-4 py-3 text-center text-sm font-semibold text-white hover:bg-hornvin-red-hover"
            onClick={() => setOpen(false)}
          >
            Contact Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
