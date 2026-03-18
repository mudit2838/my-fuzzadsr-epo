"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { FaHeadset, FaClock, FaTools } from "react-icons/fa";

export default function Contact() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);

    const formData = new FormData(formRef.current);

    const data = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
      website: String(formData.get("website") || ""),
      source: "homepage",
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (result.success) {

        await emailjs.sendForm(
          "service_wpm7gqv",
          "template_lxt25vc",
          formRef.current,
          "fLLEKN-KsIlnkJ1f9"
        );

        setSuccess(true);
        formRef.current.reset();
        setTimeout(() => setSuccess(false), 3000);

      } else {
        alert(result.error || "Something went wrong.");
      }

    } catch (error) {
      console.error("Submit Error:", error);
      alert("Server error. Please try again.");
    }

    setLoading(false);
  };

  const inputClasses = "w-full bg-gray-50 border border-gray-200 border-[#00a5e0] rounded-2xl px-6 py-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00a5e0] focus:ring-1 focus:ring-[#00a5e0] transition-all duration-300 hover:bg-white";

  return (
    <section className="py-24 px-5 flex flex-col items-center overflow-hidden">

      {/* CONTACT CARD */}
      <motion.div
        className="w-full max-w-6xl bg-white border border-gray-200 rounded-[3.5rem] p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row gap-12 lg:gap-20 shadow-xl relative"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        viewport={{ once: true }}
      >
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(0,165,224,0.15),transparent_70%)] opacity-50 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(0,165,224,0.1),transparent_70%)] opacity-50 pointer-events-none -translate-x-1/2 translate-y-1/2"></div>

        <div className="flex-1 flex flex-col justify-center relative z-10 w-full">
          <SectionHeading title="Get In Touch" highlight="Touch" align="left" textColor="text-gray-900" className="mb-4 text-center lg:text-left whitespace-nowrap" />

          <img
            src="/Contact.png"
            alt="Contact"
            className="w-full max-w-[400px] mx-auto lg:mx-0 object-contain drop-shadow-[0_20px_30px_rgba(0,165,224,0.2)] hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="flex-1 relative z-10 w-full">
          <form
            ref={formRef}
            className="flex flex-col gap-6 w-full"
            onSubmit={handleSubmit}
          >
            <div className="relative group">
              <input
                type="text"
                name="name"
                placeholder="Full Name*"
                required
                className={inputClasses}
              />
            </div>

            <div className="relative group">
              <input
                type="tel"
                name="phone"
                placeholder="Mobile Number*"
                pattern="[0-9]{10}"
                maxLength={10}
                minLength={10}
                title="Please enter a valid 10-digit mobile number"
                required
                onInput={(e) => {
                  e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "");
                }}
                className={inputClasses}
              />
            </div>

            <div className="relative group">
              <input
                type="email"
                name="email"
                placeholder="Email ID*"
                required
                className={inputClasses}
              />
            </div>

            <div className="relative group">
              <textarea
                name="message"
                placeholder="Message"
                required
                className={`${inputClasses} min-h-[160px] resize-none`}
              />
            </div>

            {/* Honeypot — invisible to real users, bots auto-fill it */}
            <div
              aria-hidden="true"
              style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden", opacity: 0 }}
            >
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                placeholder="Your website"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#00a5e0] text-white font-bold text-lg py-4 md:py-5 rounded-2xl shadow-[0_10px_30px_rgba(0,165,224,0.3)] hover:shadow-[0_15px_40px_rgba(0,165,224,0.5)] transition-shadow duration-300 relative overflow-hidden group"
              disabled={loading}
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out mix-blend-overlay"></div>
              <span>{loading ? "Sending..." : "Connect Now"}</span>
            </motion.button>
          </form>
        </div>

        <AnimatePresence>
  {success && (
    <motion.div
      className="fixed top-24 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-xl border border-white/40 px-6 py-4 rounded-[2rem] shadow-[0_20px_40px_rgba(0,165,224,0.15)] z-[9999] flex items-center gap-4 overflow-hidden w-max max-w-[90vw]"
      
      initial={{ opacity: 0, y: -60, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -60, scale: 0.92 }}
      
      transition={{
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1], // smoother & more premium
      }}
    >
      {/* Glow Layer */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#00a5e0]/10 to-[#8b5cf6]/10 pointer-events-none rounded-[2rem]" />

      {/* Icon */}
      <div className="w-9 h-9 rounded-full bg-[#00a5e0]/10 flex items-center justify-center text-[#00a5e0] relative z-10">
        <svg
          className="w-5 h-5 drop-shadow-[0_2px_6px_rgba(0,165,224,0.35)]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth="2.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      {/* Text */}
      <div className="relative z-10">
        <p className="font-semibold text-[#00a5e0] tracking-wide">
          Request received ⚡
        </p>
        <p className="text-sm text-gray-600">
          Progress is underway
        </p>
      </div>
    </motion.div>
  )}
</AnimatePresence>
      </motion.div>

      {/* STATS BELOW CARD */}
      <div className="w-full max-w-6xl mt-24 mb-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Reveal delay={0.2} fullHeight>
          <div className="group relative bg-white border border-gray-200 p-6 rounded-2xl transition-all duration-300 hover:border-[#00a5e0] hover:-translate-y-2 shadow-md hover:shadow-[0_15px_30px_rgba(0,165,224,0.15)] h-full overflow-hidden">
            <div className="flex items-start gap-5 relative z-10">
              <div className="text-3xl text-[#00a5e0] bg-[#00a5e0]/10 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                <FaHeadset />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1 group-hover:text-[#00a5e0] transition-colors duration-300">24*7</h3>
                <p className="text-gray-500 text-sm font-medium leading-relaxed">Round-the-clock support for your peace of mind.</p>
              </div>
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,165,224,0.05),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          </div>
        </Reveal>

        <Reveal delay={0.4} fullHeight>
          <div className="group relative bg-white border border-gray-200 p-6 rounded-2xl transition-all duration-300 hover:border-[#00a5e0] hover:-translate-y-2 shadow-md hover:shadow-[0_15px_30px_rgba(0,165,224,0.15)] h-full overflow-hidden">
            <div className="flex items-start gap-5 relative z-10">
              <div className="text-3xl text-[#00a5e0] bg-[#00a5e0]/10 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                <FaClock />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1 group-hover:text-[#00a5e0] transition-colors duration-300">98%</h3>
                <p className="text-gray-500 text-sm font-medium leading-relaxed">Reliable delivery, every single time.</p>
              </div>
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,165,224,0.05),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          </div>
        </Reveal>

        <Reveal delay={0.6} fullHeight>
          <div className="group relative bg-white border border-gray-200 p-6 rounded-2xl transition-all duration-300 hover:border-[#00a5e0] hover:-translate-y-2 shadow-md hover:shadow-[0_15px_30px_rgba(0,165,224,0.15)] h-full overflow-hidden">
            <div className="flex items-start gap-5 relative z-10">
              <div className="text-3xl text-[#00a5e0] bg-[#00a5e0]/10 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                <FaTools />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1 group-hover:text-[#00a5e0] transition-colors duration-300">25+</h3>
                <p className="text-gray-500 text-sm font-medium leading-relaxed">A full spectrum of creative solutions.</p>
              </div>
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,165,224,0.05),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          </div>
        </Reveal>
      </div>

    </section>
  );
}