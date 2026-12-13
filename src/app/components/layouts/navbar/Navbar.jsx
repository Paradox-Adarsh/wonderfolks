"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Edit the menu here.
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/packages" },
  { label: "Contact", href: "/contact" },
];

function isActivePath(pathname, href) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (active) =>
    [
      "relative font-body text-sm text-foreground transition-colors",
      "after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full",
      "after:origin-left after:rounded-full after:bg-secondary",
      "after:transition-transform after:duration-300",
      active
        ? "font-medium after:scale-x-100"
        : "after:scale-x-0 hover:after:scale-x-100",
    ].join(" ");

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Main"
        className="mx-auto max-w-6xl rounded-3xl border border-border/70 bg-background/85 shadow-lg shadow-black/10 backdrop-blur-md"
      >
        <div className="flex items-center justify-between px-5 py-3 md:px-8">
          {/* Logo */}
          <Link href="/" onClick={() => setOpen(false)} className="leading-none">
            <span className="block font-logo text-2xl font-bold tracking-tight text-foreground">
              wonderfolks
            </span>
            <span className="mt-1 block pl-[0.2em] font-body text-[0.5rem] uppercase tracking-[0.4em] text-foreground/70">
              Travel Collective
            </span>
          </Link>

          {/* Desktop menu */}
          <div className="hidden items-center gap-9 md:flex">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map(({ label, href }) => {
                const active = isActivePath(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={linkClass(active)}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-5">
              <Link
                href="/enquire"
                className="rounded-xl bg-primary px-5 py-2.5 font-body text-sm font-medium text-background transition-colors hover:bg-secondary"
              >
                Enquire now
              </Link>
              <Link
                href="/login"
                className="font-body text-sm text-foreground transition-colors hover:text-secondary"
              >
                Log in
              </Link>
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-xl text-foreground transition-colors hover:bg-mint-tint md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          inert={!open}
          className={`grid transition-[grid-template-rows] duration-300 md:hidden ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="flex flex-col gap-1 border-t border-border/70 px-5 py-4">
              {NAV_LINKS.map(({ label, href }) => {
                const active = isActivePath(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-xl px-3 py-2.5 font-body text-sm transition-colors hover:bg-mint-tint ${
                        active
                          ? "bg-mint-tint font-medium text-secondary"
                          : "text-foreground"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
              <li className="mt-2 flex items-center gap-3">
                <Link
                  href="/enquire"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-xl bg-primary px-5 py-2.5 text-center font-body text-sm font-medium text-background transition-colors hover:bg-secondary"
                >
                  Enquire now
                </Link>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="px-3 font-body text-sm text-foreground hover:text-secondary"
                >
                  Log in
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}