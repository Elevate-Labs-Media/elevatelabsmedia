import Link from "next/link";
import { SERVICES, NAV_LINKS } from "@/lib/constants";
import { Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-background pt-20 pb-10 text-gray-400 px-6 md:px-12 w-full">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
        {/* Brand Column */}
        <div>
          <Link href="/" className="group block">
            <h2 className="text-xl md:text-2xl font-medium text-white mb-6 group-hover:text-primary transition-colors">
              Elevate Labs
            </h2>
            <p className="text-sm md:text-base mb-6 leading-relaxed group-hover:text-gray-300 transition-colors font-normal">
              Elevating brands beyond expectations.
            </p>
          </Link>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/share/1butHop65C/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-white hover:text-primary transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/elevate-labs-media/about/?viewAsMember=true"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white hover:text-primary transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://www.instagram.com/elevatelabsmedia?igsh=cmR1bHVqOWVmempk"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white hover:text-primary transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10"
            >
              <Instagram size={20} />
            </a>
            <a
              href="mailto:info@elevatelabsmedia.ae"
              aria-label="Email"
              className="text-white hover:text-primary transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Navigation Column */}
        <div className="lg:col-span-1">
          <h3 className="text-white font-semibold mb-6 text-sm md:text-base">
            Company
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <ul className="space-y-3">
              {NAV_LINKS.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition-colors block text-xs md:text-base font-normal"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-3">
              {NAV_LINKS.slice(4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition-colors block text-xs md:text-base font-normal"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Services Column - Spans 2 columns on large screens to accommodate grid */}
        <div className="lg:col-span-2">
          <h3 className="text-white font-semibold mb-6 text-sm md:text-base">
            Our Expertise
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {Object.entries(SERVICES).map(([slug, service]) =>
              [
                "digital-marketing",
                "branding",
                "creative-design",
                "media-production",
                "e-commerce",
                "seo-optimization",
              ].includes(slug) ? (
                <Link
                  key={slug}
                  href={`/${slug}`}
                  className="text-gray-400 hover:text-primary transition-colors text-xs md:text-base font-normal"
                >
                  {service.title}
                </Link>
              ) : (
                <div
                  key={slug}
                  className="text-gray-400 hover:text-primary transition-colors cursor-default text-xs md:text-base font-normal"
                >
                  {service.title}
                </div>
              ),
            )}
          </div>
        </div>

        {/* Contact Column — consistent NAP details for local search */}
        <div className="lg:col-span-1">
          <h3 className="text-white font-semibold mb-6 text-sm md:text-base">
            Get in touch
          </h3>
          <ul className="space-y-4 text-xs md:text-sm font-normal not-italic">
            <li>
              <a
                href="tel:+971525942338"
                className="group flex items-start gap-2.5 hover:text-primary transition-colors"
              >
                <Phone size={15} className="mt-0.5 shrink-0 text-primary" />
                <span>
                  +971 52 594 2338
                  <br />
                  +971 52 658 7709
                </span>
              </a>
            </li>
            <li>
              <a
                href="mailto:info@elevatelabsmedia.ae"
                className="flex items-start gap-2.5 hover:text-primary transition-colors break-all"
              >
                <Mail size={15} className="mt-0.5 shrink-0 text-primary" />
                info@elevatelabsmedia.ae
              </a>
            </li>
            <li className="flex items-start gap-2.5 leading-relaxed">
              <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
              <span>
                Office 403, Falcon Tower,
                <br />
                311 Hamdan Bin Mohammed St,
                <br />
                Al Hisn &ndash; W2, Abu Dhabi, UAE
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-5xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <p>
          &copy; {new Date().getFullYear()} Elevate Labs. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link
            href="/privacy-policy"
            className="hover:text-white transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-of-service"
            className="hover:text-white transition-colors"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
