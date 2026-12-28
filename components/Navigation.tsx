"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { SERVICES } from "@/lib/services";

const LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services", hasMenu: true },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Insights", href: "/blog" },
  { name: "Careers", href: "/careers" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on navigation and lock the body while it is open
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-full border px-5 py-3 transition-all duration-400 sm:px-6
            ${
              scrolled
                ? "border-white/[0.09] bg-[#0d0d0d]/85 shadow-[0_8px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
                : "border-white/[0.06] bg-[#0d0d0d]/45 backdrop-blur-md"
            }`}
          aria-label="Main"
        >
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Elevate Labs home">
            <Image
              src="/logo-submark.png"
              alt=""
              width={96}
              height={96}
              className="h-[26px] w-[26px] object-contain"
              priority
            />
            <span className="hidden text-[15px] font-bold tracking-tight text-white sm:block">
              Elevate Labs
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((link) => (
              <li
                key={link.href}
                className="relative"
                onMouseEnter={() => link.hasMenu && setServicesOpen(true)}
                onMouseLeave={() => link.hasMenu && setServicesOpen(false)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-300
                    ${isActive(link.href) ? "text-primary" : "text-gray-300 hover:text-white"}`}
                >
                  {link.name}
                  {link.hasMenu && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                    />
                  )}
                </Link>

                {/* Services mega-menu */}
                {link.hasMenu && (
                  <div
                    className={`absolute left-1/2 top-full w-[440px] -translate-x-1/2 pt-3 transition-all duration-300
                      ${servicesOpen ? "pointer-events-auto opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-1"}`}
                  >
                    <div className="grid grid-cols-2 gap-1 rounded-2xl border border-white/[0.09] bg-[#0d0d0d]/95 p-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl">
                      {SERVICES.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/services/${s.slug}`}
                          className="rounded-xl px-3.5 py-3 transition-colors duration-200 hover:bg-white/[0.06]"
                        >
                          <span className="block text-[13px] font-semibold text-white">
                            {s.navTitle}
                          </span>
                          <span className="mt-0.5 block text-[11.5px] text-gray-500">
                            {s.tagline}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-black
                         transition-all duration-300 hover:scale-[1.04] hover:bg-white sm:inline-flex"
            >
              Contact
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]
                         text-white transition-colors hover:border-primary/40 lg:hidden"
            >
              {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#0b0b0b]/98 backdrop-blur-xl transition-all duration-400 lg:hidden
          ${open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-10 pt-28">
          <ul className="space-y-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block border-b border-white/[0.07] py-4 text-2xl font-bold tracking-tight transition-colors
                    ${isActive(link.href) ? "text-primary" : "text-white"}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mb-3 mt-9 text-[11px] uppercase tracking-[0.22em] text-gray-600">
            Services
          </p>
          <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="block rounded-xl px-3 py-2.5 text-[14px] text-gray-400 transition-colors hover:bg-white/[0.05] hover:text-white"
                >
                  {s.navTitle}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4
                       text-sm font-semibold text-black transition-colors hover:bg-white"
          >
            Start your 5-day free trial
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
