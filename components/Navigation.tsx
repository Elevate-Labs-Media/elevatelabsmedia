"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const toggleOpen = () => setIsOpen(!isOpen);

  // Set mounted flag on client side
  useEffect(() => {
    setMounted(true);
  }, []);

  // Entrance animation for header and its elements on page load
  useGSAP(
    () => {
      if (!mounted) return;
      if (!headerRef.current || !logoRef.current || !buttonRef.current) return;

      // Set initial state to prevent any layout flash
      gsap.set(headerRef.current, { y: -100, opacity: 0 });
      gsap.set(logoRef.current, { scale: 0.9, opacity: 0 });
      gsap.set(buttonRef.current, { scale: 0.9, opacity: 0 });

      const tl = gsap.timeline();
      tl.to(headerRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }).to(
        [logoRef.current, buttonRef.current],
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.1,
        },
        "-=0.4",
      );
    },
    { dependencies: [mounted] },
  );

  // Animation for side menu open / close
  useGSAP(
    () => {
      if (!mounted) return;
      if (!menuRef.current) return;

      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }

      if (isOpen) {
        // Animate menu container in
        gsap.to(menuRef.current, {
          x: "0%",
          autoAlpha: 1, // handles visibility: visible and opacity: 1
          duration: 0.6,
          ease: "power3.out",
        });

        // Staggered animate the nav links
        gsap.fromTo(
          ".nav-link-item",
          { x: 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.06,
            duration: 0.5,
            ease: "power2.out",
            overwrite: "auto",
          },
        );
      } else {
        // Staggered animate the nav links out
        gsap.to(".nav-link-item", {
          x: 50,
          opacity: 0,
          stagger: 0.03,
          duration: 0.3,
          ease: "power2.in",
          overwrite: "auto",
        });

        // Animate menu container out
        gsap.to(menuRef.current, {
          x: "100%",
          autoAlpha: 0, // handles visibility: invisible and opacity: 0
          duration: 0.5,
          ease: "power3.inOut",
          delay: 0.1,
        });
      }
    },
    { dependencies: [isOpen, mounted] },
  );

  // 1. Static Placeholder layout for Server-Side Rendering (SSR) & Initial Hydration
  // Contains full link structures so they are 100% indexable by search engine bots (SEO)
  if (!mounted) {
    return (
      <>
        <header
          className="fixed top-6 left-0 w-full z-[999] px-4 md:px-10 flex justify-center text-white"
          role="banner"
        >
          <div className="w-full max-w-5xl glass rounded-full px-6 py-6 flex items-center justify-between shadow-2xl border border-white/10 backdrop-blur-xl bg-[#111111]/60">
            <div className="flex items-center">
              <Link
                href="/#hero"
                className="pointer-events-auto flex items-center gap-2 group"
                aria-label="Elevate Labs — Go to homepage"
              >
                <img
                  src="/logo.png"
                  alt="Elevate Labs Logo"
                  className="h-6 w-auto object-contain"
                />
              </Link>
            </div>

            <nav
              className="hidden lg:flex items-center gap-8"
              aria-label="Main navigation"
            >
              {[
                { name: "Home", href: "/" },
                { name: "Services", href: "/#services" },
                { name: "Works", href: "/#work" },
                { name: "About Us", href: "/#about" },
                { name: "Careers", href: "/careers" },
                { name: "Contact Us", href: "/#contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm sm:text-base font-normal text-gray-300 hover:text-primary transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/#contact"
                className="pointer-events-auto w-10 h-10 rounded-full bg-primary text-black flex items-center justify-center hover:scale-105 hover:bg-white hover:text-black transition-all duration-300"
              >
                <ArrowUpRight size={20} />
              </Link>
              <a
                href="tel:+971526587709"
                className="pointer-events-auto w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 hover:scale-105 transition-all duration-300"
              >
                <Phone size={18} />
              </a>
              <button
                className="pointer-events-auto w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 hover:scale-105 transition-all duration-300"
                aria-label="Toggle Menu"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </header>

        <div className="fixed top-0 right-0 w-full sm:w-[40vw] lg:w-[400px] h-[100dvh] bg-black/95 backdrop-blur-xl z-40 border-l border-white/10 flex flex-col px-12 pt-[120px] pb-12 overflow-y-auto translate-x-full invisible">
          <nav className="flex flex-col gap-6 mt-auto mb-auto">
            {NAV_LINKS.map((link) => (
              <div
                key={link.href}
                className="nav-link-item opacity-0 translate-x-[50px]"
              >
                <Link
                  href={link.href}
                  className={`text-2xl sm:text-3xl md:text-6xl font-medium hover:text-primary transition-colors ${
                    pathname === link.href ? "text-primary" : "text-white"
                  }`}
                >
                  {link.name}
                </Link>
              </div>
            ))}
          </nav>
        </div>
      </>
    );
  }

  // 2. Interactive layout with GSAP Animations loaded client-side
  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-6 left-0 w-full z-[999] px-4 md:px-10 flex justify-center text-white"
        role="banner"
      >
        <div className="w-full max-w-5xl glass rounded-full px-6 py-6 flex items-center justify-between shadow-2xl border border-white/10 backdrop-blur-xl bg-[#111111]/60">
          <div ref={logoRef} className="flex items-center">
            <Link
              href="/#hero"
              className="pointer-events-auto flex items-center gap-2 group"
              aria-label="Elevate Labs — Go to homepage"
              onClick={(e) => {
                setIsOpen(false);
                if (pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              <img
                src="/logo.png"
                alt="Elevate Labs Logo"
                className="h-6 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {[
              { name: "Home", href: "/" },
              { name: "Services", href: "/#services" },
              { name: "Works", href: "/#work" },
              { name: "About Us", href: "/#about" },
              { name: "Careers", href: "/careers" },
              { name: "Contact Us", href: "/#contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  setIsOpen(false);
                  // Custom smooth scroll handling for hash links on the same page
                  if (link.href.startsWith("/#") && pathname === "/") {
                    const targetId = link.href.substring(2);
                    const element = document.getElementById(targetId);
                    if (element) {
                      e.preventDefault();
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }
                }}
                className={`text-sm sm:text-base font-normal hover:text-primary transition-colors duration-300 ${
                  pathname === link.href ? "text-primary" : "text-gray-300"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              ref={buttonRef}
              href="/#contact"
              className="pointer-events-auto hidden sm:flex px-5 py-2 border border-white/20 text-white font-semibold text-xs md:text-sm rounded-full tracking-wider hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 uppercase"
              onClick={(e) => {
                setIsOpen(false);
                if (pathname === "/") {
                  e.preventDefault();
                  const contactElement = document.getElementById("contact");
                  if (contactElement) {
                    contactElement.scrollIntoView({ behavior: "smooth" });
                  }
                }
              }}
            >
              Contact
            </Link>
            <button
              onClick={toggleOpen}
              className="pointer-events-auto w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 hover:scale-105 transition-all duration-300 lg:hidden"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        className="fixed top-0 right-0 w-full sm:w-[40vw] lg:w-[400px] h-[100dvh] bg-black/95 backdrop-blur-xl z-40 border-l border-white/10 flex flex-col px-12 pt-[120px] pb-12 overflow-y-auto translate-x-full invisible"
      >
        <nav className="flex flex-col gap-6 mt-auto mb-auto">
          {NAV_LINKS.map((link) => (
            <div
              key={link.href}
              className="nav-link-item opacity-0 translate-x-[50px]"
            >
              <Link
                href={link.href}
                onClick={(e) => {
                  setIsOpen(false);
                  // Custom smooth scroll handling for hash links on the same page
                  if (link.href.startsWith("/#") && pathname === "/") {
                    const targetId = link.href.substring(2);
                    const element = document.getElementById(targetId);
                    if (element) {
                      e.preventDefault();
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }
                }}
                className={`text-2xl sm:text-3xl md:text-6xl font-medium hover:text-primary transition-colors ${
                  pathname === link.href ? "text-primary" : "text-white"
                }`}
              >
                {link.name}
              </Link>
            </div>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Navigation;
