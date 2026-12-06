"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_LINKS } from "../data/navLinks";
import { NAV_ICONS } from "./NavIcons";
import styles from "./Navbar.module.css"

function getActiveIndex(pathname) {
  const index = NAV_LINKS.findIndex(({ href }) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)
  );
  return index === -1 ? 0 : index;
}

export default function Navbar() {
  const pathname = usePathname();
  const routeIndex = getActiveIndex(pathname);
  console.log("my styles:"+ styles, Object.keys(styles));

  // Move the glass lens the moment a link is pressed, instead of waiting
  // for the route to finish changing.
  const [pendingIndex, setPendingIndex] = useState(null);
  const activeIndex = pendingIndex ?? routeIndex;

  useEffect(() => {
    setPendingIndex(null);
  }, [pathname]);

  return (
    <nav className={styles.wrap} aria-label="Main">
      <div className={styles.pill}>
        {/* Sliding glass lens. Purely visual. */}
        <span
          className={styles.lens}
          style={{ "--index": activeIndex }}
          aria-hidden="true"
        />

        <ul className={styles.list}>
          {NAV_LINKS.map(({ label, href, icon }, index) => {
            const Icon = NAV_ICONS[icon];
            const isActive = index === activeIndex;

            return (
              <li key={href} className={styles.item}>
                <Link
                  href={href}
                  className={`${styles.link} ${isActive ? styles.active : ""}`}
                  aria-current={index === routeIndex ? "page" : undefined}
                  aria-label={label}
                  onClick={() => setPendingIndex(index)}
                >
                  <Icon className={styles.icon} />
                  <span className={styles.label}>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}