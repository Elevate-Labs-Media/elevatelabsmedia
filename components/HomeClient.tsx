"use client";

import { useEffect, useRef } from "react";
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
      <Hero />
      <Marquee />
      <Services />
      <Process />
      <Work />
      <WhyUs />
      <CTABand />
      <Footer />
    </main>
  );
}
