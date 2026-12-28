"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    no: "01",
    title: "Everything under one roof",
    body: "We plan it, shoot it, edit it and launch it ourselves. No freelance scramble, no production subcontractors, no three-week wait on a video that should have taken three days.",
    aside: "Strategy → shoot → edit → launch",
  },
  {
    no: "02",
    title: "Five days, free, before you commit",
    body: "A defined scope and real output before a dirham changes hands. Not a slide deck and a proposal — the actual work, so you can judge the standard rather than the pitch.",
    aside: "No contract until you have seen it",
  },
  {
    no: "03",
    title: "AI where it does real work",
    body: "Ad budget allocation, content ideation, audience targeting, and visibility inside AI search tools like ChatGPT. Named uses with outcomes attached, not a badge on a homepage.",
    aside: "Specific, not decorative",
  },
  {
    no: "04",
    title: "Abu Dhabi roots, global reach",
    body: "We know how this market buys, and we build so the brand is ready the day it moves past the UAE. Local enough to understand it, built for more than it.",
    aside: "Made here, built for further",
  },
];

export default function WhyUs() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".wu-rise").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1,
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 92%" },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".wu-block").forEach((block) => {
        const num = block.querySelector(".wu-num");
        gsap.fromTo(
          block,
          { y: 48, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: block, start: "top 88%" },
          },
        );
        if (num) {
          gsap.fromTo(
            num,
            { x: -18, autoAlpha: 0 },
            {
              x: 0,
              autoAlpha: 1,
              duration: 1,
              delay: 0.1,
              ease: "power3.out",
              scrollTrigger: { trigger: block, start: "top 88%" },
            },
          );
        }
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      id="why-us"
      className="relative w-full bg-background px-6 py-28 md:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-24 max-w-3xl">
          <p className="t-label mb-6 flex items-center gap-4 text-faint">
            <span className="h-px w-10 bg-primary" />
            Why Elevate Labs
          </p>
          <h2 className="t-h2 text-white">
            <span className="reveal-mask">
              <span className="wu-rise block">Four things most agencies</span>
            </span>
            <span className="reveal-mask">
              <span className="wu-rise block">here <span className="text-primary">cannot say.</span></span>
            </span>
          </h2>
        </div>

        {/* Asymmetric editorial blocks — alternating offset, no boxes */}
        <div className="space-y-20 lg:space-y-28">
          {REASONS.map((r, i) => (
            <article
              key={r.no}
              className={`wu-block grid grid-cols-12 items-start gap-x-6 gap-y-5
                          ${i % 2 === 1 ? "lg:pl-[22%]" : "lg:pr-[14%]"}`}
            >
              <span className="wu-num t-mono col-span-12 text-primary lg:col-span-1">
                {r.no}
              </span>

              <h3 className="col-span-12 text-[1.75rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-[2.25rem] lg:col-span-6 lg:text-[2.6rem]">
                {r.title}
              </h3>

              <div className="col-span-12 lg:col-span-5">
                <p className="t-body text-muted">{r.body}</p>
                <p className="t-label mt-5 text-faint">{r.aside}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
