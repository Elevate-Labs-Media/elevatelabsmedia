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
          <p className="sd-eyebrow mb-6 flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
            <Link href="/services" className="transition-colors hover:text-primary">
              Services
            </Link>
            <span className="h-px w-6 bg-primary/60" />
            <span className="text-primary/90">{service.tagline}</span>
          </p>

          <h1 className="max-w-4xl text-[2.5rem] font-extrabold leading-[1.0] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.6rem]">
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

          <p className="sd-intro mt-8 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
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
                className={`sd-visual group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0d0d]
                            shadow-[0_24px_70px_rgba(0,0,0,0.55)] will-change-transform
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
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Deliverables ---------- */}
      <section className="bg-[#0d0d0d] px-6 py-24 md:px-10 lg:py-32" style={{ perspective: "1600px" }}>
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 max-w-2xl">
            <p className="sd-reveal mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
              <span className="h-px w-8 bg-primary/70" />
              What you get
            </p>
            <h2 className="sd-reveal text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Everything included in
              <span className="text-primary"> {service.title}.</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((d, i) => (
              <article
                key={d.title}
                className="sd-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7
                           transition-all duration-400 hover:-translate-y-1 hover:border-primary/35 hover:bg-white/[0.045]
                           will-change-transform"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/0 blur-3xl
                             transition-all duration-500 group-hover:bg-primary/[0.16]"
                />
                <span className="relative font-mono text-[11px] tracking-[0.2em] text-primary/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="relative mt-5 text-lg font-bold text-white">{d.title}</h3>
                <p className="relative mt-2.5 text-[14.5px] leading-relaxed text-gray-400">
                  {d.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Outcomes ---------- */}
      <section className="px-6 py-24 md:px-10 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="sd-reveal mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
              <span className="h-px w-8 bg-primary/70" />
              What changes
            </p>
            <h2 className="sd-reveal text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              What this actually
              <span className="text-primary"> gets you.</span>
            </h2>
          </div>
          <ul className="space-y-5">
            {service.outcomes.map((o) => (
              <li
                key={o}
                className="sd-reveal flex items-start gap-4 border-b border-white/[0.07] pb-5 text-base text-gray-300 sm:text-lg"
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
      <section className="bg-[#0d0d0d] px-6 py-24 md:px-10 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="sd-reveal mb-10 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Other things we do
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="sd-reveal group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08]
                           bg-white/[0.02] p-6 transition-all duration-400 hover:border-primary/35 hover:bg-white/[0.045]
                           focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="text-[15px] font-semibold text-white">{s.title}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="px-6 py-24 md:px-10 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="sd-reveal text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            See the work before
            <span className="text-primary"> you commit.</span>
          </h2>
          <p className="sd-reveal mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-400">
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
