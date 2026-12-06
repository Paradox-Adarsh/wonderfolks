// Outline icons drawn on a 24x24 grid. They inherit `currentColor`,
// so the navbar controls their colour (idle grey / active white).
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
};

const HomeIcon = (props) => (
  <svg {...base} {...props}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
  </svg>
);

const SearchIcon = (props) => (
  <svg {...base} {...props}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5 21 21" />
  </svg>
);

const PackagesIcon = (props) => (
  <svg {...base} {...props}>
    <rect x="3.5" y="13" width="4.5" height="7.5" rx="1.2" />
    <rect x="9.75" y="8.5" width="4.5" height="12" rx="1.2" />
    <rect x="16" y="3.5" width="4.5" height="17" rx="1.2" />
  </svg>
);

const EnquireIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M21 3 3 10.2l7 3 3 7L21 3Z" />
    <path d="m10 13.2 4.2-4.2" />
  </svg>
);

const ProfileIcon = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="9.5" />
    <circle cx="12" cy="9.6" r="3.2" />
    <path d="M5.9 18.6c1.5-2.4 3.5-3.6 6.1-3.6s4.6 1.2 6.1 3.6" />
  </svg>
);

export const NAV_ICONS = {
  home: HomeIcon,
  search: SearchIcon,
  packages: PackagesIcon,
  enquire: EnquireIcon,
  profile: ProfileIcon,
};