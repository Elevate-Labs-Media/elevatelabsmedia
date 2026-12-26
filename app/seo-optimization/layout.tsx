import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO Agency in Abu Dhabi | Google & AI Search Visibility | Elevate Labs",
  description:
    "Technical SEO, local Abu Dhabi search and AI search optimisation so your business is found on Google and cited by AI answer engines like ChatGPT.",
  keywords: [
    "SEO agency Abu Dhabi",
    "SEO services UAE",
    "local SEO Abu Dhabi",
    "technical SEO UAE",
    "AI search optimisation UAE",
    "generative engine optimisation GEO",
  ],
  alternates: { canonical: "/seo-optimization" },
  openGraph: {
    title: "SEO Agency in Abu Dhabi | Google & AI Search Visibility | Elevate Labs",
    description:
      "Technical SEO, local Abu Dhabi search and AI search optimisation so your business is found on Google and cited by AI answer engines like ChatGPT.",
    url: "/seo-optimization",
    type: "website",
  },
};

export default function SeoOptimizationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
