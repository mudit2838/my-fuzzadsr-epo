"use client";
import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar({ theme = "dark" }: { theme?: "dark" | "light" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (!menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = "auto";
  };

  return (
    <>
    {/* Top Menu Bar */}
<div className="fixed top-0 w-full h-[40px] bg-white text-[#575757] hidden md:flex justify-end items-center px-[5%] text-sm gap-[30px] z-[1001]">

  {/* Phone */}
  <a 
    href="tel:+919310930177"
    className="hover:text-[#00a5e0] transition cursor-pointer"
  >
    +91-9310930177
  </a>

  {/* Email */}
  <a 
    href="mailto:info@fuzzads.com"
    className="hover:text-[#00a5e0] transition cursor-pointer"
  >
    info@fuzzads.com
  </a>

  {/* Request Call Button */}
  <a
    href="https://instagram.com/officialfuzzads"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-[#00a5e0] text-white px-4 py-1.5 rounded font-semibold hover:bg-black hover:text-[#00a5e0] transition-colors flex items-center gap-1.5"
  >
    Request a Call <span>→</span>
  </a>

</div>

      {/* Main Navbar */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed h-[65px] md:h-[75px] top-0 md:top-[40px] flex items-center justify-between px-[5%] z-[1000] transition-all duration-300 ${
          scrolled 
            ? "bg-[#09111c]/50 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.1)] border border-white/10 rounded-full w-[95%] left-[2.5%] mt-4" 
            : `w-full ${theme === "light" ? "bg-white border-b border-gray-100" : "bg-transparent"}`
        }`}
      >
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/">
            {theme === "light" && !scrolled ? (
              <div className="relative w-[180px] h-[50px] max-[480px]:transform max-[480px]:scale-75 max-[480px]:origin-left">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url('/FuzzAds-Logo.png')`,
                    backgroundSize: '180px 50px',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'left center',
                    clipPath: 'polygon(0% 0%, 25% 0%, 25% 100%, 0% 100%)'
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    WebkitMaskImage: `url('/FuzzAds-Logo.png')`,
                    WebkitMaskSize: '180px 50px',
                    WebkitMaskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'left center',
                    maskImage: `url('/FuzzAds-Logo.png')`,
                    maskSize: '180px 50px',
                    maskRepeat: 'no-repeat',
                    maskPosition: 'left center',
                    background: 'linear-gradient(to right, #00a5e0 70%, #26027b 70%)',
                    clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 25% 100%)'
                  }}
                  title="FuzzAds"
                />
              </div>
            ) : (
              <Image
                src="/FuzzAds-Logo.png"
                alt="FuzzAds Logo"
                width={180}
                height={50}
                priority
                className="max-[480px]:transform max-[480px]:scale-75 max-[480px]:origin-left"
              />
            )}
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex gap-[40px] items-center">
          {["Home", "Services", "Portfolio", "About", "Contact"].map((item) => (
            <Link 
              key={item} 
              href={item === "Home" ? "/" : `/${item.toLowerCase()}`} 
              className={`relative text-[16px] font-medium transition-colors duration-300 group ${
                theme === "light" && !scrolled ? "text-black hover:text-[#00a5e0]" : "text-white hover:text-[#00a5e0]"
              }`}
            >
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#00a5e0] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Hamburger Icon */}
        <div
          className={`lg:hidden block text-2xl cursor-pointer z-[1002] transition-colors ${
            theme === "light" && !scrolled && !menuOpen ? "text-black" : "text-white"
          }`}
          onClick={toggleMenu}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 top-[65px] h-[calc(100vh-65px)] bg-[#09111c]/95 backdrop-blur-xl z-[998] flex flex-col items-center pt-[50px] gap-8 overflow-y-auto lg:hidden"
            >
              {["Home", "Services", "Portfolio", "About", "Contact"].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link 
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`} 
                    onClick={closeMenu}
                    className="text-white text-2xl font-medium hover:text-[#00a5e0] transition-colors"
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}