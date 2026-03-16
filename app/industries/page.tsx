"use client";


import { motion } from "framer-motion";
import Link from "next/link";
import { Reveal } from "@/app/components/Reveal";
import {
  FaStore, FaHospital, FaGraduationCap, FaHome, FaUtensils,
  FaDumbbell, FaHotel, FaCar, FaBriefcase, FaLaptopCode,
  FaHeart, FaTshirt, FaArrowRight, FaCheckCircle
} from "react-icons/fa";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import BackgroundGlow from "../components/BackgroundGlow";


const industries = [
  {
    icon: <FaStore />,
    title: "Retail & E-Commerce",
    desc: "From boutique shops to large-scale stores, we craft online shopping experiences that convert browsers into loyal buyers.",
    tags: ["SEO", "Web Dev", "Ads"],
  },
  {
    icon: <FaHospital />,
    title: "Healthcare & Wellness",
    desc: "Trust-building digital strategies for clinics, hospitals, and wellness brands — HIPAA-conscious and patient-focused.",
    tags: ["Branding", "Local SEO", "Content"],
  },
  {
    icon: <FaGraduationCap />,
    title: "Education & EdTech",
    desc: "Engage students and parents with powerful platforms, course landing pages, and lead generation campaigns.",
    tags: ["Web Dev", "App Dev", "Ads"],
  },
  {
    icon: <FaHome />,
    title: "Real Estate",
    desc: "High-converting property portals, virtual tour integrations, and geo-targeted ad campaigns that drive qualified leads.",
    tags: ["Web Dev", "SEO", "Google Ads"],
  },
  {
    icon: <FaUtensils />,
    title: "Food & Beverage",
    desc: "Mouth-watering visuals, menu websites, and ordering integrations that keep tables full and apps buzzing.",
    tags: ["Branding", "Social Media", "Ads"],
  },
  {
    icon: <FaDumbbell />,
    title: "Fitness & Sports",
    desc: "Build your community — membership portals, class booking apps, and social content that keeps members engaged.",
    tags: ["App Dev", "Branding", "Content"],
  },
  {
    icon: <FaHotel />,
    title: "Hospitality & Travel",
    desc: "Stunning hotel & travel websites with booking engines, SEO-rich content, and review management strategies.",
    tags: ["Web Dev", "SEO", "Branding"],
  },
  {
    icon: <FaCar />,
    title: "Automotive",
    desc: "Dealership websites, service booking portals, and highly targeted local ad campaigns to fill your showroom.",
    tags: ["Web Dev", "Local SEO", "Ads"],
  },
  {
    icon: <FaBriefcase />,
    title: "Finance & Legal",
    desc: "Authority-building content, compliant ad strategies, and lead-gen funnels for law firms and financial advisors.",
    tags: ["Content", "SEO", "Branding"],
  },
  {
    icon: <FaLaptopCode />,
    title: "Tech & SaaS",
    desc: "Product landing pages, onboarding flows, and growth marketing for startups and established tech companies.",
    tags: ["Web Dev", "App Dev", "Ads"],
  },
  {
    icon: <FaHeart />,
    title: "Non-Profit & NGOs",
    desc: "Compelling storytelling websites and donation funnels to amplify your cause and inspire community action.",
    tags: ["Web Dev", "Content", "Branding"],
  },
  {
    icon: <FaTshirt />,
    title: "Fashion & Lifestyle",
    desc: "Trend-forward visuals, influencer-ready content, and shoppable social campaigns for fashion-forward brands.",
    tags: ["Branding", "Social Media", "E-Commerce"],
  },
];

const stats = [
  { value: "12+", label: "Industries Served" },
  { value: "23+", label: "Happy Clients" },
  { value: "25+", label: "Projects Completed" },
  { value: "98%", label: "Client Satisfaction" },
];

const whyPoints = [
  "Deep industry research before every project",
  "Tailored strategies — not cookie-cutter packages",
  "Cross-industry insights applied to your niche",
  "Performance tracked with industry-specific KPIs",
];

export default function IndustriesPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen text-white overflow-hidden pb-20 relative">
        <BackgroundGlow />

        {/* HERO */}
        <section className="relative pt-[160px] pb-20 px-5 flex flex-col items-center justify-center text-center">
          <Reveal>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-[#1db6ff]/10 border border-[#1db6ff]/30 text-[#1db6ff] text-sm font-semibold px-5 py-2 rounded-full mb-8"
            >
              <FaCheckCircle className="text-xs" /> Specialized Across Sectors
            </motion.div>
          </Reveal>
          <Reveal delay={0.1}>
            <motion.h1
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Industries We <span className="text-[#1db6ff]">Transform</span>
            </motion.h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              We don&apos;t believe in one-size-fits-all. Every industry is unique — so is every strategy we build for you.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <Link href="/contact" className="inline-block primary-btn text-lg">
              Discuss Your Industry
            </Link>
          </Reveal>
        </section>

        {/* STATS STRIP */}
        <section className="py-14 px-5 bg-black/20 border-t border-b border-white/5 relative overflow-x-auto">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-nowrap justify-center gap-6 md:gap-0 divide-x divide-white/10 min-w-max mx-auto">
              {stats.map((stat, idx) => (
                <Reveal key={idx} delay={0.1 * idx}>
                  <motion.div
                    whileHover={{ scale: 1.1, y: -10 }}
                    transition={{ type: "spring", stiffness: 250, damping: 18 }}
                    className="group text-center px-10 md:px-16 cursor-default"
                  >
                    <p className="text-5xl md:text-6xl font-extrabold text-[#1db6ff] mb-2 group-hover:text-white transition-colors duration-300">
                      {stat.value}
                    </p>
                    <p className="text-gray-400 font-medium text-sm md:text-base group-hover:text-gray-200 transition-colors duration-300">
                      {stat.label}
                    </p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES GRID */}
        <section className="py-24 px-5 max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 relative pb-4 inline-block">
                Our Industry Expertise
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#1db6ff] rounded-full"></span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto mt-6">
                Whether you&apos;re a startup or an established enterprise, our team has the expertise to grow your specific market.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, idx) => (
              <Reveal key={idx} delay={0.05 * idx} fullHeight>
                <div className="group bg-white border border-gray-200 p-7 rounded-3xl transition-all duration-500 hover:-translate-y-3 hover:border-[#1db6ff] hover:shadow-[0_20px_50px_rgba(29,182,255,0.15)] h-full flex flex-col relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1db6ff]/0 to-[#1db6ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="text-3xl text-[#1db6ff] bg-[#1db6ff]/10 p-4 rounded-xl inline-block mb-5 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 self-start">
                      {industry.icon}
                    </div>
                    <h3 className="text-gray-900 font-bold text-xl mb-3 group-hover:text-[#1db6ff] transition-colors duration-300">
                      {industry.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">{industry.desc}</p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {industry.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs font-semibold text-[#1db6ff] bg-[#1db6ff]/10 px-3 py-1 rounded-full border border-[#1db6ff]/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* WHY SECTION */}
        <section className="py-20 px-5 bg-black/20 border-t border-b border-white/5 relative">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16 items-center">
            <Reveal className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Cross-Industry Expertise, <br />
                <span className="text-[#1db6ff]">Hyper-Specific Execution</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mt-4">
                Our team combines broad market knowledge with deep, niche-level execution. The patterns we&apos;ve observed across 12+ industries help us anticipate challenges unique to your sector and build smarter, faster.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="flex-1">
              <ul className="space-y-4">
                {whyPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1db6ff]/15 flex items-center justify-center mt-0.5">
                      <FaCheckCircle className="text-[#1db6ff] text-xs" />
                    </span>
                    <span className="text-gray-300 font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-5 relative flex justify-center">
          <div className="relative z-10 text-center max-w-3xl w-full bg-white border border-gray-200 p-10 md:p-16 rounded-[3rem] shadow-xl">
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Your Industry. <br className="hidden md:block" />
                <span className="text-[#1db6ff]">Our Expertise.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-xl text-gray-600 mb-10">
                Let&apos;s talk about what&apos;s possible. Book a free consultation and get a custom growth roadmap for your business.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="flex flex-col sm:flex-row justify-center gap-5">
                <Link href="/contact" className="primary-btn text-lg bg-[#00a5e0]">
                  Start a Project
                </Link>
                <Link href="/services" className="primary-btn text-lg">
                  View Our Services <FaArrowRight className="inline ml-2" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
