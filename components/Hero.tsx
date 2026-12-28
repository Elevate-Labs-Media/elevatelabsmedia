"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// WebGL never renders on the server and never blocks first paint
const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
});

const TITLE_LINES = [
  [{ t: "Abu Dhabi", accent: true }, { t: "brands," }],
  [{ t: "built for" }, { t: "the world.", accent: true }],
];

const PROOF = [
  "Planned, shot & edited in-house",
  "AI-integrated campaigns",
  "Abu Dhabi based, globally minded",
];

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        ".hero-eyebrow",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
      )
        .fromTo(
          ".hero-word",
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.08 },
          "-=0.45",
        )
        .fromTo(
          ".hero-desc",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          "-=0.7",
        )
        .fromTo(
          ".hero-cta",
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
          "-=0.6",
        )
        .fromTo(
          ".hero-proof-item",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.09 },
          "-=0.45",
        )
        .fromTo(
          ".hero-scroll",
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          "-=0.3",
        );
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="relative min-h-[100svh] w-full flex items-center overflow-hidden bg-[#111111]"
    >
      {/* WebGL particle field */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <HeroCanvas />
      </div>

      {/* Depth: vignette + a single green bloom keeps text legible over the canvas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none
                   bg-[linear-gradient(to_bottom,rgba(17,17,17,0.35)_0%,rgba(17,17,17,0.82)_42%,#111111_78%)]
                   md:bg-[linear-gradient(to_right,#111111_0%,rgba(17,17,17,0.72)_38%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 bottom-0 -translate-x-1/2 z-[1]
                   h-[260px] w-[min(1100px,96vw)] rounded-full bg-primary/[0.07] blur-[150px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 md:px-10 md:py-28 lg:py-32">
        {/* Eyebrow carries the primary local keyword */}
        <p className="hero-eyebrow mb-6 flex items-start gap-3 text-[10px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-gray-400 sm:mb-7 sm:items-center sm:text-xs sm:tracking-[0.22em]">
          <span className="mt-[0.45em] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_12px_rgba(166,198,58,0.9)] sm:mt-0" />
          AI-Integrated Digital Marketing Agency in Abu Dhabi
        </p>

        <h1 className="max-w-4xl text-[2.15rem] font-extrabold leading-[1.04] tracking-[-0.02em] text-white xs:text-[2.5rem] sm:text-[3.4rem] sm:leading-[0.98] sm:tracking-tight md:text-6xl md:leading-[0.95] lg:text-[5.1rem]">
          {TITLE_LINES.map((line, li) => (
            <span key={li} className="block overflow-hidden pb-[0.12em]">
              {line.map((word, wi) => (
                <span
                  key={wi}
                  className={`hero-word mr-[0.26em] inline-block ${
                    word.accent ? "text-primary" : "text-white"
                  }`}
                >
                  {word.t}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p className="hero-desc mt-6 max-w-xl text-[15px] leading-[1.62] text-gray-400 sm:mt-7 sm:text-lg sm:leading-relaxed">
          Strategy, content and campaigns made entirely in&nbsp;house — planned,
          shot, edited and launched under one roof. No agency hand-offs, no
          outsourced production, no waiting.
        </p>

        <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:items-center">
          <Link
            href="/contact"
            className="hero-cta group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 sm:px-7 sm:py-4
                       text-sm font-semibold text-black shadow-[0_8px_30px_rgba(166,198,58,0.25)]
                       transition-all duration-300 hover:scale-[1.03] hover:bg-white
                       focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Start your 5-day free trial
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link
            href="/work"
            className="hero-cta group inline-flex items-center justify-center gap-2 rounded-full border border-white/15
                       bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm sm:px-7 sm:py-4
                       transition-all duration-300 hover:border-primary/50 hover:bg-white/[0.07]
                       focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            See the work
          </Link>
        </div>

        {/* Capability proof — deliberately no invented counts or years */}
        <ul className="mt-9 flex flex-col flex-wrap gap-x-7 gap-y-2.5 border-t border-white/[0.07] pt-6 sm:mt-12 sm:flex-row sm:gap-y-3 sm:pt-7">
          {PROOF.map((item) => (
            <li
              key={item}
              className="hero-proof-item flex items-center gap-2.5 text-xs text-gray-500 sm:text-[13px]"
            >
              <span className="h-px w-5 bg-primary/60" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Scroll cue */}
      <div className="hero-scroll absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500">
          Scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-4 animate-scroll-cue bg-primary" />
        </span>
      </div>
    </section>
  );
}
