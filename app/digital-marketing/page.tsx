"use client";

import { motion, Variants } from "framer-motion";
import Footer from "@/components/Footer";

const services = [
  {
    title: "Social Media Marketing",
    description:
      "Engage your audience and grow your brand with platform-specific strategies and creative content.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Improve your website's visibility and rank higher on search engines to attract organic traffic.",
  },
  {
    title: "Pay-Per-Click Advertising",
    description:
      "Drive immediate results with targeted, data-backed ad campaigns across Google and social platforms.",
  },
  {
    title: "Email Marketing",
    description:
      "Stay connected with your audience through personalized, high-conversion email campaigns.",
  },
  {
    title: "Analytics & Reporting",
    description:
      "Make smarter decisions with real-time performance tracking and actionable insights.",
  },
  {
    title: "Google Ads",
    description:
      "Reach your ideal customers on Google with targeted ad campaigns designed to maximize ROI and drive real-time results.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(12px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function DigitalMarketingPage() {
  return (
    <>
      <main className="bg-background text-white min-h-screen pt-24 pb-20 relative z-10 overflow-hidden">
        {/* Decorative Background Element */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-full max-w-4xl h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(171,221,55,0.15)_0%,_transparent_70%)] rounded-full -z-10 pointer-events-none" />

        <section className="relative px-6 md:px-12 py-20 md:py-32 z-10 flex flex-col items-center justify-center min-h-[50vh]">
          <div className="max-w-5xl mx-auto text-center">
            <motion.h1
              variants={headingVariants}
              initial="hidden"
              animate="visible"
              className="text-3xl sm:text-4xl md:text-5.5xl lg:text-6.5xl font-medium mb-8 tracking-tighter leading-tight"
            >
              Digital <span className="text-primary font-normal italic">Marketing</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal"
            >
              We help brands grow online through strategic, results-driven
              digital campaigns.
            </motion.p>
          </div>
        </section>

        <section className="px-6 md:px-12 pb-20 md:pb-32 bg-background border-t border-white/10 pt-20">
          <div className="max-w-5xl mx-auto">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
            >
              {services.map((service, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group p-8 md:p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-primary/30 transition-all duration-300 relative overflow-hidden"
                >
                  <h3 className="text-lg md:text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed font-normal">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
