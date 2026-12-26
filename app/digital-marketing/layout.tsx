import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Marketing & Social Media Agency in Abu Dhabi | Elevate Labs",
  description:
    "Social media marketing, Google Ads and PPC managed in-house from Abu Dhabi. Content calendars, paid campaigns and monthly reporting that shows what the spend returned.",
  keywords: [
    "digital marketing agency Abu Dhabi",
    "social media marketing Abu Dhabi",
    "Google Ads agency Abu Dhabi",
    "PPC agency UAE",
    "social media management UAE",
    "performance marketing Abu Dhabi",
  ],
  alternates: { canonical: "/digital-marketing" },
  openGraph: {
    title: "Digital Marketing & Social Media Agency in Abu Dhabi | Elevate Labs",
    description:
      "Social media marketing, Google Ads and PPC managed in-house from Abu Dhabi. Content calendars, paid campaigns and monthly reporting that shows what the spend returned.",
    url: "/digital-marketing",
    type: "website",
  },
};

export default function DigitalMarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
