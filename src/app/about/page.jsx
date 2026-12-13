"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import CountUp from "../components/ui/CountUp";

// Add your images to public/images/about/ (a gradient shows until you do)
const BG_IMAGE = "/images/about_bali.jpg";
const PLACES = ["Kerala", "Ladakh", "Rajasthan", "Goa", "Bali", "Maldives"].map((name) => ({
  name, src: `/images/about/${name.toLowerCase()}.jpg`,
}));

const STEPS = [
  ["Dream", "Tell us how you want to feel: rested, challenged or inspired."],
  ["Design", "We shape an unhurried route around your pace and budget."],
  ["Depart", "Bookings and documents are sorted, so you only need to pack."],
  ["Return", "You come home with stories, and we listen to what to improve."],
];
const VALUES = [
  ["Unhurried", "Fewer stops and longer stays, so a place has time to sink in."],
  ["Personal", "Every itinerary starts with a conversation, not a fixed template."],
  ["Local", "We favour family-run stays, local guides and neighbourhood food."],
  ["Clear", "You see what is included, and what is not, before you pay."],
];
const PACES = [
  ["Restful", "One base, open mornings and a single planned experience every other day."],
  ["Balanced", "Two or three bases, with guided days and free days in turn."],
  ["Active", "Early starts, treks and road journeys, with rest built in."],
];
const FAQS = [
  ["Can I travel solo?", "Yes. You can join a group departure or have a private trip planned."],
  ["Can the itinerary be changed?", "Yes. We refine it with you until it feels right, before booking."],
  ["Do you help with visas?", "We guide you on documents and timelines. The final decision rests with the embassy."],
];

// MOCK company details: replace before publishing
const STATS = [
  { to: 2019, from: 2000, plain: true, label: "Founded" },
  { to: 1200, suffix: "+", label: "Travellers hosted" },
  { to: 40, suffix: "+", label: "Destinations" },
  { to: 12, label: "Team members" },
];
const STORY = [
  ["Our story", "Wonderfolks began in 2019 in a small Bandra studio, when a group of friends started planning slower trips for people they knew.", "story"],
  ["Our mission", "To make travel feel personal again, with fair partnerships, small groups and time to actually be somewhere.", "mission"],
  ["How we work", "One planner stays with you from the first call to your return, supported by local hosts at each stop.", "work"],
];
const TEAM = [["Adarsh", "Founder, journey design"], ["Prachi", "Operations and on-trip support"], ["Naina Kapoor", "Local partnerships"], ["Kabir Shah", "Group departures"]];
const MILESTONES = { 2019: "First private trip to Kerala.", 2021: "Began working with local hosts in Ladakh.", 2023: "Launched small group departures.", 2025: "Added journeys across Southeast Asia." };

const CSS = `
@property --ab-angle { syntax:"<angle>"; initial-value:0deg; inherits:false }

@keyframes ab-in { from { opacity:0; transform:translateY(32px) } to { opacity:1; transform:none } }
@keyframes ab-word { from { opacity:0; transform:translateY(70%) rotate(5deg); filter:blur(10px) } to { opacity:1; transform:none; filter:none } }
@keyframes ab-drift { 0%,100% { transform:translate3d(0,0,0) scale(1) } 50% { transform:translate3d(7vw,-5vh,0) scale(1.18) } }
@keyframes ab-spin { to { --ab-angle:360deg } }
@keyframes ab-marquee { to { transform:translateX(-50%) } }
@keyframes ab-reveal { from { clip-path:inset(0 100% 0 0 round 1rem) } to { clip-path:inset(0 0 0 0 round 1rem) } }
@keyframes ab-parallax { from { transform:translateY(-8%) scale(1.18) } to { transform:translateY(8%) scale(1.18) } }
@keyframes ab-progress { from { transform:scaleX(0) } to { transform:scaleX(1) } }
@keyframes ab-pulse { from { box-shadow:0 0 0 0 rgba(143,224,192,.75) } to { box-shadow:0 0 0 16px rgba(143,224,192,0) } }
@keyframes ab-wave { 0%,100% { transform:scaleY(1) } 50% { transform:scaleY(.8) } }
@keyframes ab-gradient { to { background-position:200% center } }
@keyframes ab-shine { from { background-position:150% 0 } to { background-position:-50% 0 } }
@keyframes ab-cue { 0% { transform:scaleY(0); transform-origin:top } 50% { transform:scaleY(1); transform-origin:top } 51% { transform-origin:bottom } 100% { transform:scaleY(0); transform-origin:bottom } }

.ab-in { animation:ab-in .7s both }
.ab-word { animation:ab-word .9s cubic-bezier(.2,.7,.2,1) both }
.ab-drift { animation:ab-drift 18s ease-in-out infinite }
.ab-marquee { animation:ab-marquee 30s linear infinite }
.ab-marquee:hover { animation-play-state:paused }
.ab-pulse { animation:ab-pulse 1.8s infinite }
.ab-wave { transform-origin:bottom; animation:ab-wave 2.6s ease-in-out infinite }
.ab-gradient { background-size:200% auto; animation:ab-gradient 6s linear infinite }
.ab-shimmer { background-image:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.4) 50%,transparent 70%); background-size:250% 100%; animation:ab-shine 3.2s ease-in-out infinite }
.ab-cue { animation:ab-cue 2.2s ease-in-out infinite }
.ab-progress { transform:scaleX(0) }

.ab-panel { position:relative }
.ab-panel::before {
  content:""; position:absolute; inset:0; border-radius:inherit; padding:1px; pointer-events:none;
  background:conic-gradient(from var(--ab-angle), transparent 0 62%, var(--accent) 82%, var(--secondary) 100%);
  -webkit-mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite:xor; mask-composite:exclude;
  opacity:0; transition:opacity .5s; animation:ab-spin 4s linear infinite;
}
.ab-panel::after {
  content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none;
  background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(143,224,192,.22), transparent 60%);
  opacity:0; transition:opacity .4s;
}
.ab-panel:hover::before, .ab-panel:hover::after { opacity:1 }

.ab-blob { border-radius:62% 38% 55% 45% / 45% 58% 42% 55%; transition:border-radius .6s, transform .4s }
.group:hover .ab-blob { border-radius:40% 60% 38% 62% / 60% 40% 60% 40%; transform:rotate(8deg) scale(1.08) }

@supports (animation-timeline: view()) {
  .ab-scroll { animation:ab-in linear both; animation-timeline:view(); animation-range:entry 0% entry 40% }
  .ab-img { animation:ab-reveal linear both; animation-timeline:view(); animation-range:entry 5% entry 60% }
  .ab-par { animation:ab-parallax linear both; animation-timeline:view(); animation-range:cover }
}
@supports (animation-timeline: scroll()) {
  .ab-progress { animation:ab-progress linear both; animation-timeline:scroll(root) }
}
@media (prefers-reduced-motion:reduce) {
  .ab-in, .ab-word, .ab-drift, .ab-marquee, .ab-pulse, .ab-wave, .ab-gradient, .ab-shimmer, .ab-cue,
  .ab-scroll, .ab-img, .ab-par, .ab-progress, .ab-panel::before { animation:none }
  .ab-blob, .ab-move { transition:none }
}
`;

const PANEL = "ab-panel ab-scroll rounded-[2rem_0.75rem_2rem_0.75rem] bg-background/90 p-5 shadow-xl shadow-black/15 backdrop-blur-md sm:p-7";
const H2 = "font-editorial text-2xl font-medium md:text-3xl";
const pill = (on) => `cursor-pointer rounded-full border px-5 py-2 text-sm transition duration-300 ${on ? "border-secondary bg-secondary text-background" : "border-border hover:-translate-y-0.5 hover:border-secondary"}`;

// Panel with a cursor-following spotlight and a rotating edge light on hover
function Panel({ as: Tag = "section", className = "", children }) {
  const move = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - b.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - b.top}px`);
  };
  return <Tag onPointerMove={move} className={`${PANEL} ${className}`}>{children}</Tag>;
}

export default function AboutPage() {
  const [step, setStep] = useState(0);
  const [place, setPlace] = useState(0);
  const [value, setValue] = useState(0);
  const [pace, setPace] = useState(1);
  const [faq, setFaq] = useState(0);
  const [year, setYear] = useState(2019);

  return (
    <main className="relative isolate px-4 pb-12 pt-24 [clip-path:inset(0)] sm:px-6">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Scroll progress */}
      <div aria-hidden="true" className="ab-progress fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-accent via-secondary to-primary" />

      {/* Background: photo + drifting aurora in mint and ocean blue */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-primary via-secondary to-accent">
        <Image src={BG_IMAGE} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep/55 via-primary/25 to-ocean-deep/60" />
        <div className="ab-drift absolute -left-[10vw] top-[8vh] size-[42vmax] rounded-full bg-accent/30 blur-3xl" />
        <div className="ab-drift absolute -right-[12vw] bottom-[-6vh] size-[48vmax] rounded-full bg-secondary/40 blur-3xl [animation-delay:-9s]" />
      </div>

      <div className="mx-auto max-w-5xl space-y-8">
        <header className="flex min-h-[38svh] flex-col justify-end text-white">
          <p className="ab-in text-[0.7rem] uppercase tracking-[0.4em] text-accent">Travel Collective · Since 2019</p>
          <h1 className="mt-3 max-w-4xl font-editorial text-5xl font-medium leading-[1.02] drop-shadow-lg md:text-7xl">
            {"Travel, considered.".split(" ").map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-1 align-bottom">
                <span className="ab-word inline-block" style={{ animationDelay: `${0.15 + i * 0.14}s` }}>{w}&nbsp;</span>
              </span>
            ))}
          </h1>
          <p className="ab-in mt-4 max-w-lg text-sm drop-shadow [animation-delay:.6s]">Wonderfolks is a travel collective crafting thoughtful, unhurried journeys.</p>
          <span aria-hidden="true" className="ab-cue mt-6 block h-10 w-px bg-accent" />
        </header>

        <Panel as="dl" className="grid grid-cols-2 gap-4 text-center md:grid-cols-4">
          {STATS.map(({ label, ...c }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-xs uppercase tracking-[0.15em] text-foreground/60">{label}</dt>
              <dd className="font-editorial text-4xl text-secondary"><CountUp {...c} /></dd>
            </div>
          ))}
        </Panel>

        {/* Destination ticker */}
        <div className="ab-scroll overflow-hidden rounded-full border border-white/30 bg-primary/50 py-3 text-white backdrop-blur-md [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" aria-hidden="true">
          <div className="ab-marquee flex w-max gap-10 pr-10">
            {[...PLACES, ...PLACES].map((p, i) => (
              <span key={i} className="flex items-center gap-10 text-xs uppercase tracking-[0.35em]">
                {p.name}<span className="size-1.5 rounded-full bg-accent" />
              </span>
            ))}
          </div>
        </div>

        {STORY.map(([title, text, img], i) => (
          <Panel key={title} className="grid items-center gap-6 md:grid-cols-2">
            <div className={`group ab-img h-52 overflow-hidden rounded-2xl bg-gradient-to-br from-accent to-secondary ${i % 2 ? "md:order-2" : ""}`}>
              <div className="ab-move size-full transition duration-700 group-hover:scale-110">
                <div className="ab-par size-full bg-cover bg-center" style={{ backgroundImage: `url(/images/about/${img}.jpg)` }} />
              </div>
            </div>
            <div>
              <p className="font-editorial text-sm text-secondary">0{i + 1}</p>
              <h2 className={H2}>{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/75">{text}</p>
            </div>
          </Panel>
        ))}

        <Panel>
          <h2 className={H2}>How a trip takes shape</h2>
          <div className="relative mt-6">
            <div className="absolute inset-x-[12.5%] top-5 h-px bg-border">
              <div className="ab-move h-full bg-gradient-to-r from-accent to-secondary transition-[width] duration-700" style={{ width: `${(step / 3) * 100}%` }} />
            </div>
            <ol className="relative grid grid-cols-4">
              {STEPS.map(([title], i) => (
                <li key={title} className="text-center">
                  <button type="button" onClick={() => setStep(i)} aria-pressed={i === step} className="group cursor-pointer text-sm">
                    <span className={`ab-blob mx-auto grid size-10 place-items-center font-editorial text-lg transition-colors duration-500 ${i <= step ? "bg-secondary text-background" : "bg-mint-tint"} ${i === step ? "ab-pulse" : ""}`}>{i + 1}</span>
                    <span className={`mt-3 block transition-colors ${i === step ? "font-semibold text-secondary" : ""}`}>{title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <p key={step} aria-live="polite" className="ab-in mx-auto mt-5 max-w-xl text-center text-sm">{STEPS[step][1]}</p>
        </Panel>

        <Panel>
          <h2 className={H2}>Places we return to</h2>
          <div className="mt-5 flex h-96 flex-col gap-2 md:h-72 md:flex-row">
            {PLACES.map((p, i) => (
              <button key={p.name} type="button" onClick={() => setPlace(i)} onMouseEnter={() => setPlace(i)} onFocus={() => setPlace(i)} aria-pressed={place === i}
                className={`ab-move relative min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-secondary transition-[flex-grow] duration-700 ${place === i ? "grow-[6]" : "grow"} basis-0`}>
                <span aria-hidden="true" className={`ab-move absolute inset-0 bg-cover bg-center transition duration-1000 ${place === i ? "scale-100" : "scale-125 grayscale"}`} style={{ backgroundImage: `url(${p.src})` }} />
                <span className="absolute inset-0 bg-gradient-to-t from-ocean-deep/80 via-transparent to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-2 text-left font-editorial text-lg text-white md:p-3">
                  <span className={place === i ? "" : "md:sr-only"}>{p.name}</span>
                </span>
              </button>
            ))}
          </div>
        </Panel>

        <Panel>
          <h2 className={H2}>What we stand for</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <ul>
              {VALUES.map(([title], i) => (
                <li key={title}>
                  <button type="button" onClick={() => setValue(i)} onMouseEnter={() => setValue(i)} aria-pressed={value === i}
                    className={`ab-move flex w-full cursor-pointer items-center border-b border-border py-2.5 text-left font-editorial text-xl transition-all duration-500 ${value === i ? "text-secondary" : "text-foreground/50"}`}>
                    <span aria-hidden="true" className={`inline-block overflow-hidden transition-all duration-500 ${value === i ? "mr-3 w-5 opacity-100" : "mr-0 w-0 opacity-0"}`}>→</span>
                    {title}
                  </button>
                </li>
              ))}
            </ul>
            <div key={value} aria-live="polite" className="ab-in grid min-h-40 place-items-center rounded-[40%_60%_55%_45%/55%_45%_55%_45%] bg-mint-tint p-8 text-center text-sm leading-relaxed">
              {VALUES[value][1]}
            </div>
          </div>
        </Panel>

        <Panel className="text-center">
          <h2 className={H2}>Choose your pace</h2>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {PACES.map(([name], i) => <button key={name} type="button" onClick={() => setPace(i)} aria-pressed={pace === i} className={pill(pace === i)}>{name}</button>)}
          </div>
          <div className="mx-auto mt-5 flex h-16 max-w-md items-end gap-2" aria-hidden="true">
            {[3, 5, 2, 6, 4, 7, 3].map((h, i) => (
              <span key={i} className="ab-move ab-wave flex-1 rounded-full bg-gradient-to-t from-secondary/70 to-accent transition-[height] duration-700"
                style={{ height: `${20 + h * (pace + 1) * 3.8}%`, animationDelay: `${i * 0.18}s` }} />
            ))}
          </div>
          <p key={pace} aria-live="polite" className="ab-in mx-auto mt-4 max-w-xl text-sm">{PACES[pace][1]}</p>
        </Panel>

        <div className="grid gap-8 md:grid-cols-2">
          <Panel>
            <h2 className={H2}>The people</h2>
            <ul className="mt-4 space-y-3">
              {TEAM.map(([name, role]) => (
                <li key={name} className="group flex items-center gap-3 transition duration-300 hover:translate-x-1.5">
                  <span className="ab-blob grid size-11 shrink-0 place-items-center bg-mint-tint font-editorial text-lg transition-colors group-hover:bg-accent">{name[0]}</span>
                  <span className="text-sm">{name}<span className="block text-xs text-foreground/60">{role}</span></span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel className="md:text-right">
            <h2 className={H2}>Milestones</h2>
            <div className="mt-4 flex flex-wrap gap-2 md:justify-end">
              {Object.keys(MILESTONES).map((y) => <button key={y} type="button" onClick={() => setYear(Number(y))} aria-pressed={year === Number(y)} className={pill(year === Number(y))}>{y}</button>)}
            </div>
            <div key={year} aria-live="polite" className="ab-in relative mt-6">
              <span aria-hidden="true" className="absolute -top-6 right-0 font-editorial text-7xl font-semibold text-secondary/10 md:text-8xl">{year}</span>
              <p className="relative font-editorial text-2xl">{MILESTONES[year]}</p>
            </div>
          </Panel>
        </div>

        <Panel>
          <h2 className={H2}>Good to know</h2>
          <div className="mt-3">
            {FAQS.map(([q, a], i) => (
              <div key={q} className="border-b border-border">
                <button type="button" onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i} className="flex w-full cursor-pointer justify-between gap-4 py-3 text-left text-sm transition-colors hover:text-secondary">
                  {q}<span className={`ab-move text-secondary transition-transform duration-300 ${faq === i ? "rotate-45" : ""}`}>+</span>
                </button>
                <div inert={faq !== i} className={`ab-move grid transition-[grid-template-rows] duration-500 ${faq === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden"><p className="pb-3 text-sm text-foreground/70">{a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="text-center">
          <h2 className={`${H2} ab-gradient bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent`}>Start with a conversation</h2>
          <Link href="/enquire" className="relative mt-4 inline-block overflow-hidden rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-background transition duration-300 hover:-translate-y-0.5 hover:bg-secondary hover:shadow-xl">
            <span aria-hidden="true" className="ab-shimmer pointer-events-none absolute inset-0" />
            <span className="relative">Plan your journey</span>
          </Link>
        </Panel>
      </div>
    </main>
  );
}