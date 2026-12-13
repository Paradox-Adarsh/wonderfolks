"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import CountUp from "../../ui/CountUp";

const STATS = [
  { to: 1200, suffix: "+", label: "Travellers hosted" },
  { to: 40, suffix: "+", label: "Destinations" },
  { to: 2019, from: 2000, plain: true, label: "Founded" },
];
const VALUES = ["Unhurried", "Personal", "Local", "Clear"];

const CSS = `
@keyframes at-rise { from { opacity:0; transform:translateY(36px) scale(.98) } to { opacity:1; transform:none } }
@keyframes at-morph {
  0%,100% { border-radius:62% 38% 55% 45% / 45% 58% 42% 55% }
  50% { border-radius:40% 60% 38% 62% / 60% 40% 60% 40% }
}
@keyframes at-float { 0%,100% { translate:0 0 } 50% { translate:0 -10px } }
@keyframes at-spin { to { rotate:360deg } }
@keyframes at-glow { 0%,100% { opacity:.5; scale:1 } 50% { opacity:.9; scale:1.15 } }
@keyframes at-underline { to { background-size:100% .16em } }
.at-blob { animation:at-morph 12s ease-in-out infinite }
.at-float { animation:at-float 6s ease-in-out infinite }
.at-spin { animation:at-spin 18s linear infinite }
.at-glow { animation:at-glow 7s ease-in-out infinite }
.at-ink { background:linear-gradient(var(--accent),var(--accent)) 0 94% / 0 .16em no-repeat }
.at-ink[data-seen="true"] { animation:at-underline 1s .35s cubic-bezier(.2,.7,.2,1) forwards }
@supports (animation-timeline: view()) {
  .at-scroll { animation:at-rise linear both; animation-timeline:view(); animation-range:entry 0% entry 45% }
}
@media (prefers-reduced-motion:reduce) {
  .at-blob, .at-float, .at-spin, .at-glow, .at-scroll { animation:none }
  .at-ink { background-size:100% .16em }
}
`;

const imgBg = (name) => ({ backgroundImage: `url(/images/about/${name}.jpg)` });

export default function AboutTeaser() {
  const root = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pointer parallax for the image collage
  const move = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", ((e.clientX - b.left) / b.width - 0.5) * 2);
    e.currentTarget.style.setProperty("--py", ((e.clientY - b.top) / b.height - 0.5) * 2);
  };
  const reset = (e) => { e.currentTarget.style.setProperty("--px", 0); e.currentTarget.style.setProperty("--py", 0); };

  return (
    <section id="about" ref={root} className="relative px-4 py-10 sm:px-6 md:py-16">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="at-scroll relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-accent/25 bg-gradient-to-br from-ocean-deep via-deep-mint to-ocean-deep text-background shadow-2xl shadow-black/40">
        {/* Soft mint glows */}
        <div aria-hidden="true" className="at-glow pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-accent/25 blur-3xl" />
        <div aria-hidden="true" className="at-glow pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-secondary/40 blur-3xl [animation-delay:-3s]" />

        <div className="relative grid items-center gap-10 px-6 py-8 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-12">
          {/* Image collage (IMAGE SPACES) */}
          <div onPointerMove={move} onPointerLeave={reset} className="relative mx-auto aspect-[5/4] w-full max-w-md">
            <div className="absolute inset-0 bottom-[14%] right-[16%] transition-transform duration-300 ease-out"
              style={{ transform: "translate(calc(var(--px,0) * 10px), calc(var(--py,0) * 10px))" }}>
              <div className="at-blob relative size-full overflow-hidden bg-gradient-to-br from-accent to-secondary ring-1 ring-accent/40">
                <span className="absolute inset-0 grid place-items-center text-[0.6rem] uppercase tracking-[0.3em] text-ocean-deep/60">Image</span>
                <div className="absolute inset-0 bg-cover bg-center" style={imgBg("story")} />
              </div>
            </div>

            <div className="absolute bottom-0 right-0 w-[46%] transition-transform duration-300 ease-out"
              style={{ transform: "translate(calc(var(--px,0) * -16px), calc(var(--py,0) * -16px))" }}>
              <div className="at-float relative aspect-square overflow-hidden rounded-3xl border-4 border-deep-mint bg-gradient-to-br from-mint-tint to-accent shadow-xl shadow-black/40">
                <span className="absolute inset-0 grid place-items-center text-[0.6rem] uppercase tracking-[0.3em] text-ocean-deep/50">Image</span>
                <div className="absolute inset-0 bg-cover bg-center" style={imgBg("mission")} />
              </div>
            </div>

            {/* Rotating badge */}
            <div className="absolute right-[2%] top-[2%] grid size-24 place-items-center rounded-full bg-accent text-ocean-deep shadow-lg shadow-black/30">
              <span aria-hidden="true" className="at-spin absolute inset-1.5 rounded-full border border-dashed border-ocean-deep/50" />
              <span className="text-center font-editorial text-sm leading-tight">Since<br /><b className="text-lg">2019</b></span>
            </div>
          </div>

          {/* Copy */}
          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.35em] text-accent">About Wonderfolks</p>
            <h2 className="mt-3 font-editorial text-4xl font-medium leading-[1.05] sm:text-5xl">
              Travel, <em className="at-ink not-italic text-accent" data-seen={seen}>considered.</em>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-background/75">
              We are a travel collective crafting slower, more personal journeys: small groups, local hosts and enough time to actually be somewhere.
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {VALUES.map((v) => (
                <li key={v} className="cursor-default rounded-full border border-accent/30 bg-white/5 px-4 py-1.5 text-xs transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-ocean-deep">{v}</li>
              ))}
            </ul>

            <dl className="mt-6 grid max-w-md grid-cols-3 divide-x divide-white/15">
              {STATS.map(({ label, ...c }) => (
                <div key={label} className="flex flex-col-reverse px-4 first:pl-0">
                  <dt className="text-[0.68rem] uppercase tracking-[0.15em] text-background/60">{label}</dt>
                  <dd className="font-editorial text-3xl font-semibold text-accent"><CountUp {...c} /></dd>
                </div>
              ))}
            </dl>

            <Link href="/about" className="group relative mt-7 inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent py-2 pl-6 pr-2 text-sm font-semibold text-ocean-deep transition hover:shadow-xl hover:shadow-accent/20">
              <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-background transition duration-500 ease-out group-hover:translate-x-0" />
              <span className="relative">Know more</span>
              <span className="relative grid size-9 place-items-center rounded-full bg-ocean-deep text-accent transition duration-500 group-hover:-rotate-45">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}