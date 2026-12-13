"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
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

// Internal CSS for the glass hover / active highlight.
// Tweak --wf-height to change how tall the glass is.
const GLASS_CSS = `
/* Plain glass highlight. Height is fixed and stays inside the bar (about 64px tall);
   width follows the hovered / active link text. */

   @keyframes wf-spark { 50% { opacity: .35; transform: scale(.6) rotate(45deg); } }
.wf-spark { transform-box: fill-box; transform-origin: center; animation: wf-spark 1.8s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .wf-spark { animation: none; } }
.wf-lens {
  --wf-height: 42px;
  height: var(--wf-height);
  top: 50%;
  margin-top: calc(var(--wf-height) / -2);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.65);
  -webkit-backdrop-filter: blur(3px) saturate(1.8) brightness(1.1) contrast(1.05);
  backdrop-filter: blur(3px) saturate(1.8) brightness(1.1) contrast(1.05);
  box-shadow:
    0 0 0 1px rgba(16, 26, 24, 0.2),
    inset 0 0 0 1px rgba(255, 255, 255, 0.35),
    inset 0 0 16px rgba(255, 255, 255, 0.3),
    0 8px 20px rgba(16, 26, 24, 0.18),
    0 2px 5px rgba(16, 26, 24, 0.12);
  will-change: transform, width;
}

/* slide animation (switched on after first paint) */
.wf-lens--animate {
  transition:
    transform 0.45s cubic-bezier(0.34, 1.35, 0.64, 1),
    width 0.45s cubic-bezier(0.34, 1.2, 0.64, 1),
    opacity 0.25s ease-out;
}

/* link under the glass: brightens + glows */
.wf-link {
  transition: color 0.2s ease, transform 0.3s ease, filter 0.3s ease;
}
.wf-link--on {
  transform: scale(1.06);
  filter: brightness(1.25) drop-shadow(0 0 6px currentColor);
}
.wf-link:active,
.wf-link--on:active {
  transform: scale(0.94);
}




/* bar drops in on page load */
@keyframes wf-drop {
  from { transform: translateY(-140%); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
.wf-drop { animation: wf-drop 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) backwards; }

/* soft light that follows the cursor across the bar */
.wf-nav {
  --glow: 0;
  background-image: radial-gradient(
    170px circle at var(--mx, 50%) var(--my, 50%),
    rgba(255, 255, 255, var(--glow)),
    transparent 70%
  );
}

/* scroll progress line along the bottom of the bar */
.wf-progress {
  position: absolute;
  left: 2rem;
  right: 2rem;
  bottom: 3px;
  height: 2px;
  border-radius: 2px;
  background: var(--accent);
  transform-origin: left;
  transform: scaleX(var(--wf-progress, 0));
  transition: transform 0.12s linear;
  pointer-events: none;
}

/* shine that sweeps over the Enquire button on hover */
@keyframes wf-shine {
  to { transform: translateX(480%) skewX(-18deg); }
}
.wf-cta::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 30%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
  transform: translateX(-160%) skewX(-18deg);
  pointer-events: none;
}
.wf-cta:hover::after { animation: wf-shine 0.8s ease; }

@media (prefers-reduced-motion: reduce) {
  .wf-lens--animate,
  .wf-link,
  .wf-progress {
    transition: none;
  }
  .wf-drop,
  .wf-cta:hover::after {
    animation: none;
  }
}
`;

function isActivePath(pathname, href) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}


const WHATSAPP_URL = `https://wa.me/7208776162?text=${encodeURIComponent(
  "Hi Wonderfolks, I'd like to enquire about a trip.",
)}`;

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // ---- scroll behaviour: hide when scrolling down, show when scrolling up
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      headerRef.current?.style.setProperty(
        "--wf-progress",
        max > 0 ? Math.min(1, y / max) : 0,
      );
      setScrolled(y > 8);
      if (y > last && y > 120) setHidden(true);
      else if (y < last) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ---- close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // ---- sliding highlight behind the desktop links
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
  const [pillAnimates, setPillAnimates] = useState(false);

  const activeIndex = NAV_LINKS.findIndex(({ href }) =>
    isActivePath(pathname, href),
  );
  const shownIndex = hoverIndex ?? activeIndex;

  const measure = useCallback(() => {
    const el = itemRefs.current[shownIndex];
    if (!el) {
      setPill((p) => (p.ready ? { ...p, ready: false } : p));
      return;
    }
    setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
  }, [shownIndex]);

  useEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    if (!listRef.current) return;
    const ro = new ResizeObserver(measure);
    ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [measure]);

  // Turn the slide animation on after the first paint, so it doesn't fly in.
  useEffect(() => {
    const id = requestAnimationFrame(() => setPillAnimates(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const hideBar = hidden && !open;

  return (
    <header
      ref={headerRef}
      className={`wf-drop fixed inset-x-0 top-3 z-50 px-4 transition-transform duration-500 ease-out motion-reduce:transition-none md:top-4 ${
        hideBar ? "-translate-y-[160%]" : "translate-y-0"
      }`}
    >
      <style>{GLASS_CSS}</style>

      <div className="relative mx-auto max-w-5xl">
        {/* The bar: a normal pill. The logo sits inside its left end with a
            6px rim (p-1.5), so the curve of the bar wraps around the circle. */}
        <nav
          aria-label="Main"
          onMouseEnter={(e) => e.currentTarget.style.setProperty("--glow", "0.45")}
          onMouseLeave={(e) => e.currentTarget.style.setProperty("--glow", "0")}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
            e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
          }}
          className={`wf-nav relative flex items-center justify-between rounded-full border border-border/70 p-1.5 pr-3 backdrop-blur-md transition-[background-color,box-shadow] duration-300 md:pr-5 ${
            scrolled
              ? "bg-background/95 shadow-xl shadow-black/15"
              : "bg-background/85 shadow-lg shadow-black/10"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            aria-label="WonderFolks Travel Collective, home"
            className="group shrink-0 rounded-full"
          >
            <Image
              src="/images/wonderfolks-logo.png"
              alt="WonderFolks Travel Collective"
              width={176}
              height={176}
              priority
              className="size-11 rounded-full shadow-[0_4px_14px_rgba(16,26,24,0.2),0_1px_3px_rgba(16,26,24,0.12)] ring-1 ring-white/70 transition duration-300 group-hover:-rotate-6 group-hover:scale-[1.08] group-hover:shadow-[0_8px_22px_rgba(16,26,24,0.28)] group-active:scale-95 motion-reduce:transition-none md:size-[3.25rem]"
            />
          </Link>

          {/* Desktop menu */}
          <div className="hidden items-center gap-3 md:flex lg:gap-5">
            <ul
              ref={listRef}
              onMouseLeave={() => setHoverIndex(null)}
              className="relative flex items-center gap-1"
            >
              {/* sliding glass highlight (hover + active) */}
              <span
                aria-hidden="true"
                className={`wf-lens absolute left-0 bg-mint-tint/35 ${
                  pillAnimates ? "wf-lens--animate" : ""
                }`}
                style={{
                  width: pill.width,
                  transform: `translateX(${pill.left}px)`,
                  opacity: pill.ready ? 1 : 0,
                }}
              />

              {NAV_LINKS.map(({ label, href }, i) => {
                const active = i === activeIndex;
                return (
                  <li
                    key={href}
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    onMouseEnter={() => setHoverIndex(i)}
                  >
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      onFocus={() => setHoverIndex(i)}
                      onBlur={() => setHoverIndex(null)}
                      className={`wf-link relative z-10 block rounded-full px-3.5 py-2 font-body text-sm ${
                        i === shownIndex ? "wf-link--on" : ""
                      } ${
                        active
                          ? "font-medium text-secondary"
                          : "text-foreground"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>

     <a
  href={WHATSAPP_URL}
  target="_blank"
  rel="noopener noreferrer"
  className="wf-cta group relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-primary py-2 pl-4 pr-3.5 font-body text-[0.8rem] font-medium text-background transition duration-300 hover:-translate-y-0.5 hover:bg-secondary hover:shadow-lg hover:shadow-secondary/30 active:translate-y-0 motion-reduce:transition-none"
>
  Enquire now
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    className="shrink-0 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
  >
    <path d="M11 5H7a4 4 0 0 0-4 4v4a4 4 0 0 0 4 4v3l4-3h5a4 4 0 0 0 4-4v-2" />
    <path d="M8 11h.01M11.5 11h.01M15 11h.01" strokeWidth="2.4" />
    <path className="wf-spark" fill="currentColor" stroke="none"
      d="M18 1l1.2 3.3 3.3 1.2-3.3 1.2L18 10l-1.2-3.3-3.3-1.2 3.3-1.2z" />
  </svg>
</a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full text-foreground transition-colors hover:bg-mint-tint md:hidden"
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

          <span aria-hidden="true" className="wf-progress" />
        </nav>

        {/* Mobile menu: a card that drops below the bar */}
        <div
          id="mobile-menu"
          inert={!open}
          className={`absolute inset-x-0 top-full mt-2 origin-top rounded-3xl border border-border/70 bg-background/95 p-4 shadow-xl shadow-black/15 backdrop-blur-md transition-all duration-300 motion-reduce:transition-none md:hidden ${
            open
              ? "visible translate-y-0 scale-100 opacity-100"
              : "invisible -translate-y-2 scale-95 opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map(({ label, href }) => {
              const active = isActivePath(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-full px-5 py-3 font-body text-sm transition-colors hover:bg-mint-tint ${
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
                className="flex-1 rounded-full bg-primary px-5 py-3 text-center font-body text-sm font-medium text-background transition-colors hover:bg-secondary"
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
    </header>
  );
}