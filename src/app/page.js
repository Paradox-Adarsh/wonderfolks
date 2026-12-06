import Image from "next/image";
import Navbar from "./components/layouts/navbar";
import Hero from "./components/layouts/hero/Hero";

export default function Home() {
  return (
    <Hero/>

    // <Navbar/>
    // <main className="flex min-h-screen items-center justify-center bg-background px-6">
    //   <section className="text-center">
    //     <h1 className="font-logo text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
    //       wonderfolks
    //     </h1>

    //     <p className="mt-3 pl-[0.35em] font-body text-xs uppercase tracking-[0.35em] sm:pl-[0.5em] sm:text-sm sm:tracking-[0.5em]">
    //       Travel Collective
    //     </p>

    //     <p className="mt-8 font-editorial text-2xl italic text-secondary sm:text-3xl">
    //       Thoughtfully curated journeys, made personal.
    //     </p>
    //   </section>
    // </main>
  );
}