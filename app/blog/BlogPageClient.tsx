"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Reveal } from "@/app/components/Reveal";
import {
  FaSearch, FaBullhorn, FaPaintBrush, FaCode, FaMobileAlt,
  FaRegClock, FaArrowRight, FaBookOpen
} from "react-icons/fa";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import BackgroundGlow from "../components/BackgroundGlow";
import { blogPosts, featuredPost, regularPosts } from "../lib/blog-data";

export const metadata = {
  title: "Blog — Marketing, Design & Development Insights",
  description:
    "Read FuzzAds' latest guides on SEO, digital marketing, web development, and design — straight from our expert team.",
};

const categories = [
  { label: "All", icon: <FaBookOpen /> },
  { label: "SEO", icon: <FaSearch /> },
  { label: "Marketing", icon: <FaBullhorn /> },
  { label: "Design", icon: <FaPaintBrush /> },
  { label: "Development", icon: <FaCode /> },
  { label: "Mobile", icon: <FaMobileAlt /> },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  const filteredRegular =
    activeCategory === "All"
      ? regularPosts
      : regularPosts.filter((p) => p.category === activeCategory);

  const showFeatured =
    activeCategory === "All" ||
    (featuredPost && featuredPost.category === activeCategory);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const result = await res.json();
      if (result.success) {
        setNewsletterStatus("success");
        setNewsletterMessage("You're subscribed! 🎉");
        setNewsletterEmail("");
      } else {
        setNewsletterStatus("error");
        setNewsletterMessage(result.error || "Something went wrong.");
      }
    } catch {
      setNewsletterStatus("error");
      setNewsletterMessage("Server error. Please try again.");
    }
    setTimeout(() => {
      setNewsletterStatus("idle");
      setNewsletterMessage("");
    }, 4000);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen text-white overflow-hidden pb-20 relative">
        <BackgroundGlow />

        {/* HERO */}
        <section className="relative pt-[160px] pb-16 px-5 flex flex-col items-center justify-center text-center">
          <Reveal>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-[#1db6ff]/10 border border-[#1db6ff]/30 text-[#1db6ff] text-sm font-semibold px-5 py-2 rounded-full mb-8"
            >
              <FaBookOpen className="text-xs" /> Insights &amp; Resources
            </motion.div>
          </Reveal>
          <Reveal delay={0.1}>
            <motion.h1
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              The FuzzAds <span className="text-[#1db6ff]">Blog</span>
            </motion.h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Marketing strategies, design trends, and digital growth tips — straight from our team to your screen.
            </p>
          </Reveal>
        </section>

        {/* CATEGORIES */}
        <section className="px-5 max-w-7xl mx-auto mb-16">
          <Reveal>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveCategory(cat.label)}
                  className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-300 ${
                    activeCategory === cat.label
                      ? "bg-[#1db6ff] border-[#1db6ff] text-white shadow-[0_5px_20px_rgba(29,182,255,0.3)]"
                      : "bg-white border-gray-200 text-gray-600 hover:border-[#1db6ff] hover:text-[#1db6ff]"
                  }`}
                >
                  {cat.icon}
                  {cat.label}
                </motion.button>
              ))}
            </div>
          </Reveal>
        </section>

        {/* FEATURED POST */}
        {showFeatured && featuredPost && (
          <section className="px-5 max-w-7xl mx-auto mb-10">
            <Reveal>
              <Link href={`/blog/${featuredPost.slug}`}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className={`group relative bg-white border border-gray-200 rounded-[2.5rem] p-10 md:p-14 overflow-hidden shadow-xl hover:border-[#1db6ff] hover:shadow-[0_25px_60px_rgba(29,182,255,0.15)] transition-all duration-500`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${featuredPost.gradient} opacity-40 group-hover:opacity-70 transition-opacity duration-500`}></div>
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-5">
                        <span className="text-xs font-bold text-white bg-[#1db6ff] px-3 py-1 rounded-full uppercase tracking-wider">
                          Featured
                        </span>
                        <span className="text-xs font-semibold text-[#1db6ff] bg-[#1db6ff]/10 px-3 py-1 rounded-full">
                          {featuredPost.category}
                        </span>
                        <span className="flex items-center gap-1 text-gray-400 text-xs">
                          <FaRegClock /> {featuredPost.readTime}
                        </span>
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 group-hover:text-[#1db6ff] transition-colors duration-300 leading-snug">
                        {featuredPost.title}
                      </h2>
                      <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-2xl">
                        {featuredPost.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-2 text-[#1db6ff] font-bold group-hover:translate-x-2 transition-transform duration-300">
                        Read Article <FaArrowRight />
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </Reveal>
          </section>
        )}

        {/* BLOG GRID */}
        <section className="px-5 max-w-7xl mx-auto">
          {filteredRegular.length === 0 ? (
            <Reveal>
              <p className="text-center text-gray-400 text-lg py-16">
                No posts in this category yet. Check back soon!
              </p>
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRegular.map((post, idx) => (
                <Reveal key={post.id} delay={0.08 * idx} fullHeight>
                  <Link href={`/blog/${post.slug}`} className="block h-full">
                    <motion.div
                      whileHover={{ y: -8 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="group bg-white border border-gray-200 rounded-3xl overflow-hidden h-full flex flex-col shadow-md hover:border-[#1db6ff] hover:shadow-[0_20px_50px_rgba(29,182,255,0.12)] transition-all duration-500"
                    >
                      {/* Color bar */}
                      <div
                        className={`h-1.5 w-full bg-gradient-to-r ${post.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}
                      ></div>

                      <div className="p-7 flex flex-col flex-grow">
                        <div className="flex items-center gap-3 mb-4">
                          <span
                            className="text-xs font-bold px-3 py-1 rounded-full"
                            style={{
                              color: post.accentColor,
                              backgroundColor: post.accentColor + "18",
                            }}
                          >
                            {post.category}
                          </span>
                          <span className="flex items-center gap-1 text-gray-400 text-xs">
                            <FaRegClock /> {post.readTime}
                          </span>
                        </div>
                        <h3 className="text-gray-900 font-bold text-xl mb-3 group-hover:text-[#1db6ff] transition-colors duration-300 leading-snug flex-grow">
                          {post.title}
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6">{post.excerpt}</p>
                        <span
                          className="inline-flex items-center gap-2 text-sm font-bold group-hover:translate-x-2 transition-transform duration-300"
                          style={{ color: post.accentColor }}
                        >
                          Read More <FaArrowRight className="text-xs" />
                        </span>
                      </div>
                    </motion.div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </section>

        {/* NEWSLETTER */}
        <section className="py-24 px-5 mt-16 relative flex justify-center">
          <div className="relative z-10 text-center max-w-3xl w-full bg-white border border-gray-200 p-10 md:p-16 rounded-[3rem] shadow-xl">
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Never Miss an <span className="text-[#1db6ff]">Insight</span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-gray-500 text-lg mb-8">
                Get our best marketing guides, case studies, and growth tips delivered straight to your inbox — no spam, ever.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
              >
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-5 py-3 rounded-xl border border-gray-200 text-gray-900 text-sm outline-none focus:border-[#1db6ff] focus:ring-2 focus:ring-[#1db6ff]/20 transition-all"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  disabled={newsletterStatus === "loading"}
                  className="bg-[#1db6ff] text-white font-bold px-7 py-3 rounded-xl text-sm shadow-[0_5px_20px_rgba(29,182,255,0.4)] hover:shadow-[0_8px_30px_rgba(29,182,255,0.55)] transition-all duration-300 whitespace-nowrap disabled:opacity-70"
                >
                  {newsletterStatus === "loading" ? "Subscribing..." : "Subscribe Free"}
                </motion.button>
              </form>
              {newsletterMessage && (
                <p
                  className={`mt-4 text-sm font-medium ${
                    newsletterStatus === "success" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {newsletterMessage}
                </p>
              )}
            </Reveal>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
