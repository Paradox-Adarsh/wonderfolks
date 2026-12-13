"use client";

import { useState } from "react";

import DestinationCard from "./DestinationCard";
import { DESTINATIONS } from "../data/destinationsData";

const PAGE_SIZE = 3;

// Tilt (r) and vertical offset (y) for each ticket on a page, used on large screens
const POSES = [
  { r: "-2.5deg", y: "30px" },
  { r: "1.5deg", y: "-6px" },
  { r: "-1.5deg", y: "38px" },
];

const CSS = `
@keyframes dc-in { from { opacity:0; transform:translateX(var(--dx,40px)) scale(.96); filter:blur(6px) } to { opacity:1; transform:none; filter:none } }
@keyframes dc-slam {
  0% { transform:scale(2.4) rotate(24deg); opacity:0 }
  55% { transform:scale(.88) rotate(-4deg); opacity:1 }
  75% { transform:scale(1.07) rotate(1deg) }
  100% { transform:none; opacity:1 }
}
@keyframes dc-ink { from { transform:scale(.7); opacity:.8 } to { transform:scale(1.9); opacity:0 } }
@keyframes dc-fly {
  0% { offset-distance:0%; opacity:0 } 10% { opacity:1 } 90% { opacity:1 } 100% { offset-distance:100%; opacity:0 }
}
@keyframes dc-dash { to { stroke-dashoffset:-20 } }

.dc-card { animation:dc-in .65s cubic-bezier(.2,.7,.2,1) both }
.dc-slam { animation:dc-slam .6s cubic-bezier(.3,1.3,.5,1) both }
.dc-ink { animation:dc-ink .8s ease-out both }
.dc-plane { offset-path:path("M4 56 Q 112 -28 220 56"); offset-rotate:auto; animation:dc-fly 6s linear infinite }
.dc-path { animation:dc-dash 1.2s linear infinite }

/* Ticket edge notches sit on the perforation line (stub is 78px tall) */
.dc-ticket {
  --n: 11px;
  -webkit-mask:
    radial-gradient(circle var(--n) at 0 calc(100% - 78px), #0000 97%, #000) left / 51% 100% no-repeat,
    radial-gradient(circle var(--n) at 100% calc(100% - 78px), #0000 97%, #000) right / 51% 100% no-repeat;
  mask:
    radial-gradient(circle var(--n) at 0 calc(100% - 78px), #0000 97%, #000) left / 51% 100% no-repeat,
    radial-gradient(circle var(--n) at 100% calc(100% - 78px), #0000 97%, #000) right / 51% 100% no-repeat;
}
.dc-barcode {
  background:repeating-linear-gradient(90deg,var(--foreground) 0 2px,transparent 2px 4px,var(--foreground) 4px 5px,transparent 5px 8px,var(--foreground) 8px 11px,transparent 11px 13px);
}
.dc-rows { display:grid; grid-template-rows:0fr; transition:grid-template-rows .5s cubic-bezier(.2,.7,.2,1) }
.dc-rows[data-open="true"] { grid-template-rows:1fr }

@media (prefers-reduced-motion:reduce) {
  .dc-card, .dc-slam, .dc-ink, .dc-plane, .dc-path { animation:none }
  .dc-rows { transition:none }
}
`;

const Plane = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
  </svg>
);

export default function Destinations() {
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);

  const pages = Math.ceil(DESTINATIONS.length / PAGE_SIZE);
  const start = page * PAGE_SIZE;
  const items = DESTINATIONS.slice(start, start + PAGE_SIZE);

  const go = (n) => {
    const t = Math.min(pages - 1, Math.max(0, n));
    if (t === page) return;
    setDir(t > page ? 1 : -1);
    setPage(t);
  };

  const shadow = "[text-shadow:0_2px_16px_rgba(0,0,0,0.45)]";
  const arrow = `cursor-pointer text-2xl text-white transition duration-300 hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:translate-x-0 disabled:hover:text-white ${shadow}`;

  return (
    <section id="destinations" className="relative overflow-x-clip px-4 py-12 text-white sm:px-6 md:py-20">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="mx-auto max-w-7xl">
        {/* Header with a little flight path */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className={shadow}>
            <p className="text-[0.7rem] uppercase tracking-[0.35em] text-accent">Destinations</p>
            <h2 className="mt-2 font-editorial text-5xl font-medium leading-none sm:text-6xl">
              Where to <em className="text-accent">next?</em>
            </h2>
            <p className="mt-3 max-w-sm text-sm italic text-white/85">Tap a ticket to get it stamped, then find out more.</p>
          </div>

          <div aria-hidden="true" className="relative hidden h-16 w-56 sm:block">
            <svg viewBox="0 0 224 64" className="absolute inset-0 size-full">
              <path d="M4 56 Q 112 -28 220 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" className="dc-path text-accent/70" />
            </svg>
            <span className="dc-plane absolute left-0 top-0 -m-2.5 block size-5 text-accent">
              <Plane className="size-full rotate-90" />
            </span>
          </div>
        </div>

        {/* Tickets: staggered and slightly tilted on large screens */}
        <ul key={page} style={{ "--dx": `${dir * 48}px` }} className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 lg:pb-12 lg:pt-4">
          {items.map((d, i) => <DestinationCard key={d.slug} d={d} index={i} pose={POSES[i]} />)}
        </ul>

        {/* Pagination: no boxes, just arrows, numbers and a sliding underline */}
        <nav aria-label="Destination pages" className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p aria-live="polite" className={`text-xs italic text-white/85 ${shadow}`}>
            Showing {start + 1}–{start + items.length} of {DESTINATIONS.length} destinations
          </p>

          <div className="flex items-center gap-5">
            <button type="button" aria-label="Previous page" disabled={page === 0} onClick={() => go(page - 1)} className={`${arrow} hover:-translate-x-1`}>←</button>

            <ol className="relative flex">
              {Array.from({ length: pages }, (_, i) => (
                <li key={i}>
                  <button
                    type="button"
                    aria-label={`Page ${i + 1}`}
                    aria-current={i === page ? "page" : undefined}
                    onClick={() => go(i)}
                    className={`h-10 w-12 cursor-pointer text-sm tabular-nums transition-colors duration-300 ${shadow} ${i === page ? "font-semibold text-accent" : "text-white/75 hover:text-white"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </button>
                </li>
              ))}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-0.5 w-12 rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
                style={{ transform: `translateX(${page * 48}px)` }}
              />
            </ol>

            <button type="button" aria-label="Next page" disabled={page === pages - 1} onClick={() => go(page + 1)} className={`${arrow} hover:translate-x-1`}>→</button>
          </div>
        </nav>
      </div>
    </section>
  );
}