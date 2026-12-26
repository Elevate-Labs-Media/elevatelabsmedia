"use client";

import { useRef } from "react";
import { Clapperboard, Timer, Sparkles, Globe2 } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    icon: Clapperboard,
    title: "Everything under one roof",
    body: "We plan it, shoot it, edit it and launch it ourselves. No freelance scramble, no production subcontractors, no three-week wait for a video.",
  },
  {
    icon: Timer,
    title: "A 5-day free trial",
    body: "See real work before you commit a dirham. Five days, a defined scope, actual output — not a slide deck and a proposal.",
  },
  {
    icon: Sparkles,
    title: "AI where it genuinely helps",
    body: "Ad budget allocation, content ideation, audience targeting and visibility inside AI search tools like ChatGPT. Named uses, not a buzzword.",
  },
  {
    icon: Globe2,
    title: "Abu Dhabi roots, global reach",
    body: "We know this market and we build for the one beyond it, so your brand is ready the day you expand past the UAE.",
  },
];

export default function WhyUs() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".why-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            delay: (i % 2) * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 88%" },
          },
        );
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      id="why-us"
      className="relative w-full overflow-hidden bg-[#0d0d0d] px-6 py-24 md:px-10 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-[420px] w-[420px] rounded-full bg-primary/[0.07] blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
            <span className="h-px w-8 bg-primary/70" />
            Why Elevate Labs
          </p>
          <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Four things most agencies here
            <span className="text-primary"> cannot say.</span>
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {REASONS.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="why-card group relative overflow-hidden rounded-2xl border border-white/[0.08]
                         bg-white/[0.02] p-7 transition-all duration-400
                         hover:border-primary/35 hover:bg-white/[0.04] sm:p-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/0
                           blur-3xl transition-all duration-500 group-hover:bg-primary/15"
              />
              <Icon
                className="relative mb-6 h-7 w-7 text-primary transition-transform duration-400 group-hover:scale-110"
                strokeWidth={1.6}
              />
              <h3 className="relative text-lg font-bold text-white sm:text-xl">
                {title}
              </h3>
              <p className="relative mt-3 text-[15px] leading-relaxed text-gray-400">
                {body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
