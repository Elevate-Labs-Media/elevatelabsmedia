export type Service = {
  slug: string;
  no: string;
  title: string;
  navTitle: string;
  tagline: string;
  /** Used in <h1> on the service page */
  heading: string;
  headingAccent: string;
  intro: string;
  /** Primary local keyword for metadata */
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  deliverables: { title: string; body: string }[];
  outcomes: string[];
  images: [string, string, string];
};

export const SERVICES: Service[] = [
  {
    slug: "social-media-marketing",
    no: "01",
    title: "Social Media Marketing",
    navTitle: "Social Media Marketing",
    tagline: "Presence that sells, not just posts",
    heading: "Social media that earns",
    headingAccent: "attention and enquiries.",
    intro:
      "Most Abu Dhabi businesses post consistently and still hear nothing back. The problem is rarely frequency — it is that the content was never built around what the customer is actually deciding. We plan, shoot and publish around that decision.",
    metaTitle: "Social Media Marketing Agency in Abu Dhabi",
    metaDescription:
      "Social media marketing in Abu Dhabi — strategy, content calendars, in-house photo and video, community management and paid social across Instagram, TikTok and LinkedIn.",
    keywords: [
      "social media marketing Abu Dhabi",
      "social media agency Abu Dhabi",
      "Instagram marketing UAE",
      "TikTok marketing Abu Dhabi",
      "social media management UAE",
      "content calendar Abu Dhabi",
    ],
    deliverables: [
      { title: "Channel strategy", body: "Which platforms deserve your budget and which are quietly wasting it." },
      { title: "Monthly content calendar", body: "Planned a month ahead, approved by you, never scrambled together the night before." },
      { title: "In-house shoots", body: "Photo and video produced by our own team, not stock and not outsourced." },
      { title: "Community management", body: "Comments, DMs and enquiries answered while the interest is still warm." },
      { title: "Paid social", body: "Meta, TikTok and LinkedIn campaigns run against a defined cost per enquiry." },
      { title: "Monthly reporting", body: "Reach, engagement and — the part that matters — how many enquiries it produced." },
    ],
    outcomes: [
      "A feed that looks like the brand you want to be",
      "A predictable flow of enquiries, not random spikes",
      "One team handling strategy, shoot and publishing",
    ],
    images: [
      "/images/work/m1.webp",
      "/images/work/m2.webp",
      "/images/work/m3.webp",
    ],
  },
  {
    slug: "video-production",
    no: "02",
    title: "Creative & Video Production",
    navTitle: "Creative & Video",
    tagline: "Shot, edited and delivered in-house",
    heading: "Creative made in our",
    headingAccent: "own studio.",
    intro:
      "Agencies in this market usually sell you creative and then hire a freelance crew to make it. We own the cameras, the lights and the edit suite. That means tighter turnaround, consistent quality, and no awkward middle layer between the idea and the footage.",
    metaTitle: "Video Production & Creative Agency in Abu Dhabi",
    metaDescription:
      "In-house video production and photography in Abu Dhabi — brand films, commercials, reels, product shoots and campaign creative, planned and edited by one team.",
    keywords: [
      "video production Abu Dhabi",
      "video production company UAE",
      "photography Abu Dhabi",
      "commercial video Abu Dhabi",
      "reels production UAE",
      "creative agency Abu Dhabi",
    ],
    deliverables: [
      { title: "Brand films", body: "The piece that explains who you are, made to still look current in three years." },
      { title: "Commercials & ads", body: "Built for paid distribution, cut to the formats each platform actually rewards." },
      { title: "Reels & short form", body: "High-volume vertical content produced in batches, not one painful clip at a time." },
      { title: "Product & food photography", body: "Studio or on-location, lit properly, retouched in-house." },
      { title: "Event coverage", body: "Launches, conferences and activations, delivered fast enough to still be relevant." },
      { title: "Motion graphics", body: "Titles, explainers and animated identity work that matches the brand system." },
    ],
    outcomes: [
      "A library of content instead of a single hero video",
      "Faster turnaround because nothing is subcontracted",
      "Consistent look across every channel you publish on",
    ],
    images: [
      "/images/work/a1.webp",
      "/images/work/a2.webp",
      "/images/work/a3.webp",
    ],
  },
  {
    slug: "seo",
    no: "03",
    title: "SEO & AI Search",
    navTitle: "SEO & AI Search",
    tagline: "Found on Google, cited by AI",
    heading: "Be the answer when",
    headingAccent: "someone searches.",
    intro:
      "Search has split in two. People still type into Google, but a growing number now ask ChatGPT and AI Overviews instead — and those answers cite a different, smaller set of sources. We work on both, because ranking on one and being invisible on the other is now a real risk.",
    metaTitle: "SEO Agency in Abu Dhabi | Google & AI Search Visibility",
    metaDescription:
      "SEO services in Abu Dhabi — technical SEO, local search, content and AI search optimisation so your business is found on Google and cited by AI answer engines.",
    keywords: [
      "SEO agency Abu Dhabi",
      "SEO services Abu Dhabi",
      "local SEO Abu Dhabi",
      "technical SEO UAE",
      "AI search optimisation UAE",
      "generative engine optimisation GEO UAE",
    ],
    deliverables: [
      { title: "Technical audit", body: "Speed, crawlability, structure and the errors quietly capping your rankings." },
      { title: "Local SEO", body: "Google Business Profile, map pack visibility and consistent Abu Dhabi listings." },
      { title: "Keyword & intent research", body: "What your buyers actually type, not what sounds impressive in a report." },
      { title: "Content built to rank", body: "Pages written to answer a real question properly, not to hit a word count." },
      { title: "AI search readiness", body: "Structured data and source-quality work so AI engines can cite you cleanly." },
      { title: "Monthly tracking", body: "Positions, traffic and enquiries, with what we changed and why." },
    ],
    outcomes: [
      "Visibility that compounds instead of stopping when ad spend stops",
      "Presence inside AI answers, where competitors are not yet looking",
      "A site that is technically sound, not just decorated",
    ],
    images: [
      "/images/work/i2.webp",
      "/images/work/i3.webp",
      "/images/work/k2.webp",
    ],
  },
  {
    slug: "google-ads",
    no: "04",
    title: "Google Ads & PPC",
    navTitle: "Google Ads & PPC",
    tagline: "Spend that is accountable to a number",
    heading: "Paid campaigns judged on",
    headingAccent: "enquiries, not clicks.",
    intro:
      "Clicks are easy to buy and easy to report. We set the campaign up against a cost per enquiry you agree before we start, then cut what misses it. Ad spend stays in your account and on your card — we never hold a client's media budget.",
    metaTitle: "Google Ads & PPC Agency in Abu Dhabi",
    metaDescription:
      "Google Ads and PPC management in Abu Dhabi — search, performance max, remarketing and landing pages, managed against an agreed cost per enquiry.",
    keywords: [
      "Google Ads agency Abu Dhabi",
      "PPC agency Abu Dhabi",
      "Google Ads management UAE",
      "pay per click Abu Dhabi",
      "performance marketing Abu Dhabi",
      "lead generation UAE",
    ],
    deliverables: [
      { title: "Account build or rescue", body: "A clean structure, or a forensic clean-up of the account you already have." },
      { title: "Search & Performance Max", body: "Campaigns matched to how people in this market actually search." },
      { title: "Landing pages", body: "Built by our own developers, because sending paid traffic to a weak page wastes it." },
      { title: "Conversion tracking", body: "Wired properly from day one so no campaign is ever running blind." },
      { title: "Remarketing", body: "Bringing back the majority who leave without enquiring the first time." },
      { title: "Budget reviews", body: "Monthly reallocation toward whatever is actually producing enquiries." },
    ],
    outcomes: [
      "A known cost per enquiry instead of a vague ROAS claim",
      "Media budget that stays under your control",
      "Landing pages and ads built by the same team",
    ],
    images: [
      "/images/work/p1.webp",
      "/images/work/p2.webp",
      "/images/work/p3.webp",
    ],
  },
  {
    slug: "web-development",
    no: "05",
    title: "Website Development",
    navTitle: "Website Development",
    tagline: "Fast, modern, built to convert",
    heading: "Websites that load fast",
    headingAccent: "and bring in work.",
    intro:
      "A site that looks perfect and generates nothing is not an asset. We build on current technology rather than a recycled template, wire SEO in from the start, and design the page around the enquiry you want it to produce.",
    metaTitle: "Website Development Company in Abu Dhabi",
    metaDescription:
      "Website development in Abu Dhabi — fast, modern, SEO-ready websites and e-commerce stores built on current technology, not recycled templates.",
    keywords: [
      "website development Abu Dhabi",
      "web design Abu Dhabi",
      "website company UAE",
      "e-commerce development Abu Dhabi",
      "Next.js development UAE",
      "corporate website Abu Dhabi",
    ],
    deliverables: [
      { title: "Corporate websites", body: "Positioning, structure and copy, not just a theme with your logo dropped in." },
      { title: "E-commerce", body: "Stores built around checkout completion, stock reality and repeat purchase." },
      { title: "Landing pages", body: "Single-purpose pages for campaigns, built to be tested and iterated." },
      { title: "Performance engineering", body: "Core Web Vitals treated as a requirement, not an afterthought." },
      { title: "SEO foundations", body: "Structured data, metadata and clean architecture from the first commit." },
      { title: "Care & support", body: "Hosting, updates and fixes, so the site does not quietly rot." },
    ],
    outcomes: [
      "A site measurably faster than the one you have",
      "Built to be found, not just to be looked at",
      "Owned by you, on technology any developer can pick up",
    ],
    images: [
      "/images/work/k1.webp",
      "/images/work/brand-promotion-eyewear.webp",
      "/images/work/v1.webp",
    ],
  },
  {
    slug: "software-development",
    no: "06",
    title: "Business & Custom Software",
    navTitle: "Custom Software",
    tagline: "Tools built around how you work",
    heading: "Software shaped to your",
    headingAccent: "business, not the reverse.",
    intro:
      "Most businesses end up bending their process around whatever subscription tool they bought. When the process is the thing that makes you money, it is worth building the tool around it instead — a CRM that matches your real pipeline, a dashboard that shows the numbers you actually run on.",
    metaTitle: "Custom Software & Business Application Development in Abu Dhabi",
    metaDescription:
      "Custom software development in Abu Dhabi — bespoke CRMs, internal dashboards, booking and inventory systems, and workflow automation built around your operation.",
    keywords: [
      "custom software development Abu Dhabi",
      "business software UAE",
      "CRM development Abu Dhabi",
      "web application development UAE",
      "software company Abu Dhabi",
      "workflow automation UAE",
    ],
    deliverables: [
      { title: "Custom CRM", body: "Lead capture, pipeline stages and follow-up built to match how your team actually sells." },
      { title: "Internal dashboards", body: "One screen showing the numbers you currently chase across four systems." },
      { title: "Booking & inventory systems", body: "Operational tools for businesses whose day runs on scheduling or stock." },
      { title: "Workflow automation", body: "The repetitive admin that eats hours, handed to software instead of staff." },
      { title: "Integrations", body: "Connecting the tools you already pay for so data stops being re-typed." },
      { title: "Ongoing development", body: "The system keeps changing as the business does. We stay on it." },
    ],
    outcomes: [
      "A tool your team uses daily instead of works around",
      "Hours of manual admin removed from the week",
      "Software you own outright, with no per-seat creep",
    ],
    images: [
      "/images/work/aj4.webp",
      "/images/work/premium-eyewear.webp",
      "/images/work/i3.webp",
    ],
  },
];

export const getService = (slug: string) =>
  SERVICES.find((s) => s.slug === slug);
