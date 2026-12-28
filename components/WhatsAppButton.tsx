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
      className="fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full
                 bg-primary text-black shadow-[0_4px_18px_rgba(166,198,58,0.28)]
                 transition-transform duration-300 hover:scale-110
                 sm:bottom-20 sm:right-10"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="h-8 w-8" />
    </a>
  );
}
