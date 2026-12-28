"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Project = {
  src: string;
  title: string;
  discipline: string;
  /** 12-col span and aspect, so the grid reads as a composition */
  span: string;
  aspect: string;
};

const PROJECTS: Project[] = [
  { src: "/images/work/m2.webp", title: "Seasonal campaign", discipline: "Social Media", span: "md:col-span-7", aspect: "aspect-[4/3]" },
  { src: "/images/work/a2.webp", title: "Product launch", discipline: "Creative & Video", span: "md:col-span-5", aspect: "aspect-[4/5]" },
  { src: "/images/work/k1.webp", title: "Brand identity rollout", discipline: "Website", span: "md:col-span-5", aspect: "aspect-[4/5]" },
  { src: "/images/work/p1.webp", title: "Retail promotion", discipline: "Google Ads", span: "md:col-span-7", aspect: "aspect-[4/3]" },
  { src: "/images/work/i2.webp", title: "Always-on content", discipline: "Social Media", span: "md:col-span-4", aspect: "aspect-square" },
  { src: "/images/work/brand-promotion-eyewear.webp", title: "Premium eyewear", discipline: "Creative & Video", span: "md:col-span-4", aspect: "aspect-square" },
  { src: "/images/work/a3.webp", title: "Lifestyle shoot", discipline: "Photography", span: "md:col-span-4", aspect: "aspect-square" },
];

export default function Work() {
  const container = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Project | null>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".wk-rise").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 110 },
          { yPercent: 0, duration: 1, ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 92%" } },
        );
      });

      gsap.utils.toArray<HTMLElement>(".wk-tile").forEach((tile) => {
        const img = tile.querySelector("img");
        gsap.fromTo(
          tile,
          { y: 60, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: tile, start: "top 92%" } },
        );
        // Slow parallax drift inside the frame as it passes
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -5 },
            { yPercent: 5, ease: "none",
              scrollTrigger: { trigger: tile, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      id="work"
      className="relative w-full scroll-mt-24 bg-background/78 backdrop-blur-[3px] px-6 py-20 md:px-10 md:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 md:mb-20 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="t-label mb-7 text-faint">
              <span className="text-primary">04</span>
              <span className="mx-3 text-white/15">|</span>
              Selected work
            </p>
            <h2 className="t-h2 max-w-2xl text-white">
              <span className="reveal-mask">
                <span className="wk-rise block">Made in-house,</span>
              </span>
              <span className="reveal-mask">
                <span className="wk-rise block text-primary">start to finish.</span>
              </span>
            </h2>
          </div>
          <p className="t-body max-w-xs text-muted">
            Every frame below was planned, shot and edited by our own team.
          </p>
        </div>

        {/* Full-bleed frames — no borders, no rounded cards */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-14 md:grid-cols-12">
          {PROJECTS.map((project, i) => (
            <figure key={project.src + i} className={`wk-tile group ${project.span}`}>
              <button
                type="button"
                onClick={() => setActive(project)}
                className="block w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                aria-label={`View ${project.title}`}
              >
                <span className={`relative block w-full overflow-hidden ${project.aspect}`}>
                  <Image
                    src={project.src}
                    alt={`${project.title} — ${project.discipline} by Elevate Labs, Abu Dhabi`}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="scale-110 object-cover transition-[filter] duration-700 group-hover:brightness-110"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-ink/35 transition-opacity duration-700 group-hover:opacity-0"
                  />
                </span>
              </button>

              <figcaption className="mt-5 flex items-baseline justify-between gap-4 border-t border-[var(--color-line)] pt-4">
                <span>
                  <span className="t-label block text-faint">{project.discipline}</span>
                  <span className="mt-2 block text-[1.05rem] font-medium text-white">
                    {project.title}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-faint transition-all duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  strokeWidth={1.4}
                />
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="wk-rise mt-20 border-t border-[var(--color-line)] pt-10">
          <Link
            href="/contact"
            className="group inline-flex items-baseline gap-3 text-[1.5rem] font-semibold tracking-tight text-white transition-colors hover:text-primary sm:text-[2rem]"
          >
            Start a project like these
            <ArrowUpRight className="h-5 w-5 text-primary transition-transform duration-400 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/92 p-5 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close"
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center border border-[var(--color-line)] text-white transition-colors hover:border-primary/50 hover:text-primary"
          >
            <X className="h-5 w-5" />
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="max-h-[88vh] w-full max-w-4xl">
            <Image
              src={active.src}
              alt={active.title}
              width={1600}
              height={1200}
              className="max-h-[76vh] w-full bg-ink/88 object-contain"
            />
            <figcaption className="mt-4 flex items-baseline justify-between gap-4">
              <span className="text-[1.05rem] font-medium text-white">{active.title}</span>
              <span className="t-label text-primary">{active.discipline}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
