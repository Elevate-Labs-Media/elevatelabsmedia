"use client";

const ITEMS = [
  "Social Media Marketing",
  "PPC & Paid Search",
  "Content Production",
  "Web & App Development",
  "SEO & AI Search",
  "Branding & Strategy",
  "Photography & Video",
  "Google Ads",
];

export default function Marquee() {
  return (
    <div className="relative w-full overflow-hidden border-y border-white/[0.07] bg-[#0d0d0d]/80 backdrop-blur-[3px] py-5">
      {/* Edge fades so the loop never shows a hard seam */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0d0d0d] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0d0d0d] to-transparent" />

      <div className="flex w-max animate-marquee items-center gap-10 will-change-transform">
        {/* Rendered twice: the -50% translate makes the seam invisible */}
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-10" aria-hidden={dup === 1}>
            {ITEMS.map((item) => (
              <span key={item} className="flex items-center gap-10 whitespace-nowrap">
                <span className="text-sm font-medium uppercase tracking-[0.14em] text-gray-500 sm:text-base">
                  {item}
                </span>
                <span className="h-1 w-1 rounded-full bg-primary/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
