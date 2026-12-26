import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video Production & Photography in Abu Dhabi | Elevate Labs",
  description:
    "In-house photography, video production and editing in Abu Dhabi. Commercial shoots, brand films, reels and campaign creative, planned and delivered by one team.",
  keywords: [
    "video production Abu Dhabi",
    "photography Abu Dhabi",
    "media production company Abu Dhabi",
    "commercial photography UAE",
    "corporate video UAE",
    "reels production Abu Dhabi",
  ],
  alternates: { canonical: "/media-production" },
  openGraph: {
    title: "Video Production & Photography in Abu Dhabi | Elevate Labs",
    description:
      "In-house photography, video production and editing in Abu Dhabi. Commercial shoots, brand films, reels and campaign creative, planned and delivered by one team.",
    url: "/media-production",
    type: "website",
  },
};

export default function MediaProductionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
