"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Reveal } from "./Reveal";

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

  const inputClasses = "w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00a5e0] focus:ring-4 focus:ring-[#00a5e0]/20 transition-all duration-300 hover:bg-white";

  return (
    <section className="py-24 px-5 flex flex-col items-center overflow-hidden">
      
      {/* CONTACT CARD */}
      <motion.div
        className="w-full max-w-6xl bg-white border border-gray-200 rounded-[2.5rem] p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row gap-12 lg:gap-20 shadow-xl relative"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        viewport={{ once: true }}
      >
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(0,165,224,0.15),transparent_70%)] opacity-50 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(0,165,224,0.1),transparent_70%)] opacity-50 pointer-events-none -translate-x-1/2 translate-y-1/2"></div>

        <div className="flex-1 flex flex-col justify-center relative z-10 w-full">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 px-25 text-center services-title lg:text-left">
            Get In  Touch
          </h2>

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
              className="absolute top-6 right-6 lg:-right-6 lg:-top-6 bg-green-500/20 text-green-400 border border-green-500/50 backdrop-blur-md px-6 py-3 rounded-xl font-medium shadow-lg z-50 flex items-center gap-2"
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Message Sent Successfully!
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* STATS BELOW CARD */}
      <div className="w-full max-w-6xl mt-24 mb-10 grid grid-cols-1 sm:grid-cols-3 gap-12 md:gap-8 text-center">
        <Reveal delay={0.2}>
          <div className="flex flex-col items-center group cursor-default">
            <h3 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#00a5e0] mb-3 group-hover:scale-110 group-hover:text-white transition-all duration-300">24*7</h3>
            <p className="text-gray-400 text-lg lg:text-xl font-medium">Support Availability</p>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="flex flex-col items-center group cursor-default">
            <h3 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#00a5e0] mb-3 group-hover:scale-110 group-hover:text-white transition-all duration-300">98%</h3>
            <p className="text-gray-400 text-lg lg:text-xl font-medium">Clients Work on-time</p>
          </div>
        </Reveal>

        <Reveal delay={0.6}>
          <div className="flex flex-col items-center group cursor-default">
            <h3 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#00a5e0] mb-3 group-hover:scale-110 group-hover:text-white transition-all duration-300">25+</h3>
            <p className="text-gray-400 text-lg lg:text-xl font-medium">Services to offer</p>
          </div>
        </Reveal>
      </div>

    </section>
  );
}