"use client";

import { useState } from "react";
import Link from "next/link";

import Stamp from "./Stamp";
import { ORIGIN } from "../data/destinationsData";

const Plane = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
  </svg>
);

export default function DestinationCard({ d, index, pose = {} }) {
  const [open, setOpen] = useState(false);

  // 3D tilt that follows the cursor
  const move = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rx", ((e.clientX - b.left) / b.width - 0.5) * 2);
    e.currentTarget.style.setProperty("--ry", ((e.clientY - b.top) / b.height - 0.5) * 2);
  };
  const reset = (e) => {
    e.currentTarget.style.setProperty("--rx", 0);
    e.currentTarget.style.setProperty("--ry", 0);
  };

  return (
       <li
      className="dc-card lg:transition-[rotate,translate] lg:duration-500 lg:[rotate:var(--r,0deg)] lg:[translate:0_var(--y,0px)] lg:hover:[rotate:0deg] lg:hover:[translate:0_calc(var(--y,0px)_-_10px)]"
      style={{ animationDelay: `${index * 0.09}s`, "--r": pose.r, "--y": pose.y }}
    >
      <div onPointerMove={move} onPointerLeave={reset} className="group drop-shadow-2xl [perspective:900px]">
        <article
          className="dc-ticket relative overflow-hidden rounded-2xl bg-background text-foreground transition-transform duration-200 ease-out"
          style={{ transform: "rotateX(calc(var(--ry,0) * -5deg)) rotateY(calc(var(--rx,0) * 6deg))" }}
        >
          {/* Image area (IMAGE SPACE) — click to stamp */}
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="block w-full cursor-pointer text-left">
            <span className="relative block h-44 overflow-hidden bg-gradient-to-br from-secondary via-deep-mint to-accent">
              <span className="absolute inset-0 grid place-items-center text-[0.6rem] uppercase tracking-[0.3em] text-background/50">Image</span>
              <span
                className="absolute inset-0 bg-cover bg-center transition duration-700 ease-out group-hover:scale-110"
                style={{ backgroundImage: `url(/images/destinations/${d.slug}.jpg)` }}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ocean-deep/85 via-ocean-deep/10 to-transparent" />

              <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-[0.65rem] font-bold tracking-[0.2em] text-ocean-deep">{d.code}</span>
              <span className="absolute right-3 top-3 rounded-full bg-ocean-deep/60 px-3 py-1 text-[0.65rem] italic text-background backdrop-blur">
                {open ? "Stamped ✓" : "Tap to stamp"}
              </span>

              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="block text-[0.65rem] uppercase tracking-[0.3em] text-accent">{d.country}</span>
                <span className="block font-editorial text-3xl font-semibold leading-tight text-white">{d.name}</span>
              </span>
            </span>
          </button>

          {/* Stamp */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute right-4 top-[136px] size-20 -rotate-12 transition-[rotate,color] duration-500 group-hover:-rotate-6 ${open ? "text-secondary" : "text-secondary/55"}`}
          >
            {open && <span className="dc-ink absolute inset-0 rounded-full border-2 border-secondary" />}
            <Stamp key={open ? "on" : "off"} label={d.name} code={d.code} className={`size-full ${open ? "dc-slam" : ""}`} />
          </span>

          {/* Details (all info in italics) */}
          <div className="px-5 pb-4 pt-4">
            <p className="pr-20 font-editorial text-xl italic leading-snug text-secondary">“{d.tagline}”</p>

            <dl className="mt-3 flex gap-6">
              {[["Best time", d.season], ["Duration", d.duration]].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.6rem] uppercase tracking-[0.2em] text-foreground/50">{k}</dt>
                  <dd className="text-sm italic">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="dc-rows" data-open={open}>
              <div className="overflow-hidden">
                <div className="space-y-3 pt-3">
                  <p className="text-sm italic leading-relaxed text-foreground/75">{d.info}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {d.highlights.map((h) => (
                      <li key={h} className="rounded-full bg-mint-tint px-3 py-1 text-xs italic">{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Perforated stub */}
          <div className="relative flex h-[78px] items-center justify-between gap-3 px-5">
            <span aria-hidden="true" className="absolute inset-x-5 top-0 border-t-2 border-dashed border-border" />
            <div>
              <p className="flex items-center gap-2 text-[0.7rem] font-semibold tracking-[0.25em]">
                {ORIGIN}
                <Plane className="size-4 rotate-90 text-secondary transition duration-500 group-hover:translate-x-2" />
                {d.code}
              </p>
              <span aria-hidden="true" className="dc-barcode mt-2 block h-4 w-28 opacity-60" />
            </div>

            <Link
              href={`/destinations/${d.slug}`}
              className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary py-2 pl-4 pr-2 text-xs font-semibold text-background"
            >
              <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-secondary transition duration-500 ease-out group-hover/btn:translate-x-0" />
              <span className="relative">Know more</span>
              <span className="relative grid size-6 place-items-center rounded-full bg-accent text-ocean-deep transition duration-500 group-hover/btn:-rotate-45">→</span>
            </Link>
          </div>
        </article>
      </div>
    </li>
  );
}