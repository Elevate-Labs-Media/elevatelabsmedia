"use client";

import { motion, Variants } from "framer-motion";
import Footer from "@/components/Footer";

const services = [
  {
    title: "Brand Strategy",
    description:
      "Define your brand's purpose, positioning, and voice to guide all communication and design efforts.",
  },
  {
    title: "Rebranding",
    description:
      "Refresh and evolve your brand to stay relevant and aligned with your business growth.",
  },
  {
    title: "Visual Identity Design",
    description:
      "Create cohesive visuals—logos, color palettes, and typography—that reflect your brand's personality.",
  },
  {
    title: "Brand Messaging",
    description:
      "Craft compelling taglines, tone of voice, and storytelling that resonates with your audience.",
  },
  {
    title: "Brand Guidelines",
    description:
      "Ensure consistency across all touchpoints with a clear, easy-to-follow brand style guide.",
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

export default function BrandingPage() {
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
              <span className="text-primary font-normal italic">Branding</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal"
            >
              We craft distinctive brand identities that communicate your
              vision, connect with your audience, and leave a lasting
              impression.
              <br className="hidden md:block" />
              Logo design, identity systems, and brand storytelling to create
              strong, memorable brands.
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
