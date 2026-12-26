import type { Metadata } from "next";
import FAQ from "@/components/FAQ";
import CTABand from "@/components/CTABand";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "FAQ | Digital Marketing Agency in Abu Dhabi | Elevate Labs",
  description:
    "Answers to common questions about working with Elevate Labs — our 5-day free trial, in-house production, pricing approach and how projects run.",
  keywords: [
    "digital marketing agency FAQ Abu Dhabi",
    "marketing agency questions UAE",
    "Elevate Labs FAQ",
  ],
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#111111] pt-32">
      <FAQ />
      <CTABand />
      <Footer />
    </main>
  );
}
