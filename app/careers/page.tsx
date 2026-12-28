"use client";

import { motion, Variants } from "framer-motion";
import {
  Users,
  Target,
  Lightbulb,
  Rocket,
  Heart,
  Laptop,
  TrendingUp,
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  Send,
} from "lucide-react";
import Footer from "@/components/Footer";

const openPositions = [
  {
    title: "Social Media Manager",
    location: "Remote / Dubai",
    type: "Full Time",
    description:
      "Lead social strategies for high-growth brands. We're looking for a storyteller who understands trends, data, and community engagement.",
  },
  {
    title: "Graphic Designer",
    location: "Remote / Dubai",
    type: "Full Time",
    description:
      "Create stunning visual identities and digital assets. You should have a sharp eye for modern agency aesthetics and brand consistency.",
  },
  {
    title: "Digital Marketing Specialist",
    location: "Remote / Dubai",
    type: "Full Time",
    description:
      "Manage and optimize performance marketing campaigns. ROI-driven mindset and deep analytics knowledge required.",
  },
  {
    title: "Video Editor",
    location: "Remote / Dubai",
    type: "Full Time",
    description:
      "Produce cinematic content for social and web. Proficiency in Premiere Pro/After Effects and a flair for storytelling is key.",
  },
  {
    title: "Content Creator",
    location: "Remote / Dubai",
    type: "Full Time / Internship",
    description:
      "Produce engaging, platform-specific content. We need someone who lives and breathes digital culture and visual trends.",
  },
  {
    title: "Business Development Executive",
    location: "Dubai",
    type: "Full Time",
    description:
      "Drive growth by identifying new opportunities and building strategic partnerships with premium brands.",
  },
];

const benefits = [
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Creative Work Culture",
    desc: "A vibrant environment that celebrates innovation and bold ideas.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Growth Opportunities",
    desc: "Clear paths for career advancement and skill development.",
  },
  {
    icon: <Laptop className="w-6 h-6" />,
    title: "Flexible Environment",
    desc: "Work-life balance with remote-first and flexible options.",
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Professional Development",
    desc: "Access to courses, workshops, and industry-leading mentors.",
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Impactful Work",
    desc: "Shape the future of global brands through strategic media.",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Competitive Package",
    desc: "Rewards and benefits that reflect your expertise and impact.",
  },
];

const CareersPage = () => {
  const scrollVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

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

  return (
    <>
      <main className="bg-background text-white min-h-screen pt-20 pb-20 relative z-10 overflow-x-hidden">
        {/* 1. Hero Section */}
        <section className="relative px-6 md:px-10 py-8 md:py-32 overflow-hidden z-10 flex flex-col items-center justify-center">
          <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-full max-w-4xl h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(171,221,55,0.15)_0%,_transparent_70%)] rounded-full -z-10 pointer-events-none" />
          <div className="max-w-5xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium tracking-widest uppercase mb-8"
            >
              Careers at Elevate Labs
            </motion.span>
            <motion.h1
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15, delayChildren: 0.1 },
                },
              }}
              initial="hidden"
              animate="visible"
              className="text-xl sm:text-3xl md:text-4.5xl lg:text-6.25xl font-medium mb-6 md:mb-8 leading-[1.3] md:leading-[1.1] tracking-tighter flex flex-wrap justify-center gap-x-1.5 sm:gap-x-2 md:gap-x-4 max-w-5xl mx-auto px-4"
            >
              {[
                "Are you",
                "passionate",
                "about",
                "helping",
                "brands",
                "grow",
                "with",
                "creative",
                "strategies?",
              ].map((word, i) => (
                <motion.span
                  key={i}
                  variants={headingVariants}
                  className={`inline-block ${word.toLowerCase() === "passionate" ? "text-primary font-normal italic" : ""}`}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.3,
              }}
              className="text-sm sm:text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed font-normal"
            >
              Join us in becoming a changemaker for brands.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.5,
              }}
            >
              <a
                href="#open-positions"
                className="px-6 py-4 md:px-10 md:py-5 bg-primary text-black font-semibold rounded-full hover:scale-105 transition-all duration-300 shadow-xl shadow-primary/20 inline-flex items-center gap-2 md:gap-3 text-sm md:text-base"
              >
                View Open Positions
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </section>
        {/* 2. Why Work With Us */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="px-6 md:px-10 py-20 md:py-32 bg-black border-y border-white/10"
        >
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.h2
                  variants={headingVariants}
                  className="text-xl sm:text-2.5xl md:text-3.5xl font-medium mb-6 md:mb-8 leading-tight tracking-tighter"
                >
                  Digital Marketing Jobs <br />
                  <span className="text-primary text-base sm:text-lg md:text-2.5xl leading-tight inline-block font-normal">
                    Where Creativity Meets Performance
                  </span>
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[
                    {
                      icon: <Lightbulb />,
                      title: "Creative Workspace",
                      text: "Work in an environment where bold ideas are actually heard.",
                    },
                    {
                      icon: <TrendingUp />,
                      title: "Growth & Learning",
                      text: "We invest in your skills and provide paths for advancement.",
                    },
                    {
                      icon: <Users />,
                      title: "Collaborative Team",
                      text: "Sync with a team of innovators and master your craft.",
                    },
                    {
                      icon: <Rocket />,
                      title: "Exciting Projects",
                      text: "Shape narratives for some of the world's most exciting brands.",
                    },
                  ].map((item, i) => (
                    <div key={i} className="space-y-3">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        {item.icon}
                      </div>
                      <h3 className="text-base md:text-lg font-medium">{item.title}</h3>
                      <p className="text-gray-400 text-xs sm:text-sm md:text-base font-normal">{item.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.2,
                }}
                className="relative rounded-3xl overflow-hidden shadow-2xl h-[300px] md:h-[500px]"
              >
                <img
                  src="/CarrerPage.webp"
                  alt="Collaborative and innovative team"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </motion.div>
            </div>
          </div>
        </motion.section>
        {/* 3. Life at Elevate Labs */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="px-4 md:px-10 pt-20 pb-10 md:pt-32 md:pb-16 text-center bg-black"
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              variants={scrollVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.h2
                variants={headingVariants}
                className="text-2.5xl md:text-3.5xl font-medium mb-6 md:mb-10 tracking-tighter"
              >
                Life at
                <span className="text-primary font-normal"> Elevate Labs</span>
              </motion.h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed italic font-normal">
                &quot;We believe that the best work happens when creativity,
                technical precision, and passion collide. At Elevate Labs, we&apos;re
                not just a team; we&apos;re a collective of storytellers and
                strategists dedicated to redefining what&apos;s possible in the
                digital space. Our culture is built on trust, experimentation,
                and a relentless pursuit of excellence.&quot;
              </p>
            </motion.div>
          </div>
        </motion.section>
        {/* 4. Open Positions */}
        <motion.section
          id="open-positions"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="px-4 md:px-10 pt-10 pb-20 md:pt-16 md:pb-20 bg-background"
        >
          <div className="max-w-5xl mx-auto">
            <motion.div
              variants={scrollVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="mb-12 md:mb-16"
            >
              <motion.h2
                variants={headingVariants}
                className="text-2.5xl md:text-3.5xl font-medium mb-4 tracking-tighter"
              >
                Join Our Team
              </motion.h2>
              <motion.p variants={itemVariants} className="text-gray-400 text-sm md:text-base font-normal">
                Current opportunities to elevate your career.
              </motion.p>
            </motion.div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {openPositions.map((job, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-6 h-6 text-primary -rotate-45" />
                  </div>
                  <div className="flex gap-4 mb-6 text-xs font-medium uppercase tracking-widest text-primary">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {job.type}
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-medium mb-4 group-hover:text-primary transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base mb-8 leading-relaxed font-normal">
                    {job.description}
                  </p>
                  <a
                    href={`mailto:elevatelabsmedia@gmail.com?subject=Application for ${encodeURIComponent(job.title)}`}
                    className="w-full py-4 rounded-xl border border-white/10 group-hover:bg-primary group-hover:text-black font-semibold transition-all text-center block"
                  >
                    Apply Now
                  </a>
                </motion.div>
              ))}
            </motion.div>

            {/* Send Your CV (Important Pro Tip) */}
            <motion.div
              variants={scrollVariants}
              initial="hidden"
              whileInView="visible"
              className="mt-12 md:mt-16 p-6 md:p-10 rounded-3xl border border-primary/20 bg-primary/5 text-center"
            >
              <motion.h3
                variants={headingVariants}
                className="text-lg md:text-xl font-semibold mb-4"
              >
                Don&apos;t see a role that fits you?
              </motion.h3>
              <motion.p
                variants={itemVariants}
                className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto mb-8 font-normal"
              >
                We&apos;re always looking for talented creatives, marketers,
                designers, and innovators. Send us your CV and we&apos;ll get in
                touch when an opportunity arises.
              </motion.p>
              <a
                href="mailto:elevatelabsmedia@gmail.com?subject=Talent Pool Application"
                className="text-primary font-medium hover:underline inline-flex items-center gap-2"
              >
                Send Us Your CV <ArrowRight size={16} />
              </a>
            </motion.div>
          </div>
        </motion.section>
        {/* 5. Benefits */}
        <section className="px-4 md:px-10 py-20 md:py-32 bg-black">
          <div className="max-w-5xl mx-auto">
            <motion.div
              variants={scrollVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="text-center mb-12 md:mb-16"
            >
              <motion.h2
                variants={headingVariants}
                className="text-2.5xl md:text-3.5xl font-medium mb-4 tracking-tighter"
              >
                Why Build Your Career with Elevate Labs?
              </motion.h2>
              <motion.p variants={itemVariants} className="text-gray-400 text-sm md:text-base font-normal">
                Discover the benefits of joining our world-class digital
                marketing agency.
              </motion.p>
            </motion.div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="flex gap-6 p-6"
                >
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-medium mb-2">{benefit.title}</h3>
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed font-normal">
                      {benefit.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
        {/* 6. Application CTA */}
        <section className="px-4 md:px-10 py-20 md:py-32">
          <div className="max-w-3xl mx-auto">
            <motion.div
              variants={scrollVariants}
              initial="hidden"
              whileInView="visible"
              className="p-8 md:p-16 rounded-[40px] border border-white/10 bg-white/5 relative text-center"
            >
              <motion.h2
                variants={headingVariants}
                className="text-2xl md:text-3xl font-medium mb-4 tracking-tighter"
              >
                Ready to Join the Team?
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-gray-400 mb-8 md:mb-10 max-w-xl mx-auto text-xs sm:text-sm md:text-lg font-normal"
              >
                We&apos;re always excited to meet talented individuals. Send your CV
                and a brief introduction to our team.
              </motion.p>

              <a
                href="mailto:elevatelabsmedia@gmail.com"
                className="inline-flex w-full sm:w-auto py-4 px-4 md:py-5 md:px-10 bg-primary text-black font-semibold rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/20 items-center justify-center gap-2 md:gap-3 text-sm md:text-base break-words"
              >
                careers@elevatelabsmedia.ae
                <Send size={20} className="shrink-0" />
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default CareersPage;
