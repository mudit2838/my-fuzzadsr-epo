"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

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
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      message: formData.get("message"),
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

        /* EMAIL SERVICE ADDED */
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
        alert("Something went wrong. Please try again.");
      }

    } catch (error) {
      console.error("Submit Error:", error);
      alert("Server error. Please try again.");
    }

    setLoading(false);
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
            Message Sent Successfully!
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