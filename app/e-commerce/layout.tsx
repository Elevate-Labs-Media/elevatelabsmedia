import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web & App Development in Abu Dhabi | Elevate Labs",
  description:
    "Fast, modern websites, e-commerce stores and mobile apps built on current technology — not a recycled template — and wired to generate leads around the clock.",
  keywords: [
    "web development Abu Dhabi",
    "website design Abu Dhabi",
    "e-commerce development UAE",
    "mobile app development Abu Dhabi",
    "custom website UAE",
    "Next.js development UAE",
  ],
  alternates: { canonical: "/e-commerce" },
  openGraph: {
    title: "Web & App Development in Abu Dhabi | Elevate Labs",
    description:
      "Fast, modern websites, e-commerce stores and mobile apps built on current technology — not a recycled template — and wired to generate leads around the clock.",
    url: "/e-commerce",
    type: "website",
  },
};

export default function WebDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
