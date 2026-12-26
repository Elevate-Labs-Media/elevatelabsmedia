import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services | Digital Marketing, SEO & Media Production in Abu Dhabi",
  description:
    "Social media marketing, creative and video production, SEO and AI search, Google Ads and PPC, website development and custom business software — delivered in-house from Abu Dhabi.",
  keywords: [
    "digital marketing agency Abu Dhabi",
    "social media marketing Abu Dhabi",
    "video production Abu Dhabi",
    "SEO agency Abu Dhabi",
    "Google Ads agency Abu Dhabi",
    "website development Abu Dhabi",
    "custom software development Abu Dhabi",
    "best digital marketing agency Abu Dhabi",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Elevate Labs, Abu Dhabi",
    description:
      "Six disciplines, one studio in Abu Dhabi. Social, video, SEO, Google Ads, websites and custom software.",
    url: "/services",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen bg-[#111111]">
      <section className="relative overflow-hidden px-6 pb-16 pt-36 md:px-10 md:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[340px] w-[min(820px,92vw)] -translate-x-1/2 rounded-full bg-primary/[0.08] blur-[140px]"
        />
        <div className="relative mx-auto max-w-6xl">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
            <span className="h-px w-8 bg-primary/70" />
            Our services
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Everything your brand needs,
            <span className="text-primary"> under one roof.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
            Hire us for one discipline or hand over the whole thing. Either way
            the same team plans it, shoots it, builds it and runs it — no
            outsourcing, no hand-offs.
          </p>
        </div>
      </section>

      <Services />
      <Process />

      <section className="relative overflow-hidden bg-[#0d0d0d] px-6 py-24 md:px-10 lg:py-32">
        <div className="relative mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
            Not sure which one
            <span className="text-primary"> you need?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-400">
            That is what the first conversation is for. We look at the business,
            find the actual gap, and tell you what we would do about it.
          </p>
          <Link
            href="/contact"
            className="group mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4
                       text-sm font-semibold text-black shadow-[0_8px_30px_rgba(166,198,58,0.25)]
                       transition-all duration-300 hover:scale-[1.03] hover:bg-white
                       focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Talk to us
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
