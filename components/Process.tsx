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
    body: "We learn how the business actually makes money — who buys, what they pay, where revenue leaks. Before a single post is designed.",
  },
  {
    no: "02",
    title: "Diagnose",
    body: "We find the real gap. Sometimes it is reach. More often it is the offer, the landing page, or a follow-up that never happens. We tell you which.",
  },
  {
    no: "03",
    title: "Build",
    body: "Strategy, calendar, creative and campaigns — planned, shot and edited in our own studio. One team, one roof, no hand-offs.",
  },
  {
    no: "04",
    title: "Launch",
    body: "Live across social, paid search and your site, with tracking wired in from day one so nothing ever runs blind.",
  },
  {
    no: "05",
    title: "Grow",
    body: "Every month we read what the numbers say, cut what is not working, and move the budget behind what is.",
  },
];

export default function Process() {
  const container = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = track.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      // Desktop: pin the section and drive the steps sideways as you scroll
      mm.add("(min-width: 1024px)", () => {
        const distance = () => el.scrollWidth - window.innerWidth + 120;

        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: container.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        return () => tween.kill();
      });

      // Any width: the heading still rises out of its mask
      gsap.utils.toArray<HTMLElement>(".pr-rise").forEach((n) => {
        gsap.fromTo(
          n,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1,
            ease: "power4.out",
            scrollTrigger: { trigger: n, start: "top 92%" },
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
      className="relative w-full overflow-hidden bg-ink py-28 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <p className="t-label mb-6 flex items-center gap-4 text-faint">
          <span className="h-px w-10 bg-primary" />
          How we work
        </p>
        <h2 className="t-h2 mb-16 max-w-2xl text-white lg:mb-20">
          <span className="reveal-mask">
            <span className="pr-rise block">The Elevate</span>
          </span>
          <span className="reveal-mask">
            <span className="pr-rise block text-primary">Growth Path.</span>
          </span>
        </h2>
      </div>

      {/* Horizontal track — pinned and scrubbed on desktop, stacked on mobile */}
      <div className="lg:overflow-hidden">
        <div
          ref={track}
          className="flex flex-col gap-12 px-6 md:px-10 lg:w-max lg:flex-row lg:gap-0 lg:pl-[max(1.5rem,calc((100vw-72rem)/2+2.5rem))] lg:pr-32"
        >
          {STEPS.map((step) => (
            <article
              key={step.no}
              className="relative shrink-0 border-t border-[var(--color-line)] pt-8 lg:w-[22rem] lg:border-l lg:border-t-0 lg:pl-10 lg:pr-12 lg:pt-0"
            >
              <span className="t-mono mb-6 block text-primary">{step.no}</span>
              <h3 className="mb-4 text-[1.75rem] font-semibold leading-[1.1] tracking-tight text-white lg:text-[2.1rem]">
                {step.title}
              </h3>
              <p className="t-body-sm max-w-xs text-muted">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
