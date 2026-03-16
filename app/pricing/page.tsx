"use client";


import { motion } from "framer-motion";
import Link from "next/link";
import { Reveal } from "@/app/components/Reveal";
import {
  FaCheck, FaTimes, FaStar, FaBolt, FaCrown, FaRocket,
  FaHeadset, FaShieldAlt, FaChartLine, FaArrowRight
} from "react-icons/fa";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import BackgroundGlow from "../components/BackgroundGlow";

const plans = [
  {
    id: "starter",
    name: "Starter",
    icon: <FaBolt className="text-3xl" />,
    price: "₹14,999",
    period: "/month",
    tagline: "Perfect for new businesses ready to launch.",
    color: "#1db6ff",
    popular: false,
    features: [
      { text: "5-Page Custom Website", included: true },
      { text: "Basic SEO Setup", included: true },
      { text: "Mobile Responsive Design", included: true },
      { text: "1 Social Media Platform", included: true },
      { text: "Monthly Performance Report", included: true },
      { text: "Google Ads Management", included: false },
      { text: "Advanced Analytics Dashboard", included: false },
      { text: "Dedicated Account Manager", included: false },
    ],
  },
  {
    id: "growth",
    name: "Growth",
    icon: <FaRocket className="text-3xl" />,
    price: "₹34,999",
    period: "/month",
    tagline: "For growing brands that need serious traction.",
    color: "#00a5e0",
    popular: true,
    features: [
      { text: "15-Page Custom Website", included: true },
      { text: "Full SEO + Local SEO", included: true },
      { text: "Mobile Responsive Design", included: true },
      { text: "3 Social Media Platforms", included: true },
      { text: "Weekly Performance Report", included: true },
      { text: "Google & Meta Ads Management", included: true },
      { text: "Advanced Analytics Dashboard", included: true },
      { text: "Dedicated Account Manager", included: false },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: <FaCrown className="text-3xl" />,
    price: "Custom",
    period: "",
    tagline: "Tailored solutions for high-growth businesses.",
    color: "#1db6ff",
    popular: false,
    features: [
      { text: "Unlimited Pages + App Development", included: true },
      { text: "Full SEO + PR Outreach", included: true },
      { text: "Mobile Responsive + PWA", included: true },
      { text: "All Social Media Platforms", included: true },
      { text: "Real-Time Analytics Dashboard", included: true },
      { text: "Google, Meta & Programmatic Ads", included: true },
      { text: "Advanced Analytics + BI Reports", included: true },
      { text: "Dedicated Account Manager", included: true },
    ],
  },
];

const highlights = [
  { icon: <FaHeadset />, title: "24/7 Support", desc: "Our team is always on standby to help you succeed." },
  { icon: <FaShieldAlt />, title: "No Hidden Fees", desc: "Complete transparency — what you see is what you pay." },
  { icon: <FaChartLine />, title: "Proven ROI", desc: "We focus on metrics that actually move your business forward." },
  { icon: <FaStar />, title: "30-Day Guarantee", desc: "Not happy? We'll make it right or give your money back." },
];

export default function PricingPage() {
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
              <FaStar className="text-xs" /> Simple, Transparent Pricing
            </motion.div>
          </Reveal>
          <Reveal delay={0.1}>
            <motion.h1
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Plans Built for <span className="text-[#1db6ff]">Every Stage</span>
            </motion.h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              No jargon, no surprises. Choose a plan that fits your goals and budget — and scale up whenever you&apos;re ready.
            </p>
          </Reveal>
        </section>

        {/* PRICING CARDS */}
        <section className="px-5 max-w-7xl mx-auto pb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {plans.map((plan, idx) => (
              <Reveal key={plan.id} delay={0.1 * idx} fullHeight>
                <div
                  className={`relative rounded-3xl p-8 h-full flex flex-col transition-all duration-500 hover:-translate-y-3 ${
                    plan.popular
                      ? "bg-white border-2 border-[#00a5e0] shadow-[0_20px_60px_rgba(0,165,224,0.3)]"
                      : "bg-white border border-gray-200 shadow-lg hover:shadow-[0_20px_50px_rgba(29,182,255,0.15)] hover:border-[#1db6ff]"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-[#00a5e0] text-white text-xs font-bold px-5 py-1.5 rounded-full tracking-wider uppercase shadow-md">
                        Most Popular
                      </span>
                    </div>
                  )}

                  {/* Icon + Name */}
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="p-3 rounded-xl text-white"
                      style={{ backgroundColor: plan.color }}
                    >
                      {plan.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                  </div>

                  {/* Price */}
                  <div className="mb-3">
                    <span className="text-5xl font-extrabold text-gray-900">{plan.price}</span>
                    {plan.period && (
                      <span className="text-gray-500 text-lg ml-1">{plan.period}</span>
                    )}
                  </div>
                  <p className="text-gray-500 text-sm mb-8">{plan.tagline}</p>

                  {/* Features */}
                  <ul className="space-y-3 mb-10 flex-grow">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3">
                        {feature.included ? (
                          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#1db6ff]/15 flex items-center justify-center">
                            <FaCheck className="text-[#1db6ff] text-xs" />
                          </span>
                        ) : (
                          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center">
                            <FaTimes className="text-gray-300 text-xs" />
                          </span>
                        )}
                        <span
                          className={`text-sm ${
                            feature.included ? "text-gray-700 font-medium" : "text-gray-400"
                          }`}
                        >
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link href="/contact">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className={`w-full py-3 rounded-xl font-bold text-base transition-all duration-300 flex items-center justify-center gap-2 ${
                        plan.popular
                          ? "bg-[#00a5e0] text-white shadow-[0_8px_25px_rgba(0,165,224,0.4)] hover:shadow-[0_12px_30px_rgba(0,165,224,0.5)]"
                          : "bg-gray-900 text-white hover:bg-[#1db6ff]"
                      }`}
                    >
                      {plan.price === "Custom" ? "Request a Quote" : "Get Started"}
                      <FaArrowRight className="text-sm" />
                    </motion.button>
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4}>
            <p className="text-center text-gray-400 text-sm mt-10">
              All plans include a free initial consultation. Prices are starting points — final quote based on project scope.
            </p>
          </Reveal>
        </section>

        {/* WHY US HIGHLIGHTS */}
        <section className="py-20 px-5 bg-black/20 border-t border-b border-white/5 relative">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <div className="text-center mb-14">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                  Why Choose <span className="text-[#1db6ff]">FuzzAds?</span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  Every plan is backed by our commitment to transparency, results, and long-term partnership.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {highlights.map((item, idx) => (
                <Reveal key={idx} delay={0.1 * idx} fullHeight>
                  <div className="group bg-white border border-gray-200 p-7 rounded-3xl text-center transition-all duration-500 hover:-translate-y-3 hover:border-[#1db6ff] hover:shadow-[0_20px_40px_rgba(29,182,255,0.15)] h-full flex flex-col items-center">
                    <div className="text-3xl text-[#1db6ff] bg-[#1db6ff]/10 p-4 rounded-xl inline-block mb-5 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <h3 className="text-gray-900 font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-5 relative flex justify-center">
          <div className="relative z-10 text-center max-w-3xl w-full bg-white border border-gray-200 p-10 md:p-16 rounded-[3rem] shadow-xl">
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Not Sure Which Plan <br className="hidden md:block" />
                <span className="text-[#1db6ff]">Is Right For You?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-xl text-gray-600 mb-10">
                Book a free 30-minute strategy call. We&apos;ll understand your goals and recommend the best fit — no pressure, no sales pitch.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="flex flex-col sm:flex-row justify-center gap-5">
                <Link href="/contact" className="primary-btn text-lg bg-[#00a5e0]">
                  Book Free Consultation
                </Link>
                <Link href="/services" className="primary-btn text-lg">
                  Explore Services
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
