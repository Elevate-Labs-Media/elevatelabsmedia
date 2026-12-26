"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Share2, Clapperboard, Code2, Search, Palette, Sparkles } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Ordered by real demand in the Abu Dhabi SME market, highest first. */
const SERVICES = [
  {
    no: "01",
    icon: Share2,
    title: "Social Media Marketing",
    slug: "digital-marketing",
    description:
      "Daily presence that actually sells — content calendars, community management and paid social across Instagram, TikTok, LinkedIn and Facebook.",
    tags: ["Content calendars", "Paid social", "Community", "Reels"],
  },
  {
    no: "02",
    icon: Sparkles,
    title: "PPC & Google Ads",
    slug: "digital-marketing",
    description:
      "Paid search and performance campaigns built to bring in enquiries, with spend reviewed against results every month, not every quarter.",
    tags: ["Google Ads", "Meta Ads", "Landing pages", "Tracking"],
  },
  {
    no: "03",
    icon: Clapperboard,
    title: "Content Production",
    slug: "media-production",
    description:
      "Planned, shot and edited in our own studio. Photography, video, reels and campaign creative — without a single outside vendor.",
    tags: ["Photography", "Video", "Editing", "Art direction"],
  },
  {
    no: "04",
    icon: Code2,
    title: "Web & App Development",
    slug: "e-commerce",
    description:
      "Fast, modern websites and e-commerce built on current technology — not a recycled WordPress theme — and wired to generate leads around the clock.",
    tags: ["Websites", "E-commerce", "Mobile apps", "Support"],
  },
  {
    no: "05",
    icon: Search,
    title: "SEO & AI Search",
    slug: "seo-optimization",
    description:
      "Rank on Google and get cited by AI answer engines like ChatGPT. Technical SEO, local Abu Dhabi search and content built to be found.",
    tags: ["Technical SEO", "Local SEO", "AI search (GEO)", "Content"],
  },
  {
    no: "06",
    icon: Palette,
    title: "Branding & Strategy",
    slug: "branding",
    description:
      "Positioning, identity and the marketing strategy underneath it — so every campaign that follows is pulling in the same direction.",
    tags: ["Brand strategy", "Identity", "Rebranding", "Guidelines"],
  },
];

export default function Services() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".service-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 48, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            delay: (i % 3) * 0.07,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 88%" },
          },
        );
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="relative w-full bg-[#1a1a1a] px-6 py-24 md:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
              <span className="h-px w-8 bg-primary/70" />
              What we do
            </p>
            <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              One team for everything
              <span className="text-primary"> your brand needs.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-gray-400">
            Six disciplines, one studio in Abu Dhabi. Hire us for one of them or
            hand us the whole thing.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ no, icon: Icon, title, slug, description, tags }) => (
            <Link
              key={no}
              href={`/${slug}`}
              className="service-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08]
                         bg-white/[0.02] p-7 transition-all duration-400
                         hover:-translate-y-1 hover:border-primary/40 hover:bg-white/[0.045]
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-primary/0
                           blur-3xl transition-all duration-500 group-hover:bg-primary/[0.18]"
              />

              <div className="relative mb-7 flex items-start justify-between">
                <Icon
                  className="h-7 w-7 text-primary transition-transform duration-400 group-hover:scale-110"
                  strokeWidth={1.6}
                />
                <span className="font-mono text-[11px] tracking-[0.2em] text-gray-600">
                  {no}
                </span>
              </div>

              <h3 className="relative text-lg font-bold leading-snug text-white sm:text-xl">
                {title}
              </h3>
              <p className="relative mt-3 flex-1 text-[14.5px] leading-relaxed text-gray-400">
                {description}
              </p>

              <div className="relative mt-6 flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[11px] text-gray-500
                               transition-colors duration-300 group-hover:border-primary/25 group-hover:text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <span className="relative mt-7 inline-flex items-center gap-1.5 text-[13px] font-semibold text-white">
                Explore service
                <ArrowUpRight className="h-4 w-4 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
