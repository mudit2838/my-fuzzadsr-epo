"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "../components/Reveal";
import BackgroundGlow from "../components/BackgroundGlow";

export default function ContactPage() {

  const formRef = useRef<HTMLFormElement>(null);
  const scrollToSection = () => {
    const section = document.getElementById("contact-form");
    const input = document.getElementById("text1");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setTimeout(() => {
      if (input) {
        input.focus();
      }
    }, 600); // wait for scroll to finish
  };

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);

    try {

      // Send email via EmailJS
      await emailjs.sendForm(
        "service_wpm7gqv",
        "template_lxt25vc",
        formRef.current,
        "fLLEKN-KsIlnkJ1f9"
      );

      // Save to MongoDB
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          message: formData.message,
          website: "",
          source: "contact-page",
        }),
      });

      const result = await res.json();

      if (result.success) {
        setSuccess(true);

        setFormData({
          fullName: "",
          phone: "",
          email: "",
          message: "",
        });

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

  return (
    <div className="text-white min-h-screen relative">
      <BackgroundGlow />
      <Navbar />

      <section className="relative w-full overflow-hidden z-10">
        {/* Full-width Image Background */}
        <div className="relative w-full h-[400px] sm:h-[500px] md:h-[650px] lg:h-[800px]">
          <div className="absolute inset-0 bg-black/30 z-10"></div>
          <Image
            src="/contact-hero.jpeg"
            alt="FuzzAds Business Meeting Scene"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />

          {/* Hero Content Overlay */}
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4">
            <Reveal>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-center drop-shadow-2xl">
                Let&apos;s Build Your <span className="text-[#00a5e0]">Success</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto text-center mb-10 drop-shadow-lg">
                High-impact digital marketing and premium web solutions tailored for your brand growth.
              </p>
            </Reveal>

            <button
              onClick={scrollToSection}
              className="bg-[#00a5e0] text-white border-none font-bold px-10 py-4 rounded-full shadow-[0_5px_20px_rgba(1,184,194,0.4)] text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_30px_rgba(1,184,194,0.6)]"
            >
              Get a free Consultation
            </button>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-form" className="py-24 px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto bg-white border border-gray-200 rounded-[2.5rem] shadow-xl p-8 md:p-16">
          <Reveal delay={0.1}>
            <div className="flex flex-col items-center mb-12">
              <h2 className="text-3xl md:text-5xl services-title font-bold relative inline-block pb-4">
                <span className="text-[#000]">Get In</span>&nbsp;<span className="text-[#00a5e0]">Touch</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
            <Reveal delay={0.3}>
              <div className="flex justify-center">
                <div className="relative w-full max-w-md">
                  {/* Decorative Glow behind image */}
                  <div className="absolute -inset-4 bg-[#00a5e0]/20 blur-3xl rounded-full opacity-50"></div>
                  <Image
                    src="/Contact.png"
                    alt="Contact Illustration"
                    width={500}
                    height={500}
                    className="object-contain relative z-10 drop-shadow-2xl"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.5}>
              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="group">
                  <label className="text-sm font-bold text-gray-600 group-focus-within:text-[#00a5e0] transition-colors">
                    Full Name*
                  </label>
                  <input
                    id="text1"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter Your Full Name"
                    required
                    className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 mt-2 text-gray-900 focus:outline-none focus:border-[#00a5e0] focus:ring-1 focus:ring-[#00a5e0] hover:bg-white transition-all text-lg"
                  />
                </div>

                <div className="group">
                  <label className="text-sm font-bold text-gray-600 group-focus-within:text-[#00a5e0] transition-colors">
                    Mobile Number*
                  </label>
                  <input
                    type="tel"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    minLength={10}
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter Your Contact Number"
                    required
                    className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 mt-2 text-gray-900 focus:outline-none focus:border-[#00a5e0] focus:ring-1 focus:ring-[#00a5e0] hover:bg-white transition-all text-lg"
                    onInput={(e) => {
                      e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "");
                    }}
                  />
                </div>

                <div className="group">
                  <label className="text-sm font-bold text-gray-600 group-focus-within:text-[#00a5e0] transition-colors">
                    Email ID*
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter Your Email ID"
                    required
                    className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 mt-2 text-gray-900 focus:outline-none focus:border-[#00a5e0] focus:ring-1 focus:ring-[#00a5e0] hover:bg-white transition-all text-lg"
                  />
                </div>

                <div className="group">
                  <label className="text-sm font-bold text-gray-600 group-focus-within:text-[#00a5e0] transition-colors">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project"
                    className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 mt-2 text-gray-900 focus:outline-none focus:border-[#00a5e0] focus:ring-1 focus:ring-[#00a5e0] hover:bg-white transition-all resize-none text-lg"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="bg-[#00a5e0] text-white py-4 rounded-2xl font-bold text-xl shadow-[0_5px_15px_rgba(0,165,224,0.3)] hover:shadow-[0_8px_25px_rgba(0,165,224,0.5)] transition-all flex items-center justify-center gap-3"
                >
                  {loading ? "Sending..." : (<>Connect Now <span className="text-2xl animate-pulse">✈</span></>)}
                </motion.button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SUCCESS POPUP */}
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

      {/* Our Journey Section */}
      <section className="py-10 px-6 text-center relative z-10 overflow-hidden">
        {/* Decorative Background Blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1db6ff]/10 blur-[120px] rounded-full opacity-30 pointer-events-none"></div>

        <Reveal>
          <div className="mb-20">
            <h2 className="text-4xl md:text-6xl services-title font-bold text-white mb-6">
              Our <span className="text-[#00a5e0]">Journey</span>
            </h2>

          </div>
        </Reveal>

        <div className="max-w-6xl mx-auto relative px-4">

          {/* Animated Connecting Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-20 left-[10%] right-[10%] h-[3px] bg-white/5 overflow-hidden rounded-full">
            <motion.div
              className="h-full bg-gradient-to-r from-[#00a5e0] via-[#01b8c2] to-[#00a5e0] shadow-[0_0_15px_rgba(0,165,224,0.8)]"
              initial={{ x: "-100%" }}
              whileInView={{ x: "0%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 relative z-10">
            {[
              {
                step: "01",
                title: "Consultation",
                desc: "We dive deep into your brand's vision, goals, and target audience to build a solid foundation.",
                delay: 0.2
              },
              {
                step: "02",
                title: "Strategy",
                desc: "Our experts devise a data-driven, creative roadmap designed to maximize your digital impact.",
                delay: 0.4
              },
              {
                step: "03",
                title: "Execution",
                desc: "We transform ideas into reality, delivering high-performance results that scale your business.",
                delay: 0.6
              }
            ].map((item, idx) => (
              <Reveal key={idx} delay={item.delay}>
                <div className="group bg-white border border-gray-200 p-10 rounded-[2.5rem] shadow-lg hover:border-[#00a5e0]/50 transition-all duration-500 hover:-translate-y-4 flex flex-col h-full items-center text-center">

                  {/* Step Number with Glow */}
                  <div className="w-20 h-20 rounded-full bg-gray-50 border-2 border-[#00a5e0] flex items-center justify-center text-3xl font-black text-[#00a5e0] mb-8 shadow-[0_0_20px_rgba(0,165,224,0.2)] group-hover:scale-110 group-hover:bg-[#00a5e0] group-hover:text-white group-hover:shadow-[0_0_30px_rgba(0,165,224,0.5)] transition-all duration-500">
                    {item.step}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#00a5e0] transition-colors">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                    {item.desc}
                  </p>

                  {/* Bottom Glow Element */}
                  <div className="mt-8 w-12 h-1 bg-gray-200 rounded-full group-hover:w-24 group-hover:bg-[#00a5e0] transition-all duration-500"></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>


      </section>

      {/* CALL TO ACTION */}
      <section className="py-10 px-5 relative flex justify-center">
        <div className="relative z-10 text-center max-w-3xl w-full bg-white border border-gray-200 p-10 md:p-16 rounded-[3rem] shadow-xl backdrop-blur-md">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Let&apos;s Build Something <br className="hidden md:block" /> <span className="text-[#00a5e0]">Amazing Together</span></h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-xl text-gray-600 mb-10">Stop blending in. Partner with us to create a digital presence that commands attention and converts visitors.</p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="flex flex-col sm:flex-row justify-center gap-5">
              <Link href="/about" className="primary-btn text-lg bg-[#00a5e0] text-white shadow-[0_5px_20px_rgba(1,184,194,0.4)] hover:shadow-[0_5px_20px_rgba(1,184,194,0.9)] py-4 px-8 rounded-full font-bold transition-all hover:scale-105 flex items-center justify-center">
                About Our Agency
              </Link>
              <Link href="/services" className="primary-btn text-lg border-2 border-[#00a5e0] text-[#00a5e0] py-4 px-8 rounded-full shadow-[0_5px_20px_rgba(1,184,194,0.4)] hover:shadow-[0_5px_20px_rgba(1,184,194,0.7)] font-bold transition-all bg-[#00a5e0] hover: hover:scale-105 flex items-center justify-center">
                Our Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}