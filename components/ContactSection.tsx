"use client";

import { useRef } from "react";
import ContactForm from "@/components/Contact";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DETAILS = [
  {
    Icon: Phone,
    label: "Call or WhatsApp",
    lines: ["+971 52 594 2338", "+971 52 658 7709"],
    href: "tel:+971525942338",
  },
  {
    Icon: Mail,
    label: "Email",
    lines: ["info@elevatelabsmedia.ae"],
    href: "mailto:info@elevatelabsmedia.ae",
  },
  {
    Icon: MapPin,
    label: "Studio",
    lines: [
      "Office 403, Falcon Tower",
      "311 Hamdan Bin Mohammed St",
      "Al Hisn – W2, Abu Dhabi",
    ],
  },
  {
    Icon: Clock,
    label: "Response time",
    lines: ["Within one business day"],
  },
];

export default function ContactSection() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".ct-reveal").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            delay: (i % 4) * 0.06,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 92%" },
          },
        );
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      id="contact"
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#111111] px-6 py-24 md:px-10 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-primary/[0.07] blur-[150px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left: the pitch and the details */}
          <div>
            <p className="ct-reveal mb-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
              <span className="h-px w-8 bg-primary/70" />
              Contact
            </p>
            <h2 className="ct-reveal text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              Tell us what you are
              <span className="text-primary"> building.</span>
            </h2>
            <p className="ct-reveal mt-6 max-w-md text-base leading-relaxed text-gray-400">
              We reply within one business day with an honest read on what we
              would do and what it would take — not a templated proposal.
            </p>

            <ul className="mt-10 space-y-6">
              {DETAILS.map(({ Icon, label, lines, href }) => (
                <li key={label} className="ct-reveal flex gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03]">
                    <Icon className="h-4 w-4 text-primary" strokeWidth={1.7} />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-600">
                      {label}
                    </p>
                    <div className="mt-1.5 space-y-0.5 text-[14.5px] leading-relaxed text-gray-300">
                      {lines.map((line) =>
                        href ? (
                          <a
                            key={line}
                            href={href}
                            className="block transition-colors hover:text-primary"
                          >
                            {line}
                          </a>
                        ) : (
                          <p key={line}>{line}</p>
                        ),
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: the form */}
          <div className="ct-reveal rounded-3xl border border-white/[0.08] bg-white/[0.02] p-7 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
