"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";


/* EDIT YOUR LINKS + DETAILS HERE */
const COMPANY = {
  address: "Bandra West, Mumbai, Maharashtra 400050, India",
  phone: "+91 98765 43210",
  email: "hello@wonderfolks.travel",
  hours: "Mon – Sat · 10:00 – 19:00",
};
const NEWSLETTER_ENDPOINT = null; // e.g. "/api/newsletter". null = demo mode

const toLinks = (rows) => rows.map(([label, href]) => ({ label, href }));
const EXPLORE = toLinks([["Home", "/"], ["About us", "/about"], ["Destinations", "/destinations"], ["Packages", "/packages"], ["Contact", "/contact"], ["Enquire now", "/enquire"]]);
const DESTINATIONS = ["Kerala", "Goa", "Ladakh", "Rajasthan", "Bali", "Maldives", "Thailand"].map((d) => ({ label: d, href: `/destinations/${d.toLowerCase()}` }));
const PACKAGES = toLinks([["Honeymoon trips", "/packages?type=honeymoon"], ["Family holidays", "/packages?type=family"], ["Adventure & treks", "/packages?type=adventure"], ["Group departures", "/packages?type=group"], ["Luxury escapes", "/packages?type=luxury"], ["Custom itineraries", "/enquire"]]);
const HELP = toLinks([["FAQs", "/faq"], ["Visa assistance", "/visa"], ["Travel insurance", "/insurance"], ["Cancellation policy", "/cancellation-policy"]]);
const LEGAL = toLinks([["Privacy", "/privacy"], ["Terms", "/terms"], ["Cookies", "/cookies"]]);
const CITIES = [["Mumbai", "Asia/Kolkata"], ["Bali", "Asia/Makassar"], ["Paris", "Europe/Paris"], ["Tokyo", "Asia/Tokyo"]];

const Ico = ({ children, size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

const SOCIALS = [
  ["Instagram", "https://instagram.com/", <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" /></>],
  ["Facebook", "https://facebook.com/", <path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z" />],
  ["YouTube", "https://youtube.com/", <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9.5v5l4.5-2.5z" /></>],
  ["WhatsApp", "https://wa.me/919876543210", <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.2-5.4A8.4 8.4 0 1 1 21 11.5z" />],
  ["X", "https://x.com/", <path d="M4 4l16 16M20 4 4 20" />],
];



const CSS = `
@keyframes ft-up { from { opacity:0; transform:translateY(24px) } to { opacity:1; transform:none } }
@keyframes ft-fly {
  0% { left:0%; top:50px; transform:translate(-50%,-50%) rotate(-12deg); opacity:0 }
  8% { opacity:1 }
  12.5% { left:12.5%; top:37px }
  25% { left:25%; top:28px; transform:translate(-50%,-50%) rotate(-6deg) }
  37.5% { left:37.5%; top:22px }
  50% { left:50%; top:20px; transform:translate(-50%,-50%) rotate(0) }
  62.5% { left:62.5%; top:22px }
  75% { left:75%; top:28px; transform:translate(-50%,-50%) rotate(6deg) }
  87.5% { left:87.5%; top:37px }
  92% { opacity:1 }
  100% { left:100%; top:50px; transform:translate(-50%,-50%) rotate(12deg); opacity:0 }
}
@keyframes ft-float { 0%,100% { transform:translateY(0) rotate(-3deg) } 50% { transform:translateY(-12px) rotate(3deg) } }
@keyframes ft-drive { from { left:-60px } to { left:100% } }
@keyframes ft-bump { 50% { transform:translateY(-2px) } }
@keyframes ft-wheel { to { transform:rotate(360deg) } }
@keyframes ft-ping { from { box-shadow:0 0 0 0 rgba(38,121,94,.5) } to { box-shadow:0 0 0 10px rgba(38,121,94,0) } }
@keyframes ft-wobble { 0%,100% { transform:rotate(-12deg) } 50% { transform:rotate(12deg) } }

.ft { max-width:80rem; margin:3rem auto 0; padding:0 1.25rem 1.5rem; background:transparent; color:var(--foreground); font-family:var(--font-body),sans-serif }
.ft-rev { opacity:0 }
.ft--in .ft-rev { animation:ft-up .8s cubic-bezier(.2,.7,.2,1) both; animation-delay:calc(var(--i,0) * .08s) }

.ft-sky { position:relative; height:64px; color:var(--secondary) }
.ft-sky > svg { position:absolute; top:0; left:0; width:100%; height:60px }
.ft-plane { position:absolute; left:50%; top:20px; line-height:0; transform:translate(-50%,-50%); animation:ft-fly 9s linear infinite }
.ft-pin { position:absolute; top:45px; width:10px; height:10px; border-radius:50%; background:var(--secondary); animation:ft-ping 1.8s infinite }

.ft-cta { display:grid; gap:1.5rem; align-items:center; padding:1rem 0 1.75rem; border-bottom:1px solid var(--border) }
.ft-title { display:flex; align-items:center; gap:1.25rem }
.ft-balloon { flex:none; line-height:0; animation:ft-float 5s ease-in-out infinite }
.ft h2 { margin:0; font-family:var(--font-editorial),serif; font-weight:500; line-height:1.15; font-size:clamp(1.7rem,3.6vw,2.6rem) }
.ft-news label { display:block; margin-bottom:.5rem; font-size:.85rem }
.ft-row { display:flex; gap:.5rem; padding:.35rem; border:1.5px solid var(--border); border-radius:999px }
.ft-row:focus-within { border-color:var(--secondary) }
.ft-row input { flex:1; min-width:0; padding:.5rem 1rem; border:0; outline:0; background:transparent; color:inherit; font:inherit }
.ft-row button, .ft-top { padding:.65rem 1.2rem; border:0; border-radius:999px; background:var(--secondary); color:var(--background); font:inherit; font-size:.85rem; font-weight:600; cursor:pointer }
.ft-msg { display:block; margin:.5rem 1rem 0; font-size:.85rem }

.ft-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:1.75rem 1.25rem; padding:1.75rem 0 }
.ft-wide { grid-column:1 / -1 }
.ft h3 { margin:0 0 .8rem; font-family:var(--font-editorial),serif; font-size:1.1rem; font-weight:600 }
.ft ul { margin:0; padding:0; list-style:none }
.ft a { color:inherit; text-decoration:none; transition:color .25s }
.ft a:hover { color:var(--secondary) }
.ft a:focus-visible, .ft button:focus-visible { outline:2px solid var(--secondary); outline-offset:3px }
.ft-list a { display:inline-block; padding:.25rem 0; font-size:.9rem; transition:transform .3s,color .3s }
.ft-list a:hover { transform:translateX(5px) }
.ft-about { max-width:22rem; font-size:.9rem; line-height:1.7 }
.ft-socials { display:flex; flex-wrap:wrap; gap:.55rem }
.ft-socials a { display:grid; place-items:center; width:2.5rem; height:2.5rem; border-radius:50%; border:1px solid var(--border); transition:transform .3s,color .3s }
.ft-socials a:hover { transform:translateY(-5px) rotate(-8deg) }
.ft-info li { margin-bottom:.55rem; font-size:.88rem; line-height:1.5; overflow-wrap:anywhere }
.ft-logo { display:inline-block; line-height:0; border-radius:50% }
.ft-logo img { width:5.25rem; height:5.25rem; border-radius:50% }

.ft-clocks { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:1rem 2rem; padding:1.1rem 0; border-top:1px solid var(--border) }
.ft-compass { line-height:0; animation:ft-wobble 5s ease-in-out infinite }
.ft-clocks li { font-size:.8rem }
.ft-clocks b { display:block; font-family:var(--font-editorial),serif; font-size:1.4rem; font-weight:500; font-variant-numeric:tabular-nums }

.ft-road { position:relative; height:44px; overflow:hidden; border-bottom:2px dashed var(--border) }
.ft-van { position:absolute; bottom:0; left:40%; line-height:0; color:var(--secondary); animation:ft-drive 12s linear infinite }
.ft-van svg { animation:ft-bump .45s ease-in-out infinite }
.ft-wheel { transform-box:fill-box; transform-origin:center; animation:ft-wheel .7s linear infinite }

.ft-bottom { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:1rem; padding-top:1.1rem; font-size:.8rem }
.ft-bottom p { margin:0 }
.ft-legal { display:flex; gap:1.1rem }

@media (min-width:720px) { .ft-grid { grid-template-columns:repeat(4,1fr) } }
@media (min-width:900px) { .ft-cta { grid-template-columns:1.15fr 1fr } }
@media (min-width:1024px) { .ft-grid { grid-template-columns:1.5fr 1fr 1fr 1fr 1.35fr } .ft-wide { grid-column:auto } }
@media (prefers-reduced-motion:reduce) { .ft * { animation:none !important; transition:none !important } .ft-rev { opacity:1 } }
`;

function Column({ title, links, i }) {
  return (
    <nav className="ft-list ft-rev" style={{ "--i": i }} aria-label={title}>
      <h3>{title}</h3>
      <ul>{links.map((l) => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}</ul>
    </nav>
  );
}

export default function Footer() {
  const footerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [times, setTimes] = useState([]);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [error, setError] = useState("");


  const [currentYear,setCurrentYear] = useState(null);

  useEffect(() => {
  setCurrentYear(new Date().getFullYear());
}, []);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold: 0.05 });
    if (footerRef.current) io.observe(footerRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const tick = () => setTimes(CITIES.map(([, tz]) => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz })));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const subscribe = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    setError("");
    setStatus("sending");
    try {
      if (NEWSLETTER_ENDPOINT) {
        const res = await fetch(NEWSLETTER_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
        if (!res.ok) throw new Error("failed");
      } else {
        await new Promise((r) => setTimeout(r, 1000));
      }
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <footer ref={footerRef} className={`ft ${inView ? "ft--in" : ""}`}>
      {/* injected as raw CSS so server and client render it identically */}
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* plane on a flight path */}
      <div className="ft-sky" aria-hidden="true">
        <svg viewBox="0 0 1000 60" preserveAspectRatio="none">
          <path d="M0 50 Q500 -10 1000 50" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 7" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="ft-pin" style={{ left: 0 }} />
        <span className="ft-pin" style={{ right: 0 }} />
        <span className="ft-plane">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
            <path transform="rotate(90 12 12)" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
          </svg>
        </span>
      </div>

      <div className="ft-cta">
        <div className="ft-title ft-rev" style={{ "--i": 0 }}>
          <span className="ft-balloon" aria-hidden="true">
            <svg viewBox="0 0 48 64" width="48" height="64">
              <path d="M24 2C11 2 4 11 4 21c0 11 11 19 16 26h8c5-7 16-15 16-26C44 11 37 2 24 2z" fill="var(--secondary)" />
              <path d="M24 2c-7 5-9 12-9 19 0 9 3 18 7 26h4c4-8 7-17 7-26 0-7-2-14-9-19z" fill="var(--accent)" />
              <path d="M20 47l2 8M28 47l-2 8" stroke="currentColor" />
              <rect x="19" y="55" width="10" height="8" rx="2" fill="currentColor" />
            </svg>
          </span>
          <h2>Where will your next story begin?</h2>
        </div>

        <div className="ft-news ft-rev" style={{ "--i": 1 }}>
          {status === "sent" ? (
            <p role="status">✓ You&rsquo;re on the list. Pack light, dream big.</p>
          ) : (
            <form onSubmit={subscribe} noValidate>
              <label htmlFor="ft-email">Travel inspiration, once a month</label>
              <div className="ft-row">
                <input id="ft-email" type="email" placeholder="your@email.com" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!error} />
                <button type="submit" disabled={status === "sending"}>{status === "sending" ? "Subscribing…" : "Subscribe"}</button>
              </div>
              {error && <span className="ft-msg" role="alert">{error}</span>}
            </form>
          )}
        </div>
      </div>

      <div className="ft-grid">
        <div className="ft-wide ft-rev" style={{ "--i": 2 }}>
          <Link href="/" className="ft-logo" aria-label="WonderFolks Travel Collective, home">
            <Image src="/images/wonderfolks-logo.png" alt="WonderFolks Travel Collective" width={176} height={176} />
          </Link>
          <p className="ft-about">A collective of curious travellers crafting thoughtful, unhurried journeys, from quiet beaches to ancient streets.</p>
          <ul className="ft-socials">
            {SOCIALS.map(([label, href, icon]) => (
              <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Ico>{icon}</Ico></a></li>
            ))}
          </ul>
        </div>

        <Column title="Explore" links={EXPLORE} i={3} />
        <Column title="Destinations" links={DESTINATIONS} i={4} />
        <Column title="Packages" links={PACKAGES} i={5} />

        <div className="ft-wide ft-rev" style={{ "--i": 6 }}>
          <h3>Reach us</h3>
          <ul className="ft-info">
            <li><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.address)}`} target="_blank" rel="noopener noreferrer">📍 {COMPANY.address}</a></li>
            <li><a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}>📞 {COMPANY.phone}</a></li>
            <li><a href={`mailto:${COMPANY.email}`}>✉️ {COMPANY.email}</a></li>
            <li>🕙 {COMPANY.hours}</li>
          </ul>
          <ul className="ft-list">{HELP.map((l) => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        </div>
      </div>

      <div className="ft-clocks">
        <span className="ft-compass" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="60" height="60">
            <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeOpacity=".4" />
            <path d="M32 10l6 22H26z" fill="var(--secondary)" />
            <path d="M32 54l-6-22h12z" fill="currentColor" fillOpacity=".3" />
          </svg>
        </span>
        {CITIES.map(([name], i) => (
          <ul key={name}><li>{name}<b>{times[i] || "--:--"}</b></li></ul>
        ))}
      </div>

      {/* camper van on the road */}
      <div className="ft-road" aria-hidden="true">
        <span className="ft-van">
          <svg viewBox="0 0 56 34" width="56" height="34">
            <path d="M3 27V9a5 5 0 0 1 5-5h32l13 13v10z" fill="currentColor" />
            <path d="M9 9h10v8H9zM23 9h10v8H23zM37 9h3l8 8H37z" fill="var(--background)" />
            {[15, 42].map((x) => (
              <g key={x} className="ft-wheel">
                <circle cx={x} cy="27" r="6" fill="var(--foreground)" />
                <path d={`M${x - 4} 27h8M${x} 23v8`} stroke="var(--background)" />
              </g>
            ))}
          </svg>
        </span>
      </div>

      <div className="ft-bottom">
        <p>&copy; {currentYear ?? "2026"} Wonderfolks Travel Collective. Made for wanderers.</p>
        <ul className="ft-legal">{LEGAL.map((l) => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        <button type="button" className="ft-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button>
      </div>
    </footer>
  );
}