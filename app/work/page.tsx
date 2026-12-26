import type { Metadata } from "next";
import Work from "@/components/Work";
import CTABand from "@/components/CTABand";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Our Work | Campaigns, Content & Websites in Abu Dhabi",
  description:
    "Selected work from Elevate Labs in Abu Dhabi — social campaigns, product and brand photography, video production, and websites built in-house.",
  keywords: [
    "marketing portfolio Abu Dhabi",
    "creative work Abu Dhabi",
    "advertising portfolio UAE",
    "video production portfolio Abu Dhabi",
  ],
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#111111] pt-32">
      <Work />
      <CTABand />
      <Footer />
    </main>
  );
}
