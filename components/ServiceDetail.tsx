"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES, type Service } from "@/lib/services";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function ServiceDetail({ service }: { service: Service }) {
  const container = useRef<HTMLDivElement>(null);
  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  useGSAP(
    () => {
      // Entrance
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .fromTo(".sd-eyebrow", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
        .fromTo(".sd-word", { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, stagger: 0.07 }, "-=0.35")
        .fromTo(".sd-intro", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.6")
        .fromTo(".sd-cta", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.5");

      // 3D scroll tilt on the hero image — rotates upright as it enters
      gsap.utils.toArray<HTMLElement>(".sd-visual").forEach((panel, i) => {
        gsap.fromTo(
          panel,
          { rotateX: 24, rotateY: i === 0 ? 8 : i === 2 ? -8 : 0, scale: 0.92, y: 60, opacity: 0 },
          {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 1,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: ".sd-visual-wrap", start: "top 88%" },
          },
        );
      });

      // Deliverable cards rise and rotate into place in 3D
      gsap.utils.toArray<HTMLElement>(".sd-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 56, rotateX: 16, autoAlpha: 0 },
          {
            y: 0,
            rotateX: 0,
            autoAlpha: 1,
            duration: 0.85,
            delay: (i % 3) * 0.06,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 90%" },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".sd-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, autoAlpha: 0 },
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
    <div ref={container} className="relative min-h-screen bg-[#111111]">
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden px-6 pb-20 pt-36 md:px-10 md:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[min(900px,94vw)] -translate-x-1/2 rounded-full bg-primary/[0.09] blur-[150px]"
        />
        <div className="relative mx-auto max-w-6xl">
          <p className="sd-eyebrow t-label mb-6 flex flex-wrap items-center gap-4 text-faint">
            <Link href="/services" className="transition-colors hover:text-primary">
              Services
            </Link>
            <span className="h-px w-6 bg-primary/60" />
            <span className="text-primary/90">{service.tagline}</span>
          </p>

          <h1 className="t-display max-w-4xl text-white">
            <span className="block overflow-hidden pb-[0.1em]">
              {service.heading.split(" ").map((w, i) => (
                <span key={i} className="sd-word mr-[0.25em] inline-block">
                  {w}
                </span>
              ))}
            </span>
            <span className="block overflow-hidden pb-[0.1em] text-primary">
              {service.headingAccent.split(" ").map((w, i) => (
                <span key={i} className="sd-word mr-[0.25em] inline-block">
                  {w}
                </span>
              ))}
            </span>
          </h1>

          <p className="sd-intro t-lead mt-10 max-w-2xl text-muted">
            {service.intro}
          </p>

          <div className="sd-cta mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-black
                         shadow-[0_8px_30px_rgba(166,198,58,0.25)] transition-all duration-300 hover:scale-[1.03] hover:bg-white
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Start your 5-day free trial
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-4
                         text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300
                         hover:border-primary/50 hover:bg-white/[0.07]
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              See the work
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- 3D work composition ---------- */}
      <section
        className="sd-visual-wrap px-6 pb-24 md:px-10 lg:pb-32"
        style={{ perspective: "1600px" }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-12 items-center gap-4 sm:gap-6">
            {service.images.map((src, i) => (
              <div
                key={src + i}
                className={`sd-visual group relative overflow-hidden bg-ink will-change-transform
                  ${
                    i === 1
                      ? "col-span-12 sm:col-span-6 sm:-translate-y-6 lg:-translate-y-10"
                      : "col-span-6 sm:col-span-3"
                  }`}
              >
                <Image
                  src={src}
                  alt={`${service.title} project by Elevate Labs, Abu Dhabi`}
                  width={900}
                  height={1100}
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="h-[190px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]
                             sm:h-[280px] lg:h-[360px]"
                />
                {/* Keeps bright client artwork from fighting the dark page */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/25 to-transparent
                             opacity-80 transition-opacity duration-500 group-hover:opacity-45"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.06]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Deliverables ---------- */}
      <section className="bg-ink px-6 py-20 md:px-10 md:py-28 lg:py-40" style={{ perspective: "1600px" }}>
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 max-w-2xl">
            <h2 className="sd-reveal t-h2 text-white">
              Everything included in
              <span className="text-primary"> {service.title}.</span>
            </h2>
          </div>

          <div className="rule">
            {service.deliverables.map((d, i) => (
              <div
                key={d.title}
                className="sd-card grid grid-cols-12 items-baseline gap-x-6 gap-y-2 border-b border-[var(--color-line)] py-7 lg:py-8"
              >
                <span className="t-mono col-span-2 text-primary lg:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="col-span-10 text-[1.25rem] font-semibold tracking-tight text-white lg:col-span-4 lg:text-[1.5rem]">
                  {d.title}
                </h3>
                <p className="t-body-sm col-span-12 text-muted lg:col-span-7">
                  {d.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Outcomes ---------- */}
      <section className="px-6 py-20 md:px-10 md:py-28 lg:py-40">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="sd-reveal t-h2 text-white">
              What this actually
              <span className="text-primary"> gets you.</span>
            </h2>
          </div>
          <ul className="space-y-5">
            {service.outcomes.map((o) => (
              <li
                key={o}
                className="sd-reveal t-lead flex items-start gap-4 border-b border-[var(--color-line)] pb-5 text-white/85"
              >
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                  <Check className="h-3 w-3 text-primary" strokeWidth={3} />
                </span>
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Other services ---------- */}
      <section className="bg-ink px-6 py-20 md:px-10 md:py-28 lg:py-36">
        <div className="mx-auto max-w-6xl">
          <h2 className="sd-reveal t-h2 mb-10 text-white">
            Other things we do
          </h2>
          <div className="rule">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="sd-reveal group flex items-baseline justify-between gap-6 border-b border-[var(--color-line)] py-7
                           focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="text-[1.35rem] font-semibold tracking-tight text-white transition-transform duration-400 group-hover:translate-x-2 sm:text-[1.75rem]">
                  {o.title}
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-faint transition-all duration-400 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" strokeWidth={1.3} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="px-6 py-20 md:px-10 md:py-28 lg:py-40">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="sd-reveal t-h2 text-white">
            See the work before
            <span className="text-primary"> you commit.</span>
          </h2>
          <p className="sd-reveal t-body mx-auto mt-6 max-w-xl text-muted">
            Five days, a defined scope, real output. Then you decide.
          </p>
          <div className="sd-reveal mt-9">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-black
                         shadow-[0_8px_30px_rgba(166,198,58,0.25)] transition-all duration-300 hover:scale-[1.03] hover:bg-white
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Start your 5-day free trial
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
