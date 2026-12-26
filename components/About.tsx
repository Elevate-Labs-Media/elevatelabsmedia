"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Target, Eye, Camera } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SOCIALS = [
  {
    href: "https://www.facebook.com/share/1butHop65C/?mibextid=wwXIfr",
    label: "Elevate Labs on Facebook",
    Icon: FaFacebookF,
  },
  {
    href: "https://www.instagram.com/elevatelabsmedia?igsh=cmR1bHVqOWVmempk",
    label: "Elevate Labs on Instagram",
    Icon: FaInstagram,
  },
  {
    href: "https://www.linkedin.com/company/elevate-labs-media",
    label: "Elevate Labs on LinkedIn",
    Icon: FaLinkedinIn,
  },
];

export default function About() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".about-reveal").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 32, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            delay: (i % 3) * 0.06,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          },
        );
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      id="about"
      className="relative w-full scroll-mt-24 bg-[#111111] px-6 py-24 md:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex items-center justify-between gap-6">
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
            <span className="h-px w-8 bg-primary/70" />
            About us
          </p>
          <div className="flex gap-2.5">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10
                           bg-white/[0.03] text-gray-400 transition-all duration-300
                           hover:border-primary/40 hover:text-primary"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Visual */}
          <div className="about-reveal relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08]">
              <Image
                src="/images/about-us.png"
                alt="The Elevate Labs team at work in the Abu Dhabi studio"
                width={900}
                height={700}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent"
              />
            </div>

            {/* Honest badge — capability, not invented tenure */}
            <div className="absolute -bottom-5 left-6 flex items-center gap-2.5 rounded-2xl bg-primary px-5 py-3 text-black shadow-[0_12px_40px_rgba(166,198,58,0.25)]">
              <Camera className="h-5 w-5" strokeWidth={2} />
              <span className="text-[11px] font-bold uppercase leading-tight tracking-wide">
                In-house studio
                <br />
                Abu Dhabi
              </span>
            </div>
          </div>

          {/* Copy */}
          <div className="order-1 lg:order-2">
            <h2 className="about-reveal text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Built for how brands
              <span className="text-primary"> grow now.</span>
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-gray-400 sm:text-base">
              <p className="about-reveal">
                Elevate Labs is a digital marketing and media agency in Abu
                Dhabi. We handle the whole chain ourselves — strategy, content
                planning, photography, video, campaigns and the website they
                run on — so nothing gets lost between three different vendors.
              </p>
              <p className="about-reveal">
                We are not running a playbook written a decade ago. We build on
                current technology and use AI where it does real work: deciding
                where ad budget goes, speeding up content production, and making
                sure brands get found inside AI search as well as Google.
              </p>
              <p className="about-reveal">
                We start by learning how your business actually makes money,
                find the gap that is holding it back, and build the plan around
                that. Then we stay with you and keep adjusting it.
              </p>
            </div>

            {/* Mission / Vision */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="about-reveal rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <Target className="mb-3 h-5 w-5 text-primary" strokeWidth={1.7} />
                <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                  Our mission
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-gray-400">
                  Give Abu Dhabi businesses the kind of marketing that usually
                  only large brands can afford — made entirely in-house.
                </p>
              </div>
              <div className="about-reveal rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <Eye className="mb-3 h-5 w-5 text-primary" strokeWidth={1.7} />
                <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                  Our vision
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-gray-400">
                  To take brands that start here in Abu Dhabi and make them
                  ready for a global audience.
                </p>
              </div>
            </div>

            <Link
              href="/about"
              className="about-reveal group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-white
                         transition-colors hover:text-primary
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              More about Elevate Labs
              <ArrowRight className="h-4 w-4 text-primary transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
