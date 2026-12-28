"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "@/lib/services";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Services() {
  const container = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      // Masked line reveal — the heading rises out of its own clip box
      gsap.utils.toArray<HTMLElement>(".sv-rise").forEach((el) => {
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

      // Rows arrive as a sequence, not a grid of cards popping in
      gsap.utils.toArray<HTMLElement>(".sv-row").forEach((row, i) => {
        gsap.fromTo(
          row,
          { y: 34, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            delay: i * 0.05,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 94%" },
          },
        );
      });

      // Preview panel trails the cursor on desktop
      const quickX = gsap.quickTo(preview.current, "x", { duration: 0.5, ease: "power3" });
      const quickY = gsap.quickTo(preview.current, "y", { duration: 0.5, ease: "power3" });
      const onMove = (e: MouseEvent) => {
        quickX(e.clientX + 28);
        quickY(e.clientY - 150);
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      id="services"
      className="relative w-full scroll-mt-24 bg-ink/82 backdrop-blur-[3px] px-6 py-20 md:px-10 md:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between md:gap-8">
          <div>
            <p className="t-label mb-7 text-faint">
              <span className="text-primary">02</span>
              <span className="mx-3 text-white/15">|</span>
              Six disciplines
            </p>
            <h2 className="t-h2 max-w-3xl text-white">
              <span className="reveal-mask">
                <span className="sv-rise block">One studio.</span>
              </span>
              <span className="reveal-mask">
                <span className="sv-rise block text-primary">Six disciplines.</span>
              </span>
            </h2>
          </div>
          <p className="t-body max-w-xs text-muted">
            Hire us for one of them, or hand over the whole thing. The same team
            does all of it, in Abu Dhabi.
          </p>
        </div>

        {/* Editorial rows — no cards, no icons, no boxes */}
        <div className="rule">
          {SERVICES.map((service, i) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="sv-row group relative flex items-start gap-4 border-b border-[var(--color-line)]
                         py-7 transition-colors duration-500 sm:gap-10 lg:items-baseline lg:py-10"
            >
              {/* Accent wash that sweeps in from the left on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-6 -right-6 origin-left scale-x-0
                           bg-gradient-to-r from-primary/[0.07] to-transparent transition-transform
                           duration-600 ease-out group-hover:scale-x-100 md:-left-10 md:-right-10"
              />

              <span className="t-mono relative mt-[0.5em] shrink-0 text-faint transition-colors duration-400 group-hover:text-primary lg:mt-0">
                {service.no}
              </span>

              <span className="relative flex-1">
                <span
                  className="block text-[1.4rem] font-semibold leading-[1.15] tracking-tight text-white
                             transition-transform duration-500 ease-out group-hover:translate-x-2
                             sm:text-[2.1rem] sm:leading-[1.1] lg:text-[2.6rem]"
                >
                  {service.title}
                </span>
                {/* On a phone the tagline sits under the title instead of being dropped */}
                <span className="mt-2 block text-[13px] leading-snug text-muted lg:hidden">
                  {service.tagline}
                </span>
              </span>

              <span className="t-body-sm relative hidden max-w-[20rem] text-muted lg:block">
                {service.tagline}
              </span>

              <ArrowUpRight
                className="relative mt-1 h-5 w-5 shrink-0 text-faint transition-all duration-500
                           group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary sm:h-6 sm:w-6 lg:mt-0"
                strokeWidth={1.3}
              />
            </Link>
          ))}
        </div>
      </div>

      {/* Cursor-following preview, desktop only */}
      <div
        ref={preview}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-30 hidden h-[260px] w-[200px] overflow-hidden
                    rounded-sm border border-[var(--color-line)] transition-opacity duration-400 lg:block
                    ${active !== null ? "opacity-100" : "opacity-0"}`}
      >
        {SERVICES.map((service, i) => (
          <Image
            key={service.slug}
            src={service.images[0]}
            alt=""
            width={400}
            height={520}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300
                        ${active === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <span className="absolute inset-0 bg-ink/35" />
      </div>
    </section>
  );
}
