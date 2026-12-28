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
      className="relative w-full scroll-mt-24 bg-[#111111] px-6 py-20 md:px-10 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-14 max-w-2xl">
          <h2 className="faq-reveal t-h2 text-white">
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
