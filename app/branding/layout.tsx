import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Branding Agency in Abu Dhabi | Brand Strategy & Identity | Elevate Labs",
  description:
    "Brand strategy, visual identity, rebranding and brand guidelines for businesses in Abu Dhabi and across the UAE — positioning first, design second.",
  keywords: [
    "branding agency Abu Dhabi",
    "brand identity design UAE",
    "rebranding Abu Dhabi",
    "brand strategy UAE",
    "logo design Abu Dhabi",
    "brand guidelines UAE",
  ],
  alternates: { canonical: "/branding" },
  openGraph: {
    title: "Branding Agency in Abu Dhabi | Brand Strategy & Identity | Elevate Labs",
    description:
      "Brand strategy, visual identity, rebranding and brand guidelines for businesses in Abu Dhabi and across the UAE — positioning first, design second.",
    url: "/branding",
    type: "website",
  },
};

export default function BrandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
