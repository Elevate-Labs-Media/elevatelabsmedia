import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Creative & Graphic Design Agency in Abu Dhabi | Elevate Labs",
  description:
    "Graphic design, motion graphics, packaging and campaign creative produced in-house in Abu Dhabi for brands that need work which actually looks the part.",
  keywords: [
    "graphic design Abu Dhabi",
    "creative agency Abu Dhabi",
    "motion graphics UAE",
    "packaging design Abu Dhabi",
    "company profile design UAE",
    "campaign creative Abu Dhabi",
  ],
  alternates: { canonical: "/creative-design" },
  openGraph: {
    title: "Creative & Graphic Design Agency in Abu Dhabi | Elevate Labs",
    description:
      "Graphic design, motion graphics, packaging and campaign creative produced in-house in Abu Dhabi for brands that need work which actually looks the part.",
    url: "/creative-design",
    type: "website",
  },
};

export default function CreativeDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
