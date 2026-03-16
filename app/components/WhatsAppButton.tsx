"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = "919310930177";
  const message = "Hello! I'm interested in FuzzAds services and would like to know more.";
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[9999] group flex items-center justify-center"
      aria-label="Chat with us on WhatsApp"
    >
      {/* Pulsing background effect */}
      <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
      
      {/* Main button */}
      <div className="relative bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-2xl transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#20BE5C]">
        <FaWhatsapp className="text-3xl md:text-4xl" />
      </div>
    </a>
  );
}
