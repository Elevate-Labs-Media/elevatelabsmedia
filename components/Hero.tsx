"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import HeroVisual from "@/components/HeroVisual";

const Hero = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      // Split text reveal for title
      tl.fromTo(
        ".hero-title-word",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1.2,
          ease: "power4.out",
        },
      );

      // Fade in paragraph
      tl.fromTo(
        ".hero-desc",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.8",
      );

      // Slide up buttons
      tl.fromTo(
        ".hero-buttons",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.5",
      );

      // Fade in the visualizer
      tl.fromTo(
        ".hero-visual",
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
        },
        "-=1.0",
      );
    },
    { scope: container, dependencies: [] },
  );

  return (
    <section
      ref={container}
      className="relative min-h-screen py-24 lg:py-0 flex items-center overflow-hidden z-10 px-6 md:px-12 bg-[#111111] w-full"
    >
      {/* Background Pattern */}
      <div className="absolute top-6 bottom-6 left-6 right-6 md:top-[95px] md:bottom-[95px] md:left-[95px] md:right-[95px] z-0 select-none pointer-events-none">
        <Image
          src="/images/pattern.png"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-[0.08]"
        />
        {/* Subtle radial gradient overlay to fade edges */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#111111_80%)]" />
        {/* Soft radial green glow in the center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[450px] bg-primary/6 blur-[140px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center justify-between z-10 relative">
        {/* Center Aligned Text Column */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-center items-center">
          <h1 className="hero-title text-5xl sm:text-6xl md:text-7xl lg:text-[4.75rem] xl:text-[5.5rem] font-black tracking-tighter leading-[0.9] text-center uppercase flex flex-col gap-1 select-none">
            <div className="overflow-hidden pb-1">
              <span className="hero-title-word inline-block text-primary">ELEVATE</span>
            </div>
            <div className="overflow-hidden pb-1">
              <span className="hero-title-word inline-block text-primary">YOUR</span>
            </div>
            <div className="overflow-hidden pb-1">
              <span className="hero-title-word inline-block text-gray-300">DIGITAL</span>
            </div>
            <div className="overflow-hidden pb-1">
              <span className="hero-title-word inline-block text-white">PRESENCE</span>
            </div>
          </h1>

          <p className="hero-desc text-sm sm:text-base md:text-lg text-gray-400 max-w-xl text-center mx-auto leading-relaxed font-normal">
            High-octane digital craftsmanship for brands that demand attention.
            We blend cinematic precision with aggressive innovation.
          </p>

          <div className="hero-buttons flex justify-center w-full">
            <Link
              href="/#contact"
              className="group inline-flex px-8 py-4 bg-primary text-black font-semibold text-sm sm:text-base rounded-full shadow-lg shadow-primary/20 hover:bg-white hover:shadow-primary/40 hover:scale-105 transition-all duration-300 items-center justify-center gap-2"
            >
              Start Your 7-Day Sprint
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Right Visualizer Column */}
        <div className="lg:col-span-5 w-full flex items-center justify-center relative hero-visual opacity-0 scale-[0.95] z-20 pointer-events-auto">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
};

export default Hero;
