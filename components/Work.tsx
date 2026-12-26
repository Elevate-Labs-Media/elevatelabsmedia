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
  span: string;
};

/** Curated so the grid reads as a composition, not a dump of files. */
const PROJECTS: Project[] = [
  { src: "/images/work/m2.png", title: "Seasonal campaign", discipline: "Social Media", span: "md:col-span-7" },
  { src: "/images/work/a2.png", title: "Product launch", discipline: "Creative & Video", span: "md:col-span-5" },
  { src: "/images/work/p1.png", title: "Retail promotion", discipline: "Google Ads", span: "md:col-span-5" },
  { src: "/images/work/k1.png", title: "Brand identity rollout", discipline: "Website", span: "md:col-span-7" },
  { src: "/images/work/i2.png", title: "Always-on content", discipline: "Social Media", span: "md:col-span-4" },
  { src: "/images/work/brand-promotion-eyewear.png", title: "Premium eyewear", discipline: "Creative & Video", span: "md:col-span-4" },
  { src: "/images/work/a3.png", title: "Lifestyle shoot", discipline: "Photography", span: "md:col-span-4" },
  { src: "/images/work/m3.png", title: "Campaign series", discipline: "Social Media", span: "md:col-span-6" },
  { src: "/images/work/p3.png", title: "Offer campaign", discipline: "Google Ads", span: "md:col-span-6" },
];

export default function Work() {
  const container = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Project | null>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".work-tile").forEach((tile, i) => {
        gsap.fromTo(
          tile,
          { y: 60, rotateX: 14, autoAlpha: 0 },
          {
            y: 0,
            rotateX: 0,
            autoAlpha: 1,
            duration: 0.9,
            delay: (i % 2) * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: tile, start: "top 92%" },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".work-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
          },
        );
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      id="work"
      className="relative w-full scroll-mt-24 bg-[#111111] px-6 py-24 md:px-10 lg:py-32"
      style={{ perspective: "1800px" }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="work-reveal mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
              <span className="h-px w-8 bg-primary/70" />
              Selected work
            </p>
            <h2 className="work-reveal text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Made in-house,
              <span className="text-primary"> start to finish.</span>
            </h2>
          </div>
          <p className="work-reveal max-w-sm text-[15px] leading-relaxed text-gray-400">
            Every frame below was planned, shot and edited by our own team in
            Abu Dhabi.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {PROJECTS.map((project, i) => (
            <button
              key={project.src + i}
              type="button"
              onClick={() => setActive(project)}
              className={`work-tile group relative block overflow-hidden rounded-2xl border border-white/[0.08]
                          bg-[#0d0d0d] text-left will-change-transform
                          transition-all duration-500 hover:border-primary/35
                          focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
                          ${project.span}`}
            >
              <Image
                src={project.src}
                alt={`${project.title} — ${project.discipline} by Elevate Labs, Abu Dhabi`}
                width={1000}
                height={800}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-[240px] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05] sm:h-[300px] lg:h-[340px]"
              />

              {/* Tames bright client artwork and carries the caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent
                           opacity-85 transition-opacity duration-500 group-hover:opacity-60"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.2em] text-primary/90">
                    {project.discipline}
                  </p>
                  <p className="mt-1.5 text-[15px] font-semibold text-white">
                    {project.title}
                  </p>
                </div>
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15
                             bg-white/[0.06] backdrop-blur-sm transition-all duration-400
                             group-hover:border-primary/50 group-hover:bg-primary group-hover:text-black"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="work-reveal mt-14 text-center">
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03]
                       px-8 py-4 text-sm font-semibold text-white transition-all duration-300
                       hover:border-primary/50 hover:bg-white/[0.07]"
          >
            Start a project like these
            <ArrowUpRight className="h-4 w-4 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-5 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/15
                       bg-white/[0.06] text-white transition-colors hover:border-primary/50 hover:text-primary"
          >
            <X className="h-5 w-5" />
          </button>
          <figure
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10"
          >
            <Image
              src={active.src}
              alt={active.title}
              width={1600}
              height={1200}
              className="max-h-[78vh] w-full object-contain bg-[#0a0a0a]"
            />
            <figcaption className="flex items-center justify-between gap-4 bg-[#0d0d0d] px-6 py-4">
              <span className="text-[15px] font-semibold text-white">{active.title}</span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-primary/90">
                {active.discipline}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
