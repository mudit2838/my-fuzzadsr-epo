"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackgroundGlow from "./components/BackgroundGlow";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen text-white flex flex-col items-center justify-center relative overflow-hidden px-5 pb-20">
        <BackgroundGlow />

        <div className="relative z-10 text-center max-w-2xl">
          {/* 404 Number */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-[8rem] md:text-[10rem] font-extrabold leading-none"
            style={{
              background: "linear-gradient(135deg, #1db6ff 0%, #00a5e0 50%, #ffffff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            404
          </motion.h1>

          {/* Glow ring behind number */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#1db6ff]/10 rounded-full blur-3xl pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Page Not Found
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              Looks like this page took a wrong turn. Don&apos;t worry — our team
              never gets lost when it comes to growing your business.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/"
              className="bg-[#1db6ff] text-white font-bold py-3 px-8 rounded-full shadow-[0_8px_20px_rgba(29,182,255,0.35)] hover:shadow-[0_12px_30px_rgba(29,182,255,0.55)] hover:scale-105 transition-all duration-300"
            >
              ← Back to Home
            </Link>
            <Link
              href="/contact"
              className="border border-white/20 text-white font-semibold py-3 px-8 rounded-full hover:bg-white/10 hover:border-white/40 transition-all duration-300"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
}
