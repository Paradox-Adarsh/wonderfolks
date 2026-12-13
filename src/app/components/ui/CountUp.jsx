"use client";

import { useEffect, useRef, useState } from "react";

// Counts from `from` to `to` once the number scrolls into view
export default function CountUp({ to, from = 0, suffix = "", plain = false, ms = 1400 }) {
  const ref = useRef(null);
  const [n, setN] = useState(from);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(to); return; }

    let raf;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / ms);
        setN(from + (to - from) * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });

    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, from, ms]);

  return (
    <span ref={ref} className="tabular-nums">
      {Math.round(n).toLocaleString("en-IN", { useGrouping: !plain })}{suffix}
    </span>
  );
}