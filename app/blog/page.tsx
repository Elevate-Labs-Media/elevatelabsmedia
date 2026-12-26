import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/lib/blogs";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Insights & Blog | Digital Marketing in Abu Dhabi | Elevate Labs",
  description:
    "Practical guidance on digital marketing, SEO, AI search, advertising rules and content production for businesses in Abu Dhabi and across the UAE.",
  keywords: [
    "digital marketing blog UAE",
    "marketing insights Abu Dhabi",
    "SEO tips UAE",
    "AI search visibility UAE",
    "UAE advertising rules",
    "social media marketing Abu Dhabi",
  ],
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Insights & Blog | Elevate Labs, Abu Dhabi",
    description:
      "Practical guidance on marketing, SEO and AI search for UAE businesses.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogIndexPage() {
  const [featured, ...rest] = blogs;

  return (
    <main className="relative min-h-screen bg-[#111111]">
      {/* Header */}
      <section className="relative overflow-hidden px-6 pb-14 pt-36 md:px-10 md:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[min(820px,92vw)] -translate-x-1/2 rounded-full bg-primary/[0.08] blur-[140px]"
        />
        <div className="relative mx-auto max-w-6xl">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gray-500">
            <span className="h-px w-8 bg-primary/70" />
            Insights
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            What is actually working
            <span className="text-primary"> in UAE marketing.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
            Rule changes, platform shifts and the tactics we are seeing work for
            Abu Dhabi businesses right now. Written by the team doing the work.
          </p>
        </div>
      </section>

      {/* Featured */}
      {featured && (
        <section className="px-6 pb-4 md:px-10">
          <div className="mx-auto max-w-6xl">
            <Link
              href={`/blog/${featured.slug}`}
              className="group relative block overflow-hidden rounded-3xl border border-white/[0.08]
                         bg-white/[0.02] p-8 transition-all duration-400
                         hover:border-primary/35 hover:bg-white/[0.04] sm:p-12
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/0
                           blur-3xl transition-all duration-500 group-hover:bg-primary/[0.14]"
              />
              <div className="relative flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
                <span className="rounded-full bg-primary px-3 py-1 font-bold text-black">
                  Featured
                </span>
                <span className="text-primary/90">{featured.category}</span>
                <span className="text-gray-600">{featured.date}</span>
              </div>
              <h2 className="relative mt-6 max-w-3xl text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
                {featured.title}
              </h2>
              <p className="relative mt-4 max-w-2xl text-[15px] leading-relaxed text-gray-400">
                {featured.description}
              </p>
              <span className="relative mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                Read the article
                <ArrowUpRight className="h-4 w-4 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* Grid */}
      <section className="px-6 py-14 md:px-10 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08]
                           bg-white/[0.02] p-7 transition-all duration-400
                           hover:-translate-y-1 hover:border-primary/35 hover:bg-white/[0.045]
                           focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="flex items-center gap-2.5 text-[10.5px] uppercase tracking-[0.18em]">
                  <span className="text-primary/90">{post.category}</span>
                  <span className="h-1 w-1 rounded-full bg-gray-700" />
                  <span className="text-gray-600">{post.date}</span>
                </div>
                <h2 className="mt-5 text-lg font-bold leading-snug text-white">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-gray-400">
                  {post.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-white">
                  Read more
                  <ArrowUpRight className="h-4 w-4 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
