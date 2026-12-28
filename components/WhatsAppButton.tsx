"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = "+971526587709";
  const message =
    "Hello, I found your website and would like to know how your team can help us.";
  const formattedNumber = phoneNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-6 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full
                 border border-white/10 bg-[#0d0d0d]/80 text-white/70 backdrop-blur-md
                 transition-colors duration-300 hover:border-primary/40 hover:text-primary
                 sm:bottom-8 sm:right-8 sm:h-12 sm:w-12"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
    </a>
  );
}
