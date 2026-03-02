"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);

    emailjs
      .sendForm(
        "service_wpm7gqv",                // YOUR SERVICE ID
        "template_lxt25vc",               // YOUR TEMPLATE ID
        formRef.current,
        "fLLEKN-KsIlnkJ1f9"                // YOUR PUBLIC KEY
      )
      .then(
        () => {
          setLoading(false);
          setSuccess(true);
          formRef.current?.reset();
          setTimeout(() => setSuccess(false), 3000);
        },
        (error) => {
          console.error("EmailJS Error:", error);
          setLoading(false);
          alert("Something went wrong. Please try again.");
        }
      );
  };

  return (
    <section className="contact-section">

      {/* CONTACT CARD */}
      <motion.div
        className="contact-card"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <div className="contact-left">
          <h2 className="contact-title">
            Get In Touch
            <span className="contact-underline"></span>
          </h2>

          <img
            src="/Contact.png"
            alt="Contact"
            className="contact-image"
          />
        </div>

        <div className="contact-right">
          <form
            ref={formRef}
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              name="name"
              placeholder="Full Name*"
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Mobile Number*"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email ID*"
              required
            />

            <textarea
              name="message"
              placeholder="Message"
              required
            />

            <button
              type="submit"
              className="contact-btn"
              disabled={loading}
            >
              {loading ? "Sending..." : "Connect Now"}
            </button>
          </form>
        </div>

        {success && (
          <motion.div
            className="success-popup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            ✅ Message Sent Successfully!
          </motion.div>
        )}
      </motion.div>

      {/* STATS BELOW CARD */}
      <motion.div
        className="contact-stats"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="contact-stat">
          <h3>24*7</h3>
          <p>Support Availability</p>
        </div>

        <div className="contact-stat">
          <h3>100%</h3>
          <p>Clients Work on-time</p>
        </div>

        <div className="contact-stat">
          <h3>50+</h3>
          <p>Services to offer</p>
        </div>
      </motion.div>

    </section>
  );
}