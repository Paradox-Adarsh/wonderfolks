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
@keyframes at-rise { from { transform:translateY(110%) skewY(5deg) } to { transform:none } }
@keyframes at-fade { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:none } }
@keyframes at-wipe-x { from { clip-path:inset(0 100% 0 0) } to { clip-path:inset(0 0 0 0) } }
@keyframes at-wipe-y { from { clip-path:inset(0 0 100% 0) } to { clip-path:inset(0 0 0 0) } }
@keyframes at-bracket { from { opacity:0; width:0; height:0 } to { opacity:1; width:2.25rem; height:2.25rem } }
@keyframes at-fill { to { background-size:100% 100% } }
@keyframes at-marquee { to { transform:translateX(-50%) } }
@keyframes at-ping { 0% { transform:scale(.4); opacity:.9 } 100% { transform:scale(2.8); opacity:0 } }
@keyframes at-scan { 0%,100% { opacity:.25 } 50% { opacity:.7 } }

/* Everything starts hidden; one sequence runs when the section is seen */
.at-line { overflow:hidden; padding-bottom:.14em; margin-bottom:-.14em }
.at-line > span { display:block; transform:translateY(110%) }
.at-fade, .at-wipe-x, .at-wipe-y { opacity:0 }
.at-br { opacity:0; width:0; height:0 }

[data-seen="true"] .at-line > span { animation:at-rise 1.15s var(--d,0s) cubic-bezier(.2,.8,.15,1) forwards }
[data-seen="true"] .at-fade { animation:at-fade .9s var(--d,0s) cubic-bezier(.2,.7,.2,1) forwards }
[data-seen="true"] .at-wipe-x { opacity:1; animation:at-wipe-x 1.5s var(--d,0s) cubic-bezier(.7,0,.2,1) both }
[data-seen="true"] .at-wipe-y { opacity:1; animation:at-wipe-y 1.2s var(--d,0s) cubic-bezier(.7,0,.2,1) both }
[data-seen="true"] .at-br { animation:at-bracket .9s var(--d,0s) cubic-bezier(.2,.8,.2,1) forwards }

/* Outlined word that fills with the accent colour */
.at-outline {
  display:inline-block;
  color:transparent;
  -webkit-text-stroke:1.5px rgba(255,255,255,.95);
  paint-order:stroke fill;
  background:linear-gradient(var(--accent, var(--color-accent)), var(--accent, var(--color-accent))) 0 0 / 0% 100% no-repeat;
  -webkit-background-clip:text; background-clip:text;
  transition:-webkit-text-stroke-color .4s;
}
[data-seen="true"] .at-outline { animation:at-fill 1.4s 1.7s cubic-bezier(.7,0,.2,1) forwards }
.at-outline:hover { -webkit-text-stroke-color:var(--accent, var(--color-accent)) }

/* Marquee of values */
.at-mask { mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent); -webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent) }
.at-marquee { display:flex; width:max-content; animation:at-marquee 40s linear infinite }
.at-mwrap:hover .at-marquee { animation-play-state:paused }
.at-mtext {
  color:transparent; -webkit-text-stroke:1px rgba(255,255,255,.7);
  transition:color .4s, -webkit-text-stroke-color .4s;
}
.at-mtext:hover { color:#fff }

.at-ping { animation:at-ping 2.6s ease-out infinite }
.at-scanline { animation:at-scan 3s ease-in-out infinite }

@media (prefers-reduced-motion:reduce) {
  .at-line > span, .at-fade, .at-wipe-x, .at-wipe-y { opacity:1; transform:none; animation:none !important }
  .at-br { opacity:1; width:2.25rem; height:2.25rem; animation:none !important }
  .at-outline { background-size:100% 100%; animation:none !important }
  .at-marquee, .at-ping, .at-scanline { animation:none }
}
`;

// Soft scrim so white type stays readable on the pale sky and the foam,
// faded at the top and bottom so the section melts into the page.
const SCRIM = {
  backgroundImage: [
    "linear-gradient(90deg, rgba(4,24,30,.62) 0%, rgba(4,24,30,.3) 48%, rgba(4,24,30,.14) 100%)",
    "linear-gradient(0deg, rgba(4,24,30,.6) 0%, transparent 46%)",
    "linear-gradient(180deg, rgba(4,24,30,.4) 0%, transparent 32%)",
  ].join(","),
  maskImage: "linear-gradient(180deg, transparent 0%, #000 14%, #000 86%, transparent 100%)",
  WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 14%, #000 86%, transparent 100%)",
};

const RULER = {
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(255,255,255,.55) 0 1px, transparent 1px 12px), repeating-linear-gradient(90deg, #fff 0 1px, transparent 1px 96px)",
  backgroundSize: "100% 45%, 100% 100%",
  backgroundPosition: "0 100%, 0 100%",
  backgroundRepeat: "no-repeat",
};

const parallax = (x, y) => ({
  translate: `calc(var(--mx,0) * ${x}px) calc(var(--my,0) * ${y}px)`,
  transition: "translate .5s ease-out",
});

export default function AboutTeaser() {
  const root = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setSeen(true), io.disconnect()),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pointer position drives headline parallax
  const move = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", ((e.clientX - b.left) / b.width - 0.5) * 2);
    e.currentTarget.style.setProperty("--my", ((e.clientY - b.top) / b.height - 0.5) * 2);
  };
  const reset = (e) => { e.currentTarget.style.setProperty("--mx", 0); e.currentTarget.style.setProperty("--my", 0); };

  // Scanner line that follows the pointer along the ruler
  const scan = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rx", `${e.clientX - b.left}px`);
  };

  return (
    <section
      id="about"
      ref={root}
      data-seen={seen}
      onPointerMove={move}
      onPointerLeave={reset}
      className="relative isolate flex min-h-[46rem] flex-col overflow-hidden bg-transparent px-6 py-14 text-white sm:px-12 lg:min-h-[52rem] lg:py-16"
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={SCRIM} />

      {/* Viewfinder corners */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-4 sm:inset-7">
        <span className="at-br absolute left-0 top-0 border-l border-t border-white/80" style={{ "--d": "0s" }} />
        <span className="at-br absolute right-0 top-0 border-r border-t border-white/80" style={{ "--d": ".1s" }} />
        <span className="at-br absolute bottom-0 left-0 border-b border-l border-white/80" style={{ "--d": ".2s" }} />
        <span className="at-br absolute bottom-0 right-0 border-b border-r border-white/80" style={{ "--d": ".3s" }} />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-12">
        {/* TOP BAR */}
        <div className="relative flex items-start justify-between gap-6 pb-4 [text-shadow:0_1px_14px_rgba(0,0,0,.45)]">
          <p className="at-fade text-sm tracking-wide" style={{ "--d": ".5s" }}>About Wonderfolks</p>
          <p className="at-fade flex items-center gap-3 text-sm" style={{ "--d": ".7s" }}>
            <span className="relative grid size-3 place-items-center" aria-hidden="true">
              <span className="at-ping absolute size-3 rounded-full bg-accent" />
              <span className="relative size-1.5 rounded-full bg-accent" />
            </span>
            Bali, Indonesia
          </p>
          <span aria-hidden="true" className="at-wipe-x absolute bottom-0 left-0 h-px w-full bg-white/45" style={{ "--d": ".35s" }} />
        </div>

        {/* MIDDLE: headline over the sea, copy over the cliffs */}
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <h2 className="font-editorial font-medium leading-[.88] lg:col-span-8">
            <span className="at-line block text-[clamp(3.25rem,10.5vw,8.5rem)]" style={parallax(-10, -6)}>
              <span style={{ "--d": ".7s" }}>Travel,</span>
            </span>
            <span className="at-line block pl-[6%] text-[clamp(3.25rem,10.5vw,8.5rem)]" style={parallax(14, 4)}>
              <span style={{ "--d": ".9s" }}><em className="at-outline not-italic">considered.</em></span>
            </span>
          </h2>

          <div className="relative max-w-sm pl-6 [text-shadow:0_1px_14px_rgba(0,0,0,.5)] lg:col-span-4 lg:justify-self-end">
            <span aria-hidden="true" className="at-wipe-y absolute bottom-0 left-0 top-0 w-px bg-accent" style={{ "--d": "1.3s" }} />
            <p className="at-fade text-base leading-relaxed text-white/95" style={{ "--d": "1.4s" }}>
              We are a travel collective crafting slower, more personal journeys: small groups, local hosts and enough time to actually be somewhere.
            </p>

            <Link
              href="/about"
              className="at-fade group mt-7 inline-flex items-center gap-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent"
              style={{ "--d": "1.6s" }}
            >
              <span className="transition-colors duration-300 group-hover:text-accent">Know more</span>
              <span aria-hidden="true" className="relative block h-px w-14 bg-white/60 transition-all duration-500 ease-out group-hover:w-28">
                <span className="absolute inset-y-0 left-0 w-0 bg-accent transition-all duration-500 ease-out group-hover:w-full" />
                <span className="absolute right-0 top-1/2 size-2 -translate-y-1/2 rotate-45 border-r border-t border-white transition-colors duration-300 group-hover:border-accent" />
              </span>
            </Link>
          </div>
        </div>

        {/* BOTTOM: readouts on a measured ruler, then the marquee */}
        <div>
          <dl className="grid max-w-3xl grid-cols-3 gap-6 [text-shadow:0_1px_14px_rgba(0,0,0,.5)]">
            {STATS.map(({ label, ...c }, i) => (
              <div key={label} className="relative pl-4">
                <span aria-hidden="true" className="at-wipe-y absolute inset-y-0 left-0 w-px bg-white/70" style={{ "--d": `${1.5 + i * 0.15}s` }} />
                <div className="at-fade flex flex-col-reverse" style={{ "--d": `${1.6 + i * 0.15}s` }}>
                  <dt className="mt-1 text-xs text-white/85">{label}</dt>
                  <dd className="font-editorial text-4xl font-semibold text-accent sm:text-5xl"><CountUp {...c} /></dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="group relative mt-6 h-6 cursor-crosshair" onPointerMove={scan}>
            <div aria-hidden="true" className="at-wipe-x absolute inset-0" style={{ ...RULER, "--d": "1.5s" }} />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 w-px -translate-x-1/2 bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ left: "var(--rx, 0px)", height: "7.5rem" }}
            >
              <span className="at-scanline absolute inset-0 bg-gradient-to-t from-accent to-transparent" />
              <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-accent" />
            </div>
          </div>

          <ul className="sr-only">{VALUES.map((v) => <li key={v}>{v}</li>)}</ul>
          <div aria-hidden="true" className="at-mwrap at-mask at-fade mt-5 overflow-hidden" style={{ "--d": "2s" }}>
            <div className="at-marquee font-editorial text-5xl font-medium sm:text-6xl">
              {[0, 1].map((k) => (
                <div key={k} className="flex shrink-0 items-center">
                  {VALUES.map((v) => (
                    <span key={v + k} className="flex items-center">
                      <span className="at-mtext px-8">{v}</span>
                      <span className="font-sans text-2xl font-light text-accent">+</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}