"use client";

import { useId } from "react";

// Circular passport stamp. Colour comes from `currentColor`, so set it with text-* classes.
export default function Stamp({ label, code, className = "" }) {
  const id = `stamp-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <path id={id} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
      </defs>
      <circle cx="60" cy="60" r="58" className="fill-background/90" />
      <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
      <circle cx="60" cy="60" r="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text fill="currentColor" fontSize="9" fontWeight="700">
        <textPath href={`#${id}`} textLength="268" lengthAdjust="spacing">
          {`${label.toUpperCase()} • ARRIVED • ${label.toUpperCase()} • ARRIVED • `}
        </textPath>
      </text>
      <text x="60" y="59" textAnchor="middle" fill="currentColor" fontSize="16" fontWeight="800" letterSpacing="1.5">{code}</text>
      <text x="60" y="73" textAnchor="middle" fill="currentColor" fontSize="6.5" fontWeight="600" letterSpacing="2.5">ENTRY</text>
    </svg>
  );
}