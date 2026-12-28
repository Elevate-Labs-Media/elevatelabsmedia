"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

const PROOF = ["In-house studio", "AI-integrated", "Abu Dhabi"];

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
      className="relative flex min-h-[92svh] w-full items-end overflow-hidden bg-[#111111] sm:min-h-[100svh] sm:items-center"
    >
      {/* WebGL particle field */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <HeroCanvas />
      </div>

      {/* Depth: vignette + a single green bloom keeps text legible over the canvas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none
                   bg-[linear-gradient(to_bottom,rgba(17,17,17,0.18)_0%,rgba(17,17,17,0.74)_38%,rgba(17,17,17,0.95)_72%)]
                   md:bg-[linear-gradient(to_right,#111111_0%,rgba(17,17,17,0.72)_38%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 bottom-0 -translate-x-1/2 z-[1]
                   h-[260px] w-[min(1100px,96vw)] rounded-full bg-primary/[0.07] blur-[150px] pointer-events-none"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 pt-32 md:px-10 md:py-28 lg:py-32">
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

        {/* One primary action, one quiet link. Both size to their content. */}
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 sm:mt-10">
          <Link href="/contact" className="hero-cta btn btn-primary group">
            Start your 5-day free trial
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link href="/work" className="hero-cta btn btn-quiet group">
            See the work
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Capability proof — deliberately no invented counts or years */}
        <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.09] pt-5 sm:mt-14 sm:gap-x-7 sm:pt-7">
          {PROOF.map((item, i) => (
            <li
              key={item}
              className="hero-proof-item flex items-center gap-5 font-mono text-[10.5px] uppercase tracking-[0.13em] text-muted sm:text-[11px]"
            >
              {i > 0 && <span aria-hidden className="hidden h-3 w-px bg-white/12 sm:block" />}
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
