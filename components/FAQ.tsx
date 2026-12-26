"use client";

import { useRef } from "react";
import { Accordion } from "@/components/Accordion";
import { FAQS } from "@/lib/faqs";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);



export default function FAQ() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".faq-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 92%" },
          },
        );
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      id="faq"
      className="relative w-full scroll-mt-24 bg-[#111111] px-6 py-24 md:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-14 max-w-2xl">
          <p className="faq-reveal mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
            <span className="h-px w-8 bg-primary/70" />
            Questions
          </p>
          <h2 className="faq-reveal text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            The things people
            <span className="text-primary"> ask us first.</span>
          </h2>
        </div>
        <div className="faq-reveal">
          <Accordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}
