"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

import { PACKAGES, PACKAGE_FILTERS } from "../data/packagesData";
import PackageMap from "./PackageMap";

const CSS = `
@keyframes pk-in { from { opacity:0; transform:translateY(14px) } to { opacity:1; transform:none } }
@keyframes pk-img { from { opacity:0; transform:scale(1.04) } to { opacity:1; transform:none } }
.pk-in { animation:pk-in .55s cubic-bezier(.2,.7,.2,1) both }
.pk-img { animation:pk-img .7s cubic-bezier(.2,.7,.2,1) both }
.pk-shimmer { background-image:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.55) 50%,transparent 70%); background-size:250% 100%; animation:pk-shine 3.2s ease-in-out infinite }
@keyframes pk-shine { from { background-position:150% 0 } to { background-position:-50% 0 } }
.pk-rows { display:grid; grid-template-rows:0fr; transition:grid-template-rows .45s cubic-bezier(.2,.7,.2,1) }
.pk-rows[data-open="true"] { grid-template-rows:1fr }
@media (prefers-reduced-motion:reduce) { .pk-in, .pk-img, .pk-shimmer { animation:none } .pk-rows { transition:none } }
`;

const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

// Counts up to `value` whenever it changes
function useCountUp(value, ms = 600) {
  const [n, setN] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(value); from.current = value; return; }
    const start = performance.now();
    const a = from.current;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / ms);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(a + (value - a) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, ms]);
  return n;
}

// Image slot with a cursor-follow tilt. Pass a real `src` later (swap the placeholder for next/image).
function ImageSlot({ pkg }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };
  const reset = () => ref.current && (ref.current.style.transform = "");

  return (
    <div onPointerMove={onMove} onPointerLeave={reset} className="relative">
      <div ref={ref} key={pkg.id} className="pk-img relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-mint-tint via-surface to-accent/60 transition-transform duration-200 ease-out">
        {/* IMAGE SPACE: replace with <Image src={pkg.image} alt={pkg.name} fill className="object-cover" /> */}
        {pkg.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={pkg.image} alt={pkg.name} className="size-full object-cover" />
        ) : (
          <div className="grid size-full place-items-center text-[0.65rem] uppercase tracking-[0.3em] text-foreground/40">Image · 16:10</div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-widest backdrop-blur">{pkg.category}</span>
        <span className="absolute bottom-3 right-3 rounded-full bg-primary/85 px-3 py-1 text-xs text-background backdrop-blur">★ {pkg.rating}</span>
      </div>
    </div>
  );
}

function Detail({ pkg }) {
  const [open, setOpen] = useState(false);
  const price = useCountUp(pkg.price);

  useEffect(() => setOpen(false), [pkg.id]);

  return (
    <div className="flex h-full flex-col gap-4">
      <ImageSlot pkg={pkg} />

      <div key={pkg.id} className="flex flex-1 flex-col gap-4">
        <div className="pk-in flex items-start justify-between gap-4">
          <div>
            <h3 className="font-editorial text-3xl font-semibold leading-tight">{pkg.name}</h3>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-foreground/60">{pkg.place}</p>
          </div>
          <div className="text-right">
            <p className="text-[0.6rem] uppercase tracking-[0.25em] text-foreground/60">From / person</p>
            <p className="font-editorial text-3xl font-semibold tabular-nums text-secondary">{inr(price)}</p>
          </div>
        </div>

        <p className="pk-in text-sm leading-relaxed text-foreground/80 [animation-delay:.06s]">{pkg.blurb}</p>

        <div className="pk-in flex flex-wrap gap-2 text-xs [animation-delay:.1s]">
          {[`${pkg.days}D / ${pkg.nights}N`, pkg.group].map((t) => (
            <span key={t} className="rounded-full border border-border bg-surface px-3 py-1">{t}</span>
          ))}
        </div>

        <ul className="grid gap-2 sm:grid-cols-2">
          {pkg.highlights.map((h, i) => (
            <li key={h} className="pk-in flex items-center gap-2 text-sm" style={{ animationDelay: `${0.14 + i * 0.06}s` }}>
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent text-[0.6rem] text-foreground">✓</span>
              {h}
            </li>
          ))}
        </ul>

        <div className="pk-in rounded-2xl border border-border bg-surface/70 [animation-delay:.3s]">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em]">
            Itinerary
            <span className={`text-base leading-none transition-transform duration-300 ${open ? "rotate-45" : ""}`}>+</span>
          </button>
          <div className="pk-rows" data-open={open}>
            <ol className="overflow-hidden">
              <div className="space-y-3 px-4 pb-4">
                {pkg.itinerary.map((s, i) => (
                  <li key={s.day} className="relative flex gap-3 pl-1" style={{ transition: "opacity .4s", transitionDelay: `${i * 70}ms`, opacity: open ? 1 : 0 }}>
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-secondary" />
                    <p className="text-sm"><span className="font-semibold">{s.day}</span> <span className="text-foreground/75">· {s.text}</span></p>
                  </li>
                ))}
              </div>
            </ol>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
          <Link href={`/contact?package=${pkg.id}`} className="relative overflow-hidden rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background transition hover:-translate-y-0.5 hover:shadow-lg">
            <span className="pk-shimmer pointer-events-none absolute inset-0" />
            <span className="relative">Enquire now</span>
          </Link>
          <Link href={`/packages/${pkg.id}`} className="rounded-full border border-secondary/50 px-6 py-3 text-sm transition hover:-translate-y-0.5 hover:bg-mint-tint">View full details</Link>
        </div>
      </div>
    </div>
  );
}

export default function Packages() {
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(PACKAGES[0].id);

  const list = useMemo(() => PACKAGES.filter((p) => filter === "All" || p.category === filter), [filter]);
  const selected = list.find((p) => p.id === selectedId) ?? list[0];

  const pick = (f) => {
    setFilter(f);
    const next = PACKAGES.filter((p) => f === "All" || p.category === f);
    if (!next.some((p) => p.id === selectedId)) setSelectedId(next[0].id);
  };

  // Clicking a pin that's hidden by the current filter resets the filter to All
  const pickFromMap = (id) => {
    const p = PACKAGES.find((x) => x.id === id);
    if (filter !== "All" && p.category !== filter) setFilter("All");
    setSelectedId(id);
  };

  return (
    <section id="packages" className="relative px-4 py-10 text-foreground sm:px-6 md:py-16">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="mx-auto w-full max-w-7xl rounded-[2rem] border border-white/60 bg-background/90 shadow-2xl shadow-black/25 backdrop-blur-md">
        <div className="px-6 py-8 sm:px-10 lg:px-12">
          {/* Header */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.35em] text-secondary">Curated journeys</p>
              <h2 className="mt-2 font-editorial text-4xl font-medium leading-none sm:text-5xl">Our packages</h2>
            </div>
            <div role="tablist" aria-label="Filter packages" className="flex flex-wrap gap-1 rounded-full border border-border bg-surface p-1">
              {PACKAGE_FILTERS.map((f) => (
                <button key={f} role="tab" aria-selected={filter === f} type="button" onClick={() => pick(f)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs transition duration-300 ${filter === f ? "bg-primary text-background shadow" : "text-foreground/70 hover:bg-mint-tint"}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Body */}
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-10">
            {/* Left: list + map */}
            <div className="flex min-w-0 flex-col gap-4">
              <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0" role="listbox" aria-label="Packages">
                {list.map((p, i) => {
                  const on = p.id === selected.id;
                  return (
                    <li key={p.id} className="pk-in min-w-[230px] lg:min-w-0" style={{ animationDelay: `${i * 0.05}s` }}>
                      <button type="button" role="option" aria-selected={on} onClick={() => setSelectedId(p.id)}
                        className={`group relative flex w-full cursor-pointer items-center gap-4 overflow-hidden rounded-2xl border p-3 text-left transition duration-300 ${on ? "border-secondary/50 bg-mint-tint shadow-md" : "border-border bg-transparent hover:-translate-y-0.5 hover:bg-surface"}`}>
                        <span className={`absolute inset-y-3 left-0 w-1 rounded-r-full bg-secondary transition-all duration-300 ${on ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"}`} />
                        <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-accent/70 to-mint-tint text-[0.55rem] uppercase tracking-widest text-foreground/40 transition duration-500 group-hover:scale-105">
                          {p.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.image} alt="" className="size-full object-cover" />
                          ) : "IMG"}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-editorial text-xl font-semibold leading-tight">{p.name}</span>
                          <span className="mt-0.5 block text-[0.68rem] uppercase tracking-[0.15em] text-foreground/60">{p.days}D · {p.category}</span>
                        </span>
                        <span className="text-right">
                          <span className="block text-sm font-semibold tabular-nums">{inr(p.price)}</span>
                          <span className={`block text-xs text-secondary transition duration-300 ${on ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`}>→</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <PackageMap packages={PACKAGES} visibleIds={list.map((p) => p.id)} selectedId={selected.id} onSelect={pickFromMap} />
            </div>

            {/* Right: detail */}
            <div className="rounded-3xl border border-border bg-background/70 p-4 sm:p-5">
              <Detail pkg={selected} />
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
            <p className="text-xs uppercase tracking-[0.2em] text-foreground/60">Showing {list.length} featured journeys</p>
            <Link href="/packages"
              className="group inline-flex items-center gap-3 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-background transition hover:-translate-y-0.5 hover:shadow-lg">
              View more packages
              <span className="grid size-6 place-items-center rounded-full bg-background/20 transition duration-300 group-hover:translate-x-1 group-hover:bg-background/30">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}