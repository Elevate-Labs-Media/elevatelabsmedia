import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import LenisScroll from "@/components/LenisScroll";
import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppButton from "@/components/WhatsAppButton";
import StructuredData from "@/components/StructuredData";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Carries every label, counter and HUD element — the instrument-panel voice
const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elevatelabsmedia.ae"),
  title: "Elevate Labs Media | Digital Marketing & Advertising Agency in Abu Dhabi",
  description:
    "Elevate Labs is a digital marketing agency in Abu Dhabi. Social media marketing, video production, SEO, Google Ads, website development and custom business software — all produced in-house.",
  keywords: [
    "digital marketing agency Abu Dhabi",
    "best digital marketing agency in Abu Dhabi",
    "social media marketing Abu Dhabi",
    "video production Abu Dhabi",
    "SEO agency Abu Dhabi",
    "Google Ads agency Abu Dhabi",
    "PPC agency Abu Dhabi",
    "website development Abu Dhabi",
    "custom software development Abu Dhabi",
    "advertising agency Abu Dhabi",
    "creative agency Abu Dhabi",
    "marketing agency UAE",
    "Elevate Labs Media",
  ],
  authors: [{ name: "Elevate Labs Media Team" }],
  creator: "Elevate Labs Media",
  publisher: "Elevate Labs Media",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Elevate Labs Media",
    description:
      "Leading digital marketing & advertising agency in Abu Dhabi helping brands scale.",
    url: "https://www.elevatelabsmedia.ae",
    siteName: "Elevate Labs Media",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Elevate Labs Media - Best Digital Marketing Agency in UAE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elevate Labs Media | Digital Marketing & Advertising Agency in Abu Dhabi",
    description:
      "Leading digital marketing & advertising agency in Abu Dhabi helping brands scale.",
    images: ["/og-image.png"],
    creator: "@elevatelabsmedia",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/icon0.svg", type: "image/svg+xml" },
      { url: "/favicon/icon1.png", type: "image/png", sizes: "96x96" },
    ],
    apple: "/favicon/apple-icon.png",
  },
  manifest: "/favicon/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#111111" />
        <StructuredData />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${spaceMono.variable} antialiased bg-background text-foreground`}
      >
        <CustomCursor />
        <Navigation />
        <LenisScroll>{children}</LenisScroll>
        <WhatsAppButton />
      </body>
    </html>
  );
}
