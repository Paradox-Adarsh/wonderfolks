// Outline icons on a 24x24 grid. They use `currentColor`.
const base = {
  viewBox: "0 0 24 24",
  width: 22, // fallback size if styles fail to load
  height: 22,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
};

const GlobeIcon = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
  </svg>
);

const GroupIcon = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="8" r="3" />
    <path d="M6.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8" />
    <circle cx="5" cy="10" r="2" />
    <circle cx="19" cy="10" r="2" />
    <path d="M1.8 17c.4-2 1.6-3.2 3.2-3.2M22.2 17c-.4-2-1.6-3.2-3.2-3.2" />
  </svg>
);

const PinIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.6" />
  </svg>
);

const StayIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M3 6v13M3 15h18M21 19v-5a3 3 0 0 0-3-3h-7v4" />
    <circle cx="7" cy="11" r="2" />
  </svg>
);

const SupportIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="13" width="4" height="6" rx="1.5" />
    <rect x="17" y="13" width="4" height="6" rx="1.5" />
    <path d="M19 19c0 1.7-2 2.5-5 2.5" />
  </svg>
);

export const HERO_ICONS = {
  globe: GlobeIcon,
  group: GroupIcon,
  pin: PinIcon,
  stay: StayIcon,
  support: SupportIcon,
};