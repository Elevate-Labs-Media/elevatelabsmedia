"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    no: "01",
    title: "Understand",
    body: "We learn how your business actually makes money — who buys, what they pay, and where the revenue leaks. Before a single post is designed.",
  },
  {
    no: "02",
    title: "Diagnose",
    body: "We find the real gap. Sometimes it is reach. Often it is the offer, the landing page, or follow-up that never happens. We tell you which.",
  },
  {
    no: "03",
    title: "Build",
    body: "Strategy, content calendar, creative and campaigns — planned, shot and edited in our own studio. One team, one roof, no hand-offs.",
  },
  {
    no: "04",
    title: "Launch",
    body: "Campaigns go live across social, paid search and your website, with tracking wired in from day one so nothing runs blind.",
  },
  {
    no: "05",
    title: "Grow",
    body: "We review what the numbers say every month, cut what is not working, and put the budget behind what is.",
  },
];

export default function Process() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".process-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: ".process-list",
            start: "top 70%",
            end: "bottom 80%",
            scrub: 0.6,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".process-step").forEach((step) => {
        gsap.fromTo(
          step,
          { x: -28, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 85%" },
          },
        );
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      id="process"
      className="relative w-full bg-[#111111] px-6 py-24 md:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
            <span className="h-px w-8 bg-primary/70" />
            How we work
          </p>
          <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            The Elevate Growth Path
          </h2>
          <p className="mt-5 text-base leading-relaxed text-gray-400">
            Most agencies in Abu Dhabi will not show you how they work before
            you sign. Here is ours, in full, in five steps.
          </p>
        </div>

        <div className="process-list relative pl-8 sm:pl-12">
          {/* Progress rail that draws itself as you scroll */}
          <div className="absolute left-0 top-2 h-full w-px bg-white/[0.08]" />
          <div className="process-line absolute left-0 top-2 h-full w-px bg-primary" />

          <ol className="space-y-12 sm:space-y-14">
            {STEPS.map((step) => (
              <li key={step.no} className="process-step relative">
                <span className="absolute -left-8 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_14px_rgba(166,198,58,0.8)] sm:-left-12" />
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
                  <span className="font-mono text-xs tracking-[0.2em] text-primary/80 sm:w-12">
                    {step.no}
                  </span>
                  <div className="max-w-2xl">
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-gray-400">
                      {step.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
