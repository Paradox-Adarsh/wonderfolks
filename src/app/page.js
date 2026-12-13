import Image from "next/image";
import Hero from "./components/layouts/hero/Hero";
import MoodBoarding from "./components/boarding/MoodBoarding";
import { HERO_IMAGE } from "./components/layouts/data/heroData";
import Packages from "./components/layouts/packages";
import AboutTeaser from "./components/layouts/about/AboutTeaser";
import Destinations from "./components/layouts/destination/Destinations";


export default function Home() {
  return (
    <main className="relative isolate [clip-path:inset(0)]">
      {/* One fixed background shared by every section on this page */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 bg-gradient-to-b from-mint-tint via-surface to-accent/50">
        <Image src={HERO_IMAGE} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/20" />
      </div>

      <Hero />
      <AboutTeaser />
      <Packages/>
      <Destinations/>

      {/* <div className="px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/60 bg-background/90 backdrop-blur-md">
          <MoodBoarding />
        </div>
      </div> */}
    </main>
  );
}