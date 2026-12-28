import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { NAV_LINKS } from "@/lib/constants";
import { SERVICES } from "@/lib/services";

const SOCIALS = [
  {
    href: "https://www.facebook.com/share/1butHop65C/?mibextid=wwXIfr",
    label: "Elevate Labs on Facebook",
    Icon: FaFacebookF,
  },
  {
    href: "https://www.linkedin.com/company/elevate-labs-media/about/?viewAsMember=true",
    label: "Elevate Labs on LinkedIn",
    Icon: FaLinkedinIn,
  },
  {
    href: "https://www.instagram.com/elevatelabsmedia?igsh=cmR1bHVqOWVmempk",
    label: "Elevate Labs on Instagram",
    Icon: FaInstagram,
  },
];

/** One shared heading treatment so every column's baseline lines up. */
const columnHeading =
  "mb-7 h-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-white";

const linkClass =
  "block py-2.5 text-[14px] leading-6 text-gray-400 transition-colors hover:text-primary md:py-0";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-background px-6 pb-10 pt-20 text-gray-400 md:px-10">
      {/* Same container and padding as every section above, so the columns
          line up with the nav and page content rather than sitting narrower. */}
      <div className="mx-auto grid max-w-6xl grid-cols-12 gap-x-8 gap-y-12 pb-14">
        {/* Brand */}
        <div className="col-span-12 lg:col-span-3">
          <Link
            href="/"
            className="group mb-7 flex h-5 items-center gap-2.5"
            aria-label="Elevate Labs home"
          >
            <Image
              src="/logo-lockup.webp"
              alt="Elevate Labs"
              width={298}
              height={96}
              className="h-[22px] w-auto object-contain"
            />
          </Link>

          {/* Brand promise — the line the whole positioning hangs on */}
          <p className="max-w-[17rem] text-[17px] font-semibold leading-[1.3] tracking-tight text-white">
            Take the window seat.
          </p>
          <p className="mt-2 max-w-[17rem] text-[14px] leading-6 text-gray-400">
            We&rsquo;ll fly your brand. You enjoy the view.
          </p>

          <div className="mt-7 flex gap-2.5">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08]
                           bg-white/[0.03] text-gray-400 transition-all duration-300
                           hover:border-primary/40 hover:text-primary"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Company */}
        <nav className="col-span-6 lg:col-span-2" aria-label="Footer">
          <h2 className={columnHeading}>Company</h2>
          <ul className="md:space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <div className="col-span-6 lg:col-span-3">
          <h2 className={columnHeading}>Our Expertise</h2>
          <ul className="md:space-y-3">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className={linkClass}>
                  {service.navTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact — wide enough that the email and address never break mid-word */}
        <div className="col-span-12 lg:col-span-4">
          <h2 className={columnHeading}>Get in touch</h2>
          <ul className="space-y-5 text-[14px] leading-6">
            <li className="flex gap-3">
              <Phone size={15} className="mt-[5px] shrink-0 text-primary" />
              <span className="flex flex-col">
                <a
                  href="tel:+971525942338"
                  className="text-gray-400 transition-colors hover:text-primary"
                >
                  +971 52 594 2338
                </a>
                <a
                  href="tel:+971526587709"
                  className="text-gray-400 transition-colors hover:text-primary"
                >
                  +971 52 658 7709
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail size={15} className="mt-[5px] shrink-0 text-primary" />
              <a
                href="mailto:info@elevatelabsmedia.ae"
                className="break-words text-gray-400 transition-colors hover:text-primary"
              >
                info@elevatelabsmedia.ae
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin size={15} className="mt-[5px] shrink-0 text-primary" />
              <address className="not-italic text-gray-400">
                Office 403, Falcon Tower
                <br />
                311 Hamdan Bin Mohammed St
                <br />
                Al Hisn &ndash; W2, Abu Dhabi, UAE
              </address>
            </li>
          </ul>
        </div>
      </div>

      {/* Legal bar — same container, so it lines up with the columns above */}
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-[13px] text-gray-500 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Elevate Labs. All rights reserved.</p>
        <div className="flex gap-7">
          <Link href="/privacy-policy" className="transition-colors hover:text-primary">
            Privacy Policy
          </Link>
          <Link href="/terms-of-service" className="transition-colors hover:text-primary">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
