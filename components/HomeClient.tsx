"use client";

import { useRef } from "react";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Process from "@/components/Process";
import WhyUs from "@/components/WhyUs";
import Services from "@/components/Services";
import About from "@/components/About";
import Footer from "@/components/Footer";
import Work from "@/components/Work";
import FAQ from "@/components/FAQ";
import Blog from "@/components/Blog";
import ContactSection from "@/components/ContactSection";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HomeClient() {
  const container = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const lenis = useLenis();

  useGSAP(
    () => {
      // Fade-in and Slide-up on Scroll for every section
      const sections = gsap.utils.toArray<HTMLElement>(".gsap-section");

      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 60, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%", // Starts animating when top of section hits 85% of viewport
            },
          },
        );
      });
    },
    { scope: container, dependencies: [] },
  );

  useEffect(() => {
    if (!lenis) return;

    // 1. Immediately recalculate dimensions to sync restored scroll position
    lenis.resize();
    ScrollTrigger.refresh();

    // 2. Safety check after a shorter delay to absorb image offsets
    const timer = setTimeout(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    }, 200);

    return () => clearTimeout(timer);
  }, [pathname, lenis]);

  return (
    <main ref={container} className="relative min-h-screen bg-[#111111]">
      <div className="relative z-10">
        {/* Full-bleed WebGL hero */}
        <section id="hero">
          <Hero />
        </section>

        {/* Capability ticker */}
        <Marquee />

        <section id="services" className="bg-dark-2 gsap-section">
          <Services />
        </section>

        {/* Named, visible process — no competitor in Abu Dhabi publishes theirs */}
        <Process />

        <section id="work" className="bg-dark-1 gsap-section">
          <Work />
        </section>

        {/* The USPs, stated plainly */}
        <WhyUs />

        <section id="about" className="bg-dark-1 gsap-section">
          <About />
        </section>

        <section id="blog" className="bg-dark-2 gsap-section">
          <Blog />
        </section>

        <section id="faq" className="bg-dark-1 gsap-section">
          <FAQ />
        </section>

        <section id="contact" className="bg-dark-1 gsap-section">
          <ContactSection />
        </section>

        <Footer />
      </div>
    </main>
  );
}
