"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SakuraRain } from "sakura-rain/react";

/* ==========================================================
   EDIT YOUR DETAILS HERE
========================================================== */
const COMPANY = {
  address: "Bandra West, Mumbai, Maharashtra 400050, India", // also drives the map
  phone: "+91 98765 43210",
  email: "hello@wonderfolks.travel",
  // Office hours in India time. days: 0 = Sunday ... 6 = Saturday
  hours: { days: [1, 2, 3, 4, 5, 6], open: 10, close: 19, label: "Mon – Sat · 10:00 – 19:00" },
};

const BACKGROUND_IMAGE = "/images/sakura.jpg"; // put your photo in /public/images/
const SEND_ENDPOINT = null; // e.g. "/api/contact". null = demo mode (fake success)

const TOPICS = ["Beach escape", "Adventure", "Culture & heritage", "Honeymoon", "Group trip", "Something else"];
const EMPTY = { name: "", email: "", phone: "", message: "" };
const HEADING = "Contact";

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please tell us your name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (v.phone && !/^[+\d][\d\s-]{6,}$/.test(v.phone)) e.phone = "Enter a valid phone number.";
  if (v.message.trim().length < 10) e.message = "A few more words, please (10+ characters).";
  return e;
}

/* ---------- icons ---------- */
const Ico = ({ children, size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const PinIcon = () => (<Ico><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></Ico>);
const PhoneIcon = () => (<Ico><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></Ico>);
const MailIcon = () => (<Ico><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Ico>);
const ClockIcon = () => (<Ico><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Ico>);
const PlaneIcon = () => (<Ico size={18}><path d="M21 3 3 10.5l7 2.5 2.5 7L21 3z" /><path d="M10 13 21 3" /></Ico>);

const CSS = `
/* ---------------- keyframes ---------------- */
@keyframes ct-panel-in { from { opacity: 0; transform: translateY(46px) scale(.97); } to { opacity: 0.95; transform: none; } }
@keyframes ct-kenburns { from { transform: scale(1); } to { transform: scale(1.09); } }
@keyframes ct-letter { from { opacity: 0; transform: translateY(55%) rotate(5deg); filter: blur(8px); } to { opacity: 1; transform: none; filter: blur(0); } }
@keyframes ct-up { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
@keyframes ct-left { from { opacity: 0; transform: translateX(-26px); } to { opacity: 1; transform: none; } }
@keyframes ct-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes ct-fly {
  0% { left: 0; opacity: 0; transform: translateY(2px) rotate(-8deg); }
  12% { opacity: 1; }
  50% { transform: translateY(-5px) rotate(0deg); }
  88% { opacity: 1; }
  100% { left: calc(100% - 18px); opacity: 0; transform: translateY(2px) rotate(-8deg); }
}
@keyframes ct-pulse { 0% { box-shadow: 0 0 0 0 rgba(38,121,94,.5); } 100% { box-shadow: 0 0 0 9px rgba(38,121,94,0); } }
@keyframes ct-shine { 0%, 55% { transform: translateX(-130%) skewX(-18deg); } 100% { transform: translateX(330%) skewX(-18deg); } }
@keyframes ct-shake { 0%,100% { transform: translateX(0); } 20% { transform: translateX(-6px); } 40% { transform: translateX(5px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(2px); } }
@keyframes ct-nudge { 0%,100% { transform: translateX(0); } 50% { transform: translateX(4px); } }
@keyframes ct-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
@keyframes ct-rot { to { transform: rotate(360deg); } }
@keyframes ct-pop { from { transform: scale(.3); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes ct-draw { to { stroke-dashoffset: 0; } }

/* ---------------- page (same recipe as the Hero) ---------------- */
.ct-page {
  position: relative; isolation: isolate; overflow: hidden;
  display: flex; justify-content: center; align-items: flex-start;
  min-height: 100svh; padding: 7.25rem 1rem 1.25rem;
  font-family: var(--font-body), sans-serif; color: var(--foreground);
  background: linear-gradient(180deg, var(--mint-tint), var(--surface), color-mix(in srgb, var(--accent) 50%, transparent));
}
@media (min-width: 640px) { .ct-page { padding-left: 1.5rem; padding-right: 1.5rem; } }
@media (min-width: 768px) { .ct-page { padding-top: 8.6rem; padding-bottom: 1.25rem; } }

.ct-bg-wrap { position: absolute; inset: 0; z-index: -2; overflow: hidden; }
.ct-bg-wrap img { object-fit: cover; animation: ct-kenburns 22s ease-in-out infinite alternate; }
.ct-shade { position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, rgba(0,0,0,.25), transparent, rgba(0,0,0,.2)); }

/* frosted off-white panel */
.ct-panel {
  position: relative; width: 100%; max-width: 80rem; border-radius: 1.75rem;
  border: 1px solid rgba(255,255,255,.6);
  background: color-mix(in srgb, var(--background) 90%, transparent);
  box-shadow: 0 25px 50px -12px rgba(0,0,0,.25);
  -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
  padding: 1.25rem 1.25rem; animation: ct-panel-in .9s cubic-bezier(.2,.7,.2,1) both;
}
@media (min-width: 640px) { .ct-panel { padding: 1.5rem 2rem; } }
@media (min-width: 1024px) { .ct-panel { padding: 1.5rem 2.5rem 1.75rem; } }

/* ---------------- heading ---------------- */
.ct-head { text-align: center; margin-bottom: 1.1rem; }
.ct-cap { margin: 0; font-size: .62rem; text-transform: uppercase; letter-spacing: .3em; color: color-mix(in srgb, var(--foreground) 70%, transparent); animation: ct-up .8s .25s both; }
.ct-title { margin: .35rem 0 0; font-family: var(--font-logo), serif; font-weight: 700; line-height: 1; letter-spacing: -.01em; font-size: clamp(2.1rem, 6vw, 3.1rem); }
.ct-title .ch { display: inline-block; animation: ct-letter .8s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(.35s + var(--i) * .07s); }
.ct-tag { margin: .4rem 0 0; font-family: var(--font-editorial), serif; font-weight: 500; line-height: 1.15; font-size: clamp(1.15rem, 2.6vw, 1.45rem); animation: ct-up .8s .95s both; }
.ct-tag em { color: var(--secondary); }
.ct-trail { position: relative; width: 9rem; height: 18px; margin: .4rem auto 0; animation: ct-up .6s 1.1s both; }
.ct-trail::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; border-top: 1.5px dashed var(--accent); transform-origin: left; animation: ct-grow 1.1s 1.1s cubic-bezier(.2,.7,.2,1) both; }
.ct-trail svg { position: absolute; top: 2px; color: var(--secondary); animation: ct-fly 4.6s 1.6s ease-in-out infinite; }

/* ---------------- layout ---------------- */
.ct-grid { display: grid; gap: 1.5rem; }
@media (min-width: 1024px) { .ct-grid { grid-template-columns: 1fr 1.05fr; gap: 2.25rem; align-items: start; } .ct-right { border-left: 1px solid var(--border); padding-left: 2.25rem; } }
.ct-left { display: flex; flex-direction: column; gap: .9rem; min-width: 0; }
.ct-sub { margin: 0 0 .6rem; font-size: .66rem; font-weight: 400; text-transform: uppercase; letter-spacing: .3em; color: color-mix(in srgb, var(--foreground) 70%, transparent); }
.ct-sub::after { content: ""; display: block; width: 2.5rem; height: 1px; margin-top: .5rem; background: var(--accent); transform-origin: left; animation: ct-grow .9s 1.2s both; }

/* ---------------- info rows ---------------- */
.ct-info { list-style: none; margin: 0; padding: 0; display: grid; gap: .1rem; }
.ct-info li { animation: ct-left .7s cubic-bezier(.2,.7,.2,1) both; animation-delay: calc(1.1s + var(--i) * .12s); }
.ct-row {
  display: flex; align-items: center; gap: .85rem; width: 100%; padding: .35rem .6rem; text-align: left;
  border: 1px solid transparent; border-radius: 1.1rem; background: transparent; color: inherit; font: inherit; cursor: pointer;
  transition: transform .3s ease, background .3s ease, border-color .3s ease;
}
button.ct-row:hover { transform: translateX(6px); background: var(--surface); border-color: var(--border); }
button.ct-row:active { transform: translateX(6px) scale(.98); }
button.ct-row:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
div.ct-row { cursor: default; }
.ct-ico {
  flex: none; display: grid; place-items: center; width: 2.3rem; height: 2.3rem; border-radius: 50%;
  background: var(--mint-tint); color: var(--foreground); transition: background .3s, color .3s, transform .4s cubic-bezier(.3,1.6,.5,1);
}
.ct-info li:nth-child(odd) .ct-ico svg { animation: ct-bob 3.4s ease-in-out infinite; }
.ct-info li:nth-child(even) .ct-ico svg { animation: ct-bob 3.4s -1.7s ease-in-out infinite; }
button.ct-row:hover .ct-ico { background: var(--secondary); color: var(--background); transform: rotate(-10deg) scale(1.1); }
.ct-body { flex: 1; min-width: 0; }
.ct-label { display: block; font-size: .6rem; text-transform: uppercase; letter-spacing: .22em; line-height: 1.6; color: color-mix(in srgb, var(--foreground) 70%, transparent); }
.ct-value { display: block; font-size: .86rem; font-weight: 500; overflow-wrap: anywhere; }
.ct-copy { flex: none; font-size: .68rem; text-transform: uppercase; letter-spacing: .18em; font-weight: 600; color: var(--secondary); opacity: 0; transform: translateX(8px); transition: opacity .25s, transform .25s; }
button.ct-row:hover .ct-copy, button.ct-row:focus-visible .ct-copy { opacity: 1; transform: none; }
@media (hover: none) { .ct-copy { opacity: 1; transform: none; } }

.ct-badge { display: inline-flex; align-items: center; gap: .4rem; margin-left: .6rem; padding: .12rem .6rem; border-radius: 999px; font-size: .66rem; font-weight: 600; letter-spacing: .04em; background: var(--surface); color: #6b665a; border: 1px solid var(--border); vertical-align: middle; }
.ct-badge i { width: 7px; height: 7px; border-radius: 50%; background: #a39d8e; }
.ct-badge--open { background: var(--mint-tint); color: var(--secondary); border-color: var(--accent); }
.ct-badge--open i { background: var(--secondary); animation: ct-pulse 1.8s infinite; }

/* ---------------- map ---------------- */
.ct-map { position: relative; overflow: hidden; height: 150px; border-radius: 1.25rem; border: 1px solid var(--border); background: var(--surface); box-shadow: 0 12px 28px rgba(23,23,23,.08); animation: ct-up .8s 1.6s both; transition: box-shadow .4s, transform .4s; }
.ct-map:hover { transform: translateY(-3px); box-shadow: 0 18px 36px rgba(23,23,23,.14); }
.ct-map iframe { width: 100%; height: 100%; border: 0; display: block; filter: saturate(.85); transition: filter .4s; }
.ct-map:hover iframe { filter: saturate(1.1); }
.ct-map-cta { position: absolute; left: .9rem; bottom: .9rem; display: inline-flex; align-items: center; gap: .5rem; padding: .6rem 1.1rem; border-radius: 999px; background: var(--primary); color: var(--background); font-size: .7rem; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; text-decoration: none; box-shadow: 0 8px 20px rgba(0,0,0,.25); transition: transform .3s, background .3s; }
.ct-map-cta:hover { background: var(--secondary); transform: translateY(-2px); }
.ct-map-cta svg { transition: transform .3s; }
.ct-map-cta:hover svg { transform: translateX(4px); }

/* ---------------- form ---------------- */
.ct-form { display: grid; gap: .7rem; }
.ct-form > * { animation: ct-up .7s cubic-bezier(.2,.7,.2,1) both; animation-delay: calc(1.2s + var(--i) * .1s); }
.ct-two { display: grid; gap: .7rem; }
@media (min-width: 560px) { .ct-two { grid-template-columns: 1fr 1fr; } }

.ct-field { position: relative; }
.ct-input {
  width: 100%; padding: 1.3rem .9rem .4rem; font: inherit; font-size: .9rem; color: var(--foreground);
  background: var(--surface); border: 1.5px solid var(--border); border-radius: .9rem; outline: none;
  transition: border-color .25s, box-shadow .25s, background .25s, transform .25s;
}
textarea.ct-input { resize: vertical; min-height: 70px; display: block; }
.ct-input:hover { border-color: var(--accent); }
.ct-input:focus { border-color: var(--secondary); background: var(--background); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 45%, transparent); transform: translateY(-1px); }
.ct-flabel { position: absolute; left: .9rem; top: .85rem; font-size: .88rem; pointer-events: none; transform-origin: left top; color: color-mix(in srgb, var(--foreground) 55%, transparent); transition: transform .22s ease, color .22s ease; }
.ct-input:focus + .ct-flabel, .ct-input:not(:placeholder-shown) + .ct-flabel { transform: translateY(-.5rem) scale(.76); color: var(--secondary); font-weight: 600; }
.ct-field--err .ct-input { border-color: #c4493d; animation: ct-shake .4s; }
.ct-field--err .ct-input:focus { box-shadow: 0 0 0 4px rgba(196,73,61,.18); }
.ct-err { display: block; margin: .35rem .3rem 0; font-size: .75rem; color: #c4493d; animation: ct-up .3s both; }
.ct-count { position: absolute; right: .8rem; bottom: .45rem; font-size: .7rem; color: color-mix(in srgb, var(--foreground) 45%, transparent); pointer-events: none; }

.ct-chips-label { display: block; margin-bottom: .45rem; font-size: .6rem; text-transform: uppercase; letter-spacing: .22em; color: color-mix(in srgb, var(--foreground) 70%, transparent); }
.ct-chips { display: flex; flex-wrap: wrap; gap: .4rem; }
.ct-chip { padding: .32rem .8rem; border-radius: 999px; font: inherit; font-size: .72rem; cursor: pointer; border: 1.5px solid var(--border); background: var(--surface); color: var(--foreground); transition: transform .25s cubic-bezier(.3,1.6,.5,1), background .25s, border-color .25s, color .25s; }
.ct-chip:hover { transform: translateY(-3px); border-color: var(--accent); background: var(--mint-tint); }
.ct-chip:active { transform: scale(.94); }
.ct-chip[aria-pressed="true"] { background: var(--secondary); border-color: var(--secondary); color: var(--background); transform: translateY(-1px); }
.ct-chip:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }

.ct-submit { position: relative; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; gap: .7rem; width: 100%; padding: .8rem 1.5rem; border: 0; border-radius: 999px; cursor: pointer; font: inherit; font-size: .72rem; font-weight: 600; text-transform: uppercase; letter-spacing: .22em; color: var(--background); background: var(--primary); transition: transform .3s, box-shadow .3s, background .3s; }
.ct-submit::after { content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 28%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.28), transparent); animation: ct-shine 3.6s ease-in-out infinite; pointer-events: none; }
.ct-submit svg { animation: ct-nudge 1.6s ease-in-out infinite; }
.ct-submit:hover:not(:disabled) { background: var(--secondary); transform: translateY(-2px); box-shadow: 0 14px 30px rgba(38,121,94,.3); }
.ct-submit:active:not(:disabled) { transform: scale(.98); }
.ct-submit:disabled { cursor: progress; opacity: .85; }
.ct-spin { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(250,246,239,.35); border-top-color: var(--background); animation: ct-rot .7s linear infinite; }
.ct-note { margin: 0; text-align: center; font-size: .6rem; text-transform: uppercase; letter-spacing: .22em; color: color-mix(in srgb, var(--foreground) 55%, transparent); }
.ct-fail { margin: 0; padding: .8rem 1rem; border-radius: 1rem; background: #fbe9e6; color: #a63a2f; font-size: .85rem; }

/* ---------------- success ---------------- */
.ct-done { display: grid; place-items: center; gap: .8rem; padding: 1.5rem 1rem; text-align: center; animation: ct-up .6s both; }
.ct-done h2 { margin: 0; font-family: var(--font-editorial), serif; font-size: 2.2rem; font-weight: 500; }
.ct-done p { margin: 0; max-width: 340px; line-height: 1.7; color: color-mix(in srgb, var(--foreground) 72%, transparent); }
.ct-check { width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center; background: var(--mint-tint); color: var(--secondary); animation: ct-pop .6s cubic-bezier(.3,1.6,.5,1); }
.ct-check path { stroke-dasharray: 30; stroke-dashoffset: 30; animation: ct-draw .6s .3s forwards; }
.ct-again { padding: .7rem 1.5rem; border-radius: 999px; border: 1.5px solid var(--secondary); background: transparent; color: var(--secondary); font: inherit; font-size: .72rem; font-weight: 600; text-transform: uppercase; letter-spacing: .2em; cursor: pointer; transition: background .3s, color .3s; }
.ct-again:hover { background: var(--secondary); color: var(--background); }

/* ---------------- toast ---------------- */
.ct-toast { position: fixed; left: 50%; bottom: 1.5rem; z-index: 60; padding: .7rem 1.3rem; border-radius: 999px; background: var(--primary); color: var(--background); font-size: .8rem; letter-spacing: .06em; transform: translate(-50%, 160%); transition: transform .4s cubic-bezier(.2,.9,.3,1.2); pointer-events: none; }
.ct-toast--show { transform: translate(-50%, 0); }

@media (prefers-reduced-motion: reduce) {
  .ct-panel, .ct-bg-wrap img, .ct-title .ch, .ct-cap, .ct-tag, .ct-trail, .ct-trail::before, .ct-trail svg, .ct-sub::after,
  .ct-info li, .ct-info li .ct-ico svg, .ct-map, .ct-form > *, .ct-submit::after, .ct-submit svg, .ct-badge--open i, .ct-done, .ct-check, .ct-check path { animation: none !important; opacity: 1; transform: none; stroke-dashoffset: 0; }
  .ct-row, .ct-chip, .ct-submit, .ct-input, .ct-flabel, .ct-map { transition: none; }
}
`;

export default function ContactPage() {
  const [values, setValues] = useState(EMPTY);
  const [topics, setTopics] = useState([]);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [toast, setToast] = useState("");
  const [isOpen, setIsOpen] = useState(null);

  // "Open now" badge, calculated in India time
  useEffect(() => {
    const check = () => {
      const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
      const { days, open, close } = COMPANY.hours;
      const h = now.getHours() + now.getMinutes() / 60;
      setIsOpen(days.includes(now.getDay()) && h >= open && h < close);
    };
    check();
    const id = setInterval(check, 60000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 1800);
    return () => clearTimeout(id);
  }, [toast]);

  const copy = async (text, what) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(`${what} copied`);
    } catch {
      setToast("Couldn't copy");
    }
  };

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (touched[e.target.name]) setErrors(validate(next));
  };

  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const toggleTopic = (t) =>
    setTopics((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, message: true });
    if (Object.keys(found).length) return;

    setStatus("sending");
    try {
      if (SEND_ENDPOINT) {
        const res = await fetch(SEND_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, topics }),
        });
        if (!res.ok) throw new Error("Request failed");
      } else {
        await new Promise((r) => setTimeout(r, 1200)); // demo mode
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setTopics([]);
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  const show = (k) => touched[k] && errors[k];
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(COMPANY.address)}&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.address)}`;

  const rows = [
    { icon: <PinIcon />, label: "Visit us", value: COMPANY.address, what: "Address" },
    { icon: <PhoneIcon />, label: "Call us", value: COMPANY.phone, what: "Phone number" },
    { icon: <MailIcon />, label: "Email us", value: COMPANY.email, what: "Email" },
  ];

  return (
    <main className="ct-page">
      <style>{CSS}</style>
      <SakuraRain wind={0.75} count={100} />

      {/* Background photo (the gradient shows until the photo is added) */}
      <div className="ct-bg-wrap" aria-hidden="true">
        <Image src={BACKGROUND_IMAGE} alt="" fill priority sizes="100vw" />
      </div>
      <div className="ct-shade" aria-hidden="true" />

      {/* Frosted panel */}
      <div className="ct-panel">
        <header className="ct-head">
          <p className="ct-cap">Wonderfolks · Travel Collective</p>
          <h1 className="ct-title" aria-label={HEADING}>
            {HEADING.split("").map((c, i) => (
              <span key={i} className="ch" style={{ "--i": i }} aria-hidden="true">{c}</span>
            ))}
          </h1>
          <p className="ct-tag">
            Let&rsquo;s plan your next <em>wonder</em>
          </p>
          <div className="ct-trail" aria-hidden="true"><PlaneIcon /></div>
        </header>

        <div className="ct-grid">
          {/* -------- LEFT: info + map -------- */}
          <div className="ct-left">
            <div>
              <h2 className="ct-sub">Get in touch</h2>
              <ul className="ct-info">
                {rows.map((r, i) => (
                  <li key={r.label} style={{ "--i": i }}>
                    <button type="button" className="ct-row" onClick={() => copy(r.value, r.what)} aria-label={`Copy ${r.what}`}>
                      <span className="ct-ico">{r.icon}</span>
                      <span className="ct-body">
                        <span className="ct-label">{r.label}</span>
                        <span className="ct-value">{r.value}</span>
                      </span>
                      <span className="ct-copy">Copy</span>
                    </button>
                  </li>
                ))}
                <li style={{ "--i": 3 }}>
                  <div className="ct-row">
                    <span className="ct-ico"><ClockIcon /></span>
                    <span className="ct-body">
                      <span className="ct-label">Office hours</span>
                      <span className="ct-value">
                        {COMPANY.hours.label}
                        {isOpen !== null && (
                          <span className={`ct-badge ${isOpen ? "ct-badge--open" : ""}`}>
                            <i /> {isOpen ? "Open now" : "Closed now"}
                          </span>
                        )}
                      </span>
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="ct-map">
              <iframe title="Wonderfolks location map" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              <a className="ct-map-cta" href={mapsLink} target="_blank" rel="noopener noreferrer">
                Directions
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
            </div>
          </div>

          {/* -------- RIGHT: form -------- */}
          <div className="ct-right">
            {status === "sent" ? (
              <div className="ct-done" role="status">
                <div className="ct-check">
                  <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                </div>
                <h2>Message sent!</h2>
                <p>Thank you{values.name ? `, ${values.name.split(" ")[0]}` : ""}. We&rsquo;ve got your note and will reply to {values.email} soon.</p>
                <button type="button" className="ct-again" onClick={reset}>Send another</button>
              </div>
            ) : (
              <>
                <h2 className="ct-sub">Send us a message</h2>
                <form className="ct-form" onSubmit={onSubmit} noValidate>
                  <div className="ct-two" style={{ "--i": 0 }}>
                    <div className={`ct-field ${show("name") ? "ct-field--err" : ""}`}>
                      <input className="ct-input" id="ct-name" name="name" placeholder=" " autoComplete="name" value={values.name} onChange={onChange} onBlur={onBlur} aria-invalid={!!show("name")} />
                      <label className="ct-flabel" htmlFor="ct-name">Full name</label>
                      {show("name") && <span className="ct-err">{errors.name}</span>}
                    </div>
                    <div className={`ct-field ${show("phone") ? "ct-field--err" : ""}`}>
                      <input className="ct-input" id="ct-phone" name="phone" type="tel" placeholder=" " autoComplete="tel" value={values.phone} onChange={onChange} onBlur={onBlur} aria-invalid={!!show("phone")} />
                      <label className="ct-flabel" htmlFor="ct-phone">Phone (optional)</label>
                      {show("phone") && <span className="ct-err">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className={`ct-field ${show("email") ? "ct-field--err" : ""}`} style={{ "--i": 1 }}>
                    <input className="ct-input" id="ct-email" name="email" type="email" placeholder=" " autoComplete="email" value={values.email} onChange={onChange} onBlur={onBlur} aria-invalid={!!show("email")} />
                    <label className="ct-flabel" htmlFor="ct-email">Email address</label>
                    {show("email") && <span className="ct-err">{errors.email}</span>}
                  </div>

                  <div style={{ "--i": 2 }}>
                    <span className="ct-chips-label">What are you dreaming of?</span>
                    <div className="ct-chips" role="group" aria-label="Trip interests">
                      {TOPICS.map((t) => (
                        <button key={t} type="button" className="ct-chip" aria-pressed={topics.includes(t)} onClick={() => toggleTopic(t)}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={`ct-field ${show("message") ? "ct-field--err" : ""}`} style={{ "--i": 3 }}>
                    <textarea className="ct-input" id="ct-message" name="message" placeholder=" " rows={2} maxLength={600} value={values.message} onChange={onChange} onBlur={onBlur} aria-invalid={!!show("message")} />
                    <label className="ct-flabel" htmlFor="ct-message">Tell us about your trip</label>
                    <span className="ct-count">{values.message.length}/600</span>
                    {show("message") && <span className="ct-err">{errors.message}</span>}
                  </div>

                  {status === "error" && (
                    <p className="ct-fail" role="alert" style={{ "--i": 4 }}>Something went wrong sending your message. Please try again.</p>
                  )}

                  <button type="submit" className="ct-submit" disabled={status === "sending"} style={{ "--i": 4 }}>
                    {status === "sending" ? (
                      <><span className="ct-spin" /><span>Sending…</span></>
                    ) : (
                      <>
                        <span>Send message</span>
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                      </>
                    )}
                  </button>
                  <p className="ct-note" style={{ "--i": 5 }}>We never share your details</p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      <div className={`ct-toast ${toast ? "ct-toast--show" : ""}`} role="status" aria-live="polite">{toast}</div>
    </main>
  );
}