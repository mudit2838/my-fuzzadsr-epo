"use client";

import { useEffect, useState } from "react";

export default function BackgroundGlow() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-10 bg-[#020202] overflow-hidden pointer-events-none">
      
      {/* 1. The Blazing Core Bulb - Extreme Brightness at Bottom Center */}
      <div
        className="absolute w-[180vw] h-[80vw] md:w-[130vw] md:h-[60vw] mix-blend-screen opacity-100 shadow-[0_0_200px_rgba(29,182,255,0.4)]"
        style={{
          bottom: "-35%",
          left: "50%",
          transform: "translateX(-50%)",
          background: "radial-gradient(ellipse at bottom, rgba(29, 182, 255, 0.85) 0%, rgba(255, 255, 255, 0.6) 15%, rgba(123, 44, 191, 0.3) 40%, transparent 75%)",
          filter: "blur(7vw)",
          animation: "pulseCore 6s ease-in-out infinite alternate"
        }}
      />

      {/* 2. Intense Light Ray - Piercing Up-Left */}
      <div
        className="absolute w-[120vw] h-[130vw] rounded-full mix-blend-screen opacity-100 shadow-[0_0_250px_rgba(255,255,255,0.25)]"
        style={{
          bottom: "-25%",
          left: "5%",
          background: "radial-gradient(ellipse at bottom right, rgba(255, 255, 255, 0.8) 0%, rgba(144, 224, 255, 0.3) 25%, transparent 65%)",
          filter: "blur(6vw)",
          transformOrigin: "bottom center",
          transform: "rotate(-20deg)",
          animation: "driftLeft 15s ease-in-out infinite alternate"
        }}
      />

      {/* 3. Intense Light Ray - Piercing Up-Right */}
      <div
        className="absolute w-[120vw] h-[130vw] rounded-full mix-blend-screen opacity-100 shadow-[0_0_250px_rgba(255,255,255,0.25)]"
        style={{
          bottom: "-25%",
          right: "5%",
          background: "radial-gradient(ellipse at bottom left, rgba(255, 255, 255, 0.9) 0%, rgba(29, 182, 255, 0.35) 25%, transparent 65%)",
          filter: "blur(6vw)",
          transformOrigin: "bottom center",
          transform: "rotate(20deg)",
          animation: "driftRight 12s ease-in-out infinite alternate"
        }}
      />

      {/* 5. Subtle Grid Overlay for that "Tech/Agency" structure */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: "linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }}
      />

      {/* 6. Subtle Noise/Grain Overlay for premium texture depth */}
      <div 
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}
      />

      {/* Keyframes injected directly for smooth continuous UI motion */}
      <style>{`
        @keyframes pulseCore {
          0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.6; }
          50% { transform: translateX(-50%) scale(1.15); opacity: 0.8; }
        }
        @keyframes driftLeft {
          0%, 100% { transform: rotate(-15deg) scale(1) translateY(0); opacity: 0.4; }
          50% { transform: rotate(-25deg) scale(1.1) translateY(-5vh); opacity: 0.6; }
        }
        @keyframes driftRight {
          0%, 100% { transform: rotate(15deg) scale(1) translateY(0); opacity: 0.4; }
          50% { transform: rotate(25deg) scale(1.1) translateY(-5vh); opacity: 0.6; }
        }
      `}</style>
    </div>
  );
}