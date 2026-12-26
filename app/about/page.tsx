import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import About from "@/components/About";
import Process from "@/components/Process";
import WhyUs from "@/components/WhyUs";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us | Digital Marketing Agency in Abu Dhabi | Elevate Labs",
  description:
    "Elevate Labs is an AI-integrated digital marketing and media agency in Abu Dhabi. Strategy, content production, campaigns and web development handled entirely in-house.",
  keywords: [
    "about Elevate Labs",
    "digital marketing agency Abu Dhabi",
    "media production agency Abu Dhabi",
    "creative agency Abu Dhabi",
    "marketing agency UAE",
    "in-house content production Abu Dhabi",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Elevate Labs | Digital Marketing Agency in Abu Dhabi",
    description:
      "An AI-integrated digital marketing and media agency in Abu Dhabi, with strategy, content and campaigns made entirely in-house.",
    url: "/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-[#111111]">
      {/* Page header */}
      <section className="relative overflow-hidden px-6 pb-16 pt-36 md:px-10 md:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[340px] w-[min(820px,92vw)] -translate-x-1/2 rounded-full bg-primary/[0.08] blur-[140px]"
        />
        <div className="relative mx-auto max-w-6xl">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
            <span className="h-px w-8 bg-primary/70" />
            About Elevate Labs
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            A marketing agency that
            <span className="text-primary"> makes the work itself.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
            Based in Abu Dhabi, building for brands that intend to outgrow it.
            Everything from the first strategy session to the final edit happens
            under one roof.
          </p>
        </div>
      </section>

      <About />
      <Process />
      <WhyUs />

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-[#111111] px-6 py-24 md:px-10 lg:py-32">
        <div className="relative mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            See the work before
            <span className="text-primary"> you commit.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-400">
            Five days, a defined scope, real output. No proposal theatre.
          </p>
          <Link
            href="/contact"
            className="group mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4
                       text-sm font-semibold text-black shadow-[0_8px_30px_rgba(166,198,58,0.25)]
                       transition-all duration-300 hover:scale-[1.03] hover:bg-white
                       focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Start your 5-day free trial
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
