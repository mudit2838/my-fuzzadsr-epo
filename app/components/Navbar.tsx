"use client";

import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <><div className="top-menu">
      <span>+91-9310930177</span>
      <span>info@fuzzads.com</span>

      <a
        href="https://instagram.com/officialfuzzads"
        target="_blank"
        rel="noopener noreferrer"
        className="request-btn"
      >
        Request a Call <span className="arrow">→</span>
      </a>
    </div><nav className="navbar">
        {/* Logo */}
        <div className="logo">
          <a href="#home"><Image
            src="/FuzzAds-Logo.png"
            alt="FuzzAds Logo"
            width={180}
            height={50}
            priority /></a>
        </div>

        {/* Nav Links */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">Portfolio</a>
          <a href="#">About</a>
          <a href="#" className="active-link">
            Contact
          </a>
        </div>

        {/* Hamburger */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </nav></>
  );
}