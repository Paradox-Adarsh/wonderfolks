"use client";

import { useState } from "react";
import Link from "next/link";

// Sample trips: replace with your real ones
const TRIPS = [
  { mood: "Slow down", emoji: "🌴", place: "Kerala", code: "COK", days: "6 days", best: "Sep to Mar", plan: ["Drift through the backwaters on a houseboat", "Walk the tea hills of Munnar", "End with two lazy beach days"] },
  { mood: "Chase heights", emoji: "🏔️", place: "Ladakh", code: "IXL", days: "8 days", best: "Jun to Sep", plan: ["Acclimatise in Leh’s old town", "Cross Khardung La into Nubra", "Camp beside Pangong lake"] },
  { mood: "Feel royal", emoji: "🏰", place: "Rajasthan", code: "JAI", days: "7 days", best: "Oct to Mar", plan: ["Explore Jaipur’s forts and bazaars", "Sleep in a heritage haveli", "Watch sunset over the Udaipur lakes"] },
  { mood: "Fall in love", emoji: "🐚", place: "Maldives", code: "MLE", days: "5 days", best: "Nov to Apr", plan: ["Wake up in a water villa", "Snorkel over the house reef", "Dinner on a sandbank"] },
];

const CSS = `
@keyframes mb-print { from { clip-path:inset(0 100% 0 0); transform:translateX(-24px) } to { clip-path:inset(-20px -20px -20px -20px); transform:none } }
@keyframes mb-stamp { from { opacity:0; transform:scale(2.4) rotate(12deg) } to { opacity:.9; transform:scale(1) rotate(-12deg) } }
@keyframes mb-taxi { 0% { left:0; opacity:0 } 15%,85% { opacity:1 } 100% { left:calc(100% - 1.5rem); opacity:0 } }
@keyframes mb-in { from { opacity:0; transform:translateY(10px) } to { opacity:1; transform:none } }
.mb-pass { animation:mb-print .7s cubic-bezier(.2,.8,.2,1) both }
.mb-stamp { animation:mb-stamp .45s .65s cubic-bezier(.3,1.5,.5,1) both }
.mb-plane { left:45%; animation:mb-taxi 3s ease-in-out infinite }
.mb-line { animation:mb-in .5s both }
@media (prefers-reduced-motion:reduce) {
  .mb-pass, .mb-plane, .mb-line { animation:none }
  .mb-stamp { animation:none; transform:rotate(-12deg) }
}
`;

export default function MoodBoarding() {
  const [active, setActive] = useState(0);
  const trip = TRIPS[active];

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <h2 className="text-center font-editorial text-4xl font-medium md:text-5xl">How do you want to feel?</h2>
      <p className="mt-3 text-center text-sm text-foreground/70">Pick a mood and we’ll print your boarding pass.</p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {TRIPS.map((t, i) => (
          <button
            key={t.place}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm transition hover:-translate-y-1 ${
              i === active ? "border-secondary bg-secondary text-background" : "border-border bg-surface"
            }`}
          >
            <span aria-hidden="true">{t.emoji}</span> {t.mood}
          </button>
        ))}
      </div>

      {/* key remounts the pass, so the animation replays on every pick */}
      <article key={trip.place} aria-live="polite" className="mb-pass mt-10 grid rounded-3xl bg-mint-tint md:grid-cols-[1fr_17rem]">
        <div className="p-6 sm:p-10">
          <div className="flex items-center gap-4 font-editorial text-4xl sm:text-5xl">
            <span>BOM</span>
            <span className="relative h-8 flex-1 border-b-2 border-dashed border-secondary/50" aria-hidden="true">
              <span className="mb-plane absolute -bottom-4 text-2xl text-secondary">✈︎</span>
            </span>
            <span>{trip.code}</span>
          </div>
          <h3 className="mt-6 font-editorial text-3xl text-secondary">{trip.place}</h3>
          <ul className="mt-3 space-y-2">
            {trip.plan.map((line, i) => (
              <li key={line} className="mb-line" style={{ animationDelay: `${0.35 + i * 0.15}s` }}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="relative flex flex-col justify-between gap-6 border-t-2 border-dashed border-secondary/40 p-6 sm:p-8 md:border-l-2 md:border-t-0">
          <dl className="space-y-3 text-sm">
            <div><dt className="text-foreground/60">Duration</dt><dd className="text-lg">{trip.days}</dd></div>
            <div><dt className="text-foreground/60">Best time</dt><dd className="text-lg">{trip.best}</dd></div>
          </dl>
          <span aria-hidden="true" className="mb-stamp absolute right-4 top-4 grid size-20 place-items-center rounded-full border-4 border-double border-secondary text-3xl">
            {trip.emoji}
          </span>
          <Link href={`/enquire?destination=${trip.place.toLowerCase()}`} className="rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-background transition hover:bg-secondary">
            Plan this trip
          </Link>
        </div>
      </article>
    </section>
  );
}