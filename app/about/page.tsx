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

/** The three things the window-seat promise actually commits us to. */
const POSITIONING = [
  {
    title: "You stay in your seat.",
    body:
      "Most businesses end up running their own marketing by accident \u2014 briefing a designer, chasing a video editor, arguing with a developer, and stitching it together themselves at midnight. We take the whole thing. One contract, one team, one point of contact, and a business owner who gets their evenings back.",
  },
  {
    title: "One crew. Every control.",
    body:
      "Strategy, content planning, photography and video, social media, SEO, Google Ads, websites and custom software all sit in the same studio. Nothing is outsourced and nothing waits on a third party, which is why work moves in days here instead of weeks.",
  },
  {
    title: "Abu Dhabi is the departure gate.",
    body:
      "We know this market \u2014 how buyers here search, what they trust, which channels actually convert in the UAE. But we build for brands that intend to outgrow the city, so the systems we put in place are ready for the markets you move into next.",
  },
];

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
          <h1 className="t-display max-w-4xl text-white">
            Take the
            <span className="text-primary"> window seat.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[1.35rem] font-medium leading-[1.3] tracking-tight text-white/90 sm:text-[1.6rem]">
            We&rsquo;ll fly your brand. You enjoy the view.
          </p>
          {/* Plain body copy carries the search terms; the flight language stays in headlines */}
          <p className="t-lead mt-7 max-w-2xl text-muted">
            Elevate Labs is a digital marketing and media agency in Abu Dhabi.
            Strategy, shoots, ads, web and software, all handled by one crew.
            You run your business and watch your brand take off.
          </p>
        </div>
      </section>


      {/* Brand positioning — what the promise actually means in practice */}
      <section className="relative w-full border-t border-[var(--color-line)] bg-ink px-6 py-20 md:px-10 md:py-28 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-3xl md:mb-20">
            <p className="t-label mb-7 text-faint">
              <span className="text-primary">01</span>
              <span className="mx-3 text-white/15">|</span>
              What we mean by it
            </p>
            <h2 className="t-h2 text-white">
              One crew.
              <span className="text-primary"> Every control.</span>
            </h2>
          </div>

          <div className="rule">
            {POSITIONING.map((block, i) => (
              <div
                key={block.title}
                className={`grid grid-cols-12 gap-x-6 gap-y-4 border-b border-[var(--color-line)] py-10 lg:py-14 ${
                  i % 2 === 1 ? "lg:pl-[12%]" : ""
                }`}
              >
                <span className="col-span-12 font-mono text-[12px] text-faint lg:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="col-span-12 text-[1.5rem] font-semibold leading-[1.15] tracking-tight text-white lg:col-span-5 lg:text-[2rem]">
                  {block.title}
                </h3>
                <p className="col-span-12 text-[15px] leading-[1.7] text-muted lg:col-span-6 lg:text-base">
                  {block.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <About />
      <Process />
      <WhyUs />

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-[#111111] px-6 py-20 md:px-10 md:py-24 lg:py-32">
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
