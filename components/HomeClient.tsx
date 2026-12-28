"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Work from "@/components/Work";
import WhyUs from "@/components/WhyUs";
import CTABand from "@/components/CTABand";
import Footer from "@/components/Footer";
import SectionCounter from "@/components/SectionCounter";
import JourneyScroll from "@/components/JourneyScroll";
import CabinWindow from "@/components/CabinWindow";

// WebGL never renders on the server and never blocks first paint
const JourneyCanvas = dynamic(() => import("@/components/three/JourneyCanvas"), {
  ssr: false,
});

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HomeClient() {
  const container = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    lenis.resize();
    ScrollTrigger.refresh();
    const t = setTimeout(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    }, 200);
    return () => clearTimeout(t);
  }, [pathname, lenis]);

  return (
    <main ref={container} className="relative min-h-screen bg-[#111111]">
      {/* The flight: one fixed scene behind the whole page, driven by scroll */}
      <div className="fixed inset-0 z-0" aria-hidden="true">
        <JourneyCanvas />
      </div>
      <CabinWindow />
      <JourneyScroll />

      <div className="relative z-10">
      <SectionCounter />

      <div data-section="Introduction">
        <Hero />
      </div>
      <Marquee />
      <div data-section="Services">
        <Services />
      </div>
      <div data-section="Process">
        <Process />
      </div>
      <div data-section="Selected work">
        <Work />
      </div>
      <div data-section="Why Elevate">
        <WhyUs />
      </div>
      <div data-section="Start a project">
        <CTABand />
      </div>
      <Footer />
      </div>
    </main>
  );
}
