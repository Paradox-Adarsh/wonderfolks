import Image from "next/image";

import { HERO_IMAGE, HERO_SERVICES, HERO_TAGLINE } from "../data/heroData";
import { HERO_ICONS } from "./HeroIcons";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-end justify-center overflow-hidden bg-gradient-to-b from-mint-tint via-surface to-accent/50 px-4 pb-8 pt-28 sm:px-6 md:pb-14">
      {/* Background photo (the gradient above shows until the photo is added) */}
      <Image
        src={HERO_IMAGE}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/25 via-transparent to-black/20"
      />

      {/* Frosted hero panel */}
      <div className="relative w-full max-w-7xl rounded-[2rem] border border-white/60 bg-background/90 shadow-2xl shadow-black/25 backdrop-blur-md">
        <div className="grid items-center gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-12 lg:px-14 lg:py-14">
          {/* Brand */}
          <div className="order-1 text-center lg:order-2">
            <h1 className="font-logo text-[2.6rem] font-bold leading-none tracking-tight text-foreground sm:text-6xl xl:text-7xl">
              wonderfolks
            </h1>
            <p className="mt-3 pl-[0.35em] font-body text-xs uppercase tracking-[0.35em] text-foreground sm:pl-[0.5em] sm:text-sm sm:tracking-[0.5em]">
              Travel Collective
            </p>
            <span className="mx-auto mt-6 block h-px w-16 bg-accent" />
          </div>

          {/* Tagline */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <p className="font-editorial text-3xl font-medium leading-[1.15] text-foreground lg:text-4xl">
              {HERO_TAGLINE.lead}{" "}
              <em className="text-secondary">{HERO_TAGLINE.emphasis}</em>
            </p>
            <span className="mx-auto mt-6 block h-px w-10 bg-accent lg:mx-0" />
            <p className="mt-4 font-body text-[0.7rem] uppercase tracking-[0.3em] text-foreground/70">
              {HERO_TAGLINE.caption}
            </p>
          </div>

          {/* Services */}
          <ul className="order-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:border-l lg:border-border lg:pl-10">
            {HERO_SERVICES.map(({ label, icon }) => {
              const Icon = HERO_ICONS[icon];
              return (
                <li key={label} className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint-tint text-foreground">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-body text-[0.68rem] uppercase leading-relaxed tracking-[0.22em] text-foreground/80">
                    {label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}