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
                 bg-[#25D366] text-white shadow-[0_4px_14px_rgba(0,0,0,0.35)]
                 transition-transform duration-300 hover:scale-110
                 sm:bottom-20 sm:right-10"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="h-8 w-8" />
    </a>
  );
}
