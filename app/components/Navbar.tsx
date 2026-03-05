"use client";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);


  return (
    <>
      {/* Top Menu Bar */}
      <div className="top-menu">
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
      </div>

      {/* Main Navbar */}
      <nav className="navbar">
        {/* Logo */}
        <div className="logo">
          <Link href="/">
            <Image
              src="/FuzzAds-Logo.png"
              alt="FuzzAds Logo"
              width={180}
              height={50}
              priority
            />
          </Link>
        </div>

        {/* Nav Links */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/about">About</Link>
          <Link href="/contact" className="active-link">
            Contact
          </Link>
        </div>

        {/* Hamburger */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </nav>
    </>
  );
}