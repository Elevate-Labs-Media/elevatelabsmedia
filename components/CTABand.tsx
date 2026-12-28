"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function CTABand() {
  return (
    <section className="relative overflow-hidden bg-[#111111] px-6 py-20 md:px-10 md:py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[min(900px,94vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.09] blur-[150px]"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
          Let us show you the work
          <span className="text-primary"> before you pay for it.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-400">
          Five days, a defined scope, real output from our own studio. No
          proposal theatre, no retainer until you have seen what we make.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-black
                       shadow-[0_8px_30px_rgba(166,198,58,0.25)] transition-all duration-300 hover:scale-[1.03] hover:bg-white
                       focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Start your 5-day free trial
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <a
            href="tel:+971525942338"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-8 py-4
                       text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300
                       hover:border-primary/50 hover:bg-white/[0.07]"
          >
            <Phone className="h-4 w-4 text-primary" />
            +971 52 594 2338
          </a>
        </div>
      </div>
    </section>
  );
}
