/**
 * LocalBusiness + Organization JSON-LD.
 * Feeds Google's local results and gives AI answer engines (ChatGPT, Google AI
 * Overviews) a clean, machine-readable record of who and where we are.
 */
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://elevatelabsmedia.ae/#organization",
    name: "Elevate Labs Media & Advertisement",
    alternateName: "Elevate Labs",
    url: "https://elevatelabsmedia.ae",
    logo: "https://elevatelabsmedia.ae/logo.png",
    image: "https://elevatelabsmedia.ae/og-image.png",
    description:
      "AI-integrated digital marketing and media agency in Abu Dhabi. Social media marketing, Google Ads and PPC, in-house content production, web and app development, SEO and AI search, branding and strategy.",
    email: "info@elevatelabsmedia.ae",
    telephone: "+971525942338",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Office 403, Falcon Tower, 311 Hamdan Bin Mohammed Street",
      addressLocality: "Al Hisn - W2, Abu Dhabi",
      addressRegion: "Abu Dhabi",
      addressCountry: "AE",
    },
    areaServed: [
      { "@type": "City", name: "Abu Dhabi" },
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    sameAs: [
      "https://www.instagram.com/elevatelabsmedia",
      "https://www.linkedin.com/company/elevate-labs-media",
      "https://www.facebook.com/share/1butHop65C/?mibextid=wwXIfr",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital marketing services",
      itemListElement: [
        "Social Media Marketing",
        "PPC and Google Ads",
        "Content Production",
        "Web and App Development",
        "SEO and AI Search Optimisation",
        "Branding and Strategy",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
