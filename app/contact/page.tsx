"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";
import Link from "next/link";

export default function ContactPage() {

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false); // NEW

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setSuccess(true); // SHOW POPUP
        setFormData({
          fullName: "",
          phone: "",
          email: "",
          message: "",
        });

        setTimeout(() => setSuccess(false), 3000);
      } else {
        alert("Something went wrong.");
      }
    } catch (error) {
      console.error(error);
      alert("Server error.");
    }

    setLoading(false);
  };

  return (
    <>
      <Navbar />

      <section className="bg-[#00a5e0] pt-24 pb-16 md:pt-32 md:pb-20 flex justify-center px-4 overflow-visible">
        <div className="w-full max-w-6xl">

          {/* Responsive Image Card */}
          <div className="relative border-[3px] md:border-4 border-[#00a5e0] rounded-2xl md:rounded-3xl shadow-2xl">

            {/* Aspect Ratio Container: 
              Using aspect-video (16:9) ensures the whole image is visible 
              and scales perfectly across all screen sizes.
          */}
            <div className="relative aspect-video w-full rounded-2xl md:rounded-3xl overflow-hidden">
              <Image
                src="/contact-hero.jpeg"
                alt="FuzzAds Business Meeting Scene"
                fill
                className="object-cover object-center"
                priority
              />
            </div>

            {/* Floating Button - Adjusted to sit perfectly on the bottom border */}
            <div className="absolute left-1/2 -bottom-5 md:-bottom-6 transform -translate-x-1/2 z-10">
              <Link
                href="#text"
                className="bg-[#01b8c2] text-white border-2 border-[#09a2ad] hover:bg-[#01b8c2] hover:text-white font-bold px-6 py-2 md:px-10 md:py-3 rounded-full shadow-lg text-sm md:text-base whitespace-nowrap inline-block transition-transform duration-300 hover:scale-105"
              >
                Get a free Consultation
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-form" className="bg-white py-12 px-4 md:px-6">

        <div className="max-w-5xl mx-auto bg-white border-[3px] border-[#00a5e0] rounded-3xl shadow-xl p-6 md:p-12">

          {/* FIXED HEADING: Using a custom border-bottom for that "branded" underline look */}
          <div className="flex flex-col items-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-4xl services-title font-bold text-teal-400 relative inline-block pb-2">
              Get In Touch
              {/* <span className="absolute bottom-0 left-0 w-full h-1 bg-teal-400 rounded-full"></span> */}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start">

            {/* Left Image: Moved items-start to ensure it stays aligned properly */}
            <div className="flex justify-center md:pt-4">
              <Image
                src="/Contact.png"
                alt="Contact Illustration"
                width={400} // Increased size to match the original design better
                height={400}
                className="object-contain w-full max-w-[280px] md:max-w-md"
              />
            </div>
            {/* FORM */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Full Name*
                </label>
                <input
                id="text"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter Your Full Name"
                  required
                  className="w-full border border-[#00a5e0] rounded-full px-4 py-2 mt-1 text-black focus:outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">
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
                  className="w-full border border-[#00a5e0] rounded-full px-4 py-2 mt-1 text-black focus:outline-none focus:border-teal-400"
                  onInput={(e) => {
                    e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "");
                  }}
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Email ID*
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Your Email ID"
                  required
                  className="w-full border border-[#00a5e0] rounded-full px-4 py-2 mt-1 text-black focus:outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Message
                </label>
                <textarea
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  className="w-full border border-[#00a5e0] rounded-lg px-4 py-2 mt-1 text-black focus:outline-none focus:border-teal-400 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-[#00a5e0] text-white py-3 rounded-full font-bold transition-transform duration-300 hover:scale-105 "
              >
                {loading ? "Sending..." : "Connect Now ✈"}
              </button>

            </form>

          </div>
        </div>
      </section>

      {/* SUCCESS POPUP */}
     {success && (
  <motion.div
    initial={{ opacity: 0, y: -40 }}
    animate={{ opacity: 1, y: 0 }}
    className="fixed top-25 left-1/2 -translate-x-1/2 bg-[#00a5e0] text-white px-6 py-6 rounded-xl shadow-lg text-center"
  >
    <p className="font-semibold text-2xl">Thank you for reaching out!</p>
    <p className="text-2xl mt-1">
      Your message has been successfully sent. Our team will review it and get back to you within 24 hours.
    </p>
  </motion.div>
)}
      {/* Our Process */}
      <section className="py-20 px-6 text-center bg-white">

        <h2 className="text-3xl services-title md:text-4xl font-bold text-teal-400 mb-2">
          Our Process
        </h2>

        {/* <p className="text-gray-500 mb-10">Sample Text</p> */}

        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6 mb-12">

          <div className="bg-gray-50 p-6 rounded-xl shadow">
            <h3 className="text-3xl font-bold text-teal-500">01</h3>
            <p className="font-semibold text-gray-900 mt-2">Consultation</p>
            <p className="text-sm text-gray-500 mt-1">
              We comprehend your objectives and specifications.            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-3xl font-bold text-teal-600">02</h3>
            <p className="text-lg font-semibold text-gray-900 mt-2">Strategy</p>
            <p className="text-sm text-gray-600 mt-1">
              We devise a customized plan for your brand.

            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl shadow">
            <h3 className="text-3xl font-bold text-teal-500">03</h3>
            <p className="font-semibold text-gray-900 mt-2">Execution</p>
            <p className="text-sm text-gray-600 mt-1">
              We deliver outcomes that generate a significant impact.
            </p>
          </div>

        </div>

        <Link
          href="#text"
          className="bg-[#01b8c2] text-white px-8 py-3 rounded-full font-bold inline-block transition-transform duration-300 hover:scale-105"
        >
          Get a free Consultation
        </Link>

      </section>

      <Footer />
    </>
  );
}