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
          <h1 className="t-display max-w-4xl text-white">
            What is actually working
            <span className="text-primary"> in UAE marketing.</span>
          </h1>
          <p className="t-lead mt-9 max-w-2xl text-muted">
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
              className="group relative block border-y border-[var(--color-line)] py-12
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
          <div className="rule">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-12 items-baseline gap-x-6 gap-y-3 border-b border-[var(--color-line)] py-9
                           focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="t-label col-span-12 text-faint lg:col-span-2">
                  {post.date}
                </span>
                <span className="col-span-12 lg:col-span-6">
                  <span className="block text-[1.3rem] font-semibold leading-tight tracking-tight text-white transition-transform duration-400 group-hover:translate-x-2 sm:text-[1.7rem]">
                    {post.title}
                  </span>
                  <span className="t-label mt-3 block text-primary">{post.category}</span>
                </span>
                <span className="t-body-sm col-span-12 text-muted lg:col-span-3">
                  {post.description}
                </span>
                <ArrowUpRight className="col-span-12 h-5 w-5 text-faint transition-all duration-400 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary lg:col-span-1 lg:justify-self-end" strokeWidth={1.3} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
