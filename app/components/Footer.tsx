"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Column 1 - Logo & Social */}
        <div className="footer-col logo-col">
          <div className="footer-logo-img">
            <Image
              src="/logo.png"
              alt="FuzzAds Logo"
              width={300}
              height={300}
              priority
              className="footer-logo-image"
            />
          </div>

          <div className="social-icons">
            <a href="https://facebook.com/FuzzAds" target="_blank" rel="noopener noreferrer">
              <FaFacebookF />
            </a>

            <a href="https://www.instagram.com/officialfuzzads/" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>

            <a href="https://twitter.com/officialfuzzads" target="_blank" rel="noopener noreferrer">
              <FaXTwitter />
            </a>

            <a href="https://www.linkedin.com/company/officialfuzzads/" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn />
            </a>

            <a href="https://wa.me/919310930177" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp />
            </a>
          </div>
        </div>    

        {/* Column 2 - Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="/#hero">Home</Link></li>
            <li><Link href="/#services">Services</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
            <li><Link href="/sitemap">Site Map</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/refund-policy">Return & Refund</Link></li>
            <li><Link href="/">Terms & Condition</Link></li>
          </ul>
        </div>

        {/* Column 3 - Services */}
        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            <li><Link href="/services/web-development">Web Development</Link></li>
            <li><Link href="/services/app-development">App Development</Link></li>
            <li><Link href="/services/digital-marketing">Digital Marketing</Link></li>
            <li><Link href="/services/social-media">Social Media Marketing</Link></li>
            <li><Link href="/services/seo">Search Engine Optimization</Link></li>
            <li><Link href="/services/graphic-design">Graphic Designing</Link></li>
          </ul>
        </div>

        {/* Column 4 - Contact Info */}
        <div className="footer-col">
          <h3>Contact Info</h3>

         <div className="contact-item">
          <FaPhoneAlt className="contact-icon" />
          <a href="tel:+919310930177">+91-9310930177</a>
        </div>

        <div className="contact-item">
          <FaEnvelope className="contact-icon" />
          <a href="mailto:info@fuzzads.com">info@fuzzads.com</a>
        </div>

          <div className="contact-item">
            <FaMapMarkerAlt className="contact-icon" />
            <span>
              Omicron 1, Greater Noida, Uttar Pradesh, India - 201310
            </span>
          </div>

          <h4 className="map-title">Find Us On Map</h4>

          <div className="map-box">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2480.1711494315773!2d77.56121594869492!3d28.464735958831827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cc1c24e7ef437%3A0xa343787a49a18773!2sFuzzAds!5e0!3m2!1sen!2sin!4v1771952033491!5m2!1sen!2sin"
              loading="lazy"
            ></iframe>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        © 2026 FuzzAds. All Rights are Reserved
      </div>
    
    </footer>
  );
};

export default Footer;