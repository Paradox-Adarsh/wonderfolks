"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { HERO_SERVICES, HERO_TAGLINE } from "../data/heroData";
import { HERO_ICONS } from "./HeroIcons";

// name, latitude, longitude
const PLACES = [["Kerala", 10, 76], ["Ladakh", 34, 77], ["Rajasthan", 27, 74], ["Maldives", 3, 73], ["Bali", -8, 115], ["Thailand", 14, 101]];
const R = 110; // globe radius in px

const CSS = `
@keyframes hr-rise { from { opacity:0; transform:translateY(28px); filter:blur(8px) } to { opacity:1; transform:none; filter:none } }
@keyframes hr-ping { from { box-shadow:0 0 0 0 rgba(38,121,94,.6) } to { box-shadow:0 0 0 14px rgba(38,121,94,0) } }
@keyframes hr-orbit { from { transform:rotateX(72deg) rotateZ(0) } to { transform:rotateX(72deg) rotateZ(360deg) } }
.hr-rise { animation:hr-rise .9s cubic-bezier(.2,.7,.2,1) both }
.hr-3d { transform-style:preserve-3d }
.hr-orbit { transform:rotateX(72deg); animation:hr-orbit 9s linear infinite }
.hr-on { animation:hr-ping 1.4s infinite }
@media (prefers-reduced-motion:reduce) { .hr-rise, .hr-orbit, .hr-on { animation:none } }
`;

// A draggable wireframe globe built with CSS 3D transforms
function Globe({ active }) {
  const globe = useRef(null);
  const rot = useRef({ x: -15, y: -80 });
  const drag = useRef(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame;
    const loop = () => {
      const r = rot.current;
      if (!drag.current) {
        if (active !== null) {
          // turn the shortest way to the chosen place
          const [, lat, lon] = PLACES[active];
          r.y += ((((-lon - r.y) % 360) + 540) % 360 - 180) * 0.07;
          r.x += (-lat - r.x) * 0.07;
        } else if (!still) r.y += 0.15;
      }
      if (globe.current) globe.current.style.transform = `rotateX(${r.x}deg) rotateY(${r.y}deg)`;
      frame = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(frame);
  }, [active]);

  const move = (e) => {
    if (!drag.current) return;
    rot.current.y += (e.clientX - drag.current.x) * 0.5;
    rot.current.x = Math.max(-60, Math.min(60, rot.current.x - (e.clientY - drag.current.y) * 0.5));
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const stop = () => (drag.current = null);

  return (
    <div aria-hidden="true" className="relative mx-auto size-[260px] cursor-grab touch-none select-none [perspective:800px] active:cursor-grabbing"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, y: e.clientY }; }}
      onPointerMove={move} onPointerUp={stop} onPointerCancel={stop}>
      <div className="absolute inset-[20px] rounded-full bg-[radial-gradient(circle_at_32%_28%,var(--background),var(--mint-tint)_45%,var(--accent))] shadow-xl shadow-secondary/30" />
      <div className="hr-3d absolute left-1/2 top-1/2">
        <div ref={globe} className="hr-3d">
          {[0, 30, 60, 90, 120, 150].map((a) => (
            <span key={a} className="absolute rounded-full border border-secondary/35" style={{ width: R * 2, height: R * 2, left: -R, top: -R, transform: `rotateY(${a}deg)` }} />
          ))}
          {[-45, 0, 45].map((lat) => {
            const c = R * Math.cos((lat * Math.PI) / 180);
            return <span key={lat} className="absolute rounded-full border border-secondary/35" style={{ width: c * 2, height: c * 2, left: -c, top: -c, transform: `translateY(${-R * Math.sin((lat * Math.PI) / 180)}px) rotateX(90deg)` }} />;
          })}
          {PLACES.map(([name, lat, lon], i) => (
            <span key={name} className="hr-3d absolute" style={{ transform: `rotateY(${lon}deg) rotateX(${lat}deg) translateZ(${R + 2}px)` }}>
              <span className={`absolute rounded-full border-2 border-background ${active === i ? "hr-on -left-2 -top-2 size-4 bg-primary" : "-left-1 -top-1 size-2.5 bg-secondary"}`} />
            </span>
          ))}
        </div>
      </div>
      <div className="hr-orbit pointer-events-none absolute inset-0 rounded-full border border-dashed border-secondary/60" />
    </div>
  );
}

export default function Hero() {
  const [active, setActive] = useState(null);

  return (
    <section className="relative flex min-h-svh items-end justify-center px-4 pb-8 pt-28 text-foreground sm:px-6 md:pb-14">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="hr-rise w-full max-w-7xl rounded-[2rem] border border-white/60 bg-background/90 shadow-2xl shadow-black/25 backdrop-blur-md">
        <div className="grid items-center gap-8 px-6 py-8 sm:px-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-10 lg:px-12">
          <div className="order-1 text-center lg:order-2">
            <h1 className="font-logo text-[2.6rem] font-bold leading-none tracking-tight sm:text-6xl">Wonderfolks</h1>
            <p className="mt-3 pl-[0.35em] text-xs uppercase tracking-[0.35em] sm:text-sm">Travel Collective</p>
            <div className="mt-4"><Globe active={active} /></div>
            <div className="mt-3 flex max-w-sm flex-wrap justify-center gap-2 lg:mx-auto">
              {PLACES.map(([name], i) => (
                <button key={name} type="button" aria-pressed={active === i} onClick={() => setActive(active === i ? null : i)}
                  className={`cursor-pointer rounded-full border border-secondary/50 px-3 py-1 text-xs text-foreground transition hover:-translate-y-0.5 ${active === i ? "bg-accent font-semibold" : ""}`}>
                  {name}
                </button>
              ))}
            </div>
            <p className="mt-3 h-5 text-sm" aria-live="polite">
              {active === null ? "Drag the globe or pick a place" : <Link href={`/destinations/${PLACES[active][0].toLowerCase()}`} className="font-semibold underline underline-offset-4">Explore {PLACES[active][0]}</Link>}
            </p>
          </div>

          <div className="hr-rise order-2 text-center [animation-delay:.3s] lg:order-1 lg:text-left">
            <p className="font-editorial text-3xl font-medium leading-[1.15] lg:text-4xl">
              {HERO_TAGLINE.lead} <em className="text-secondary">{HERO_TAGLINE.emphasis}</em>
            </p>
            <p className="mt-4 text-[0.7rem] uppercase tracking-[0.3em] text-foreground/70">{HERO_TAGLINE.caption}</p>
            <Link href="/contact" className="mt-6 inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-1 hover:shadow-lg">
              Plan your journey
            </Link>
          </div>

            <ul className="order-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 lg:border-l lg:border-border lg:pl-8">
              {HERO_SERVICES.map(({ label, icon }, i) => {
                const Icon = HERO_ICONS[icon];
                return (
                  <li key={label} className="hr-rise" style={{ animationDelay: `${0.45 + i * 0.1}s` }}>
                    <div className="group/item flex items-center gap-4 rounded-full p-1.5 transition duration-300 hover:translate-x-2 hover:bg-mint-tint">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint-tint transition duration-500 group-hover/item:rotate-[360deg] group-hover/item:bg-accent">
                        <Icon className="size-5" />
                      </span>
                      <span className="text-[0.68rem] uppercase leading-relaxed tracking-[0.22em] text-foreground/80">{label}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
        </div>
      </div>
    </section>
  );
}