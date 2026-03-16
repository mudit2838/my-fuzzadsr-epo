"use client";

import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  radius: number;
  dx: number;
  dy: number;
  color: string;
  alpha: number;
  pulseSpeed: number;
  maxAlpha: number;
}

interface CosmicParticlesProps {
  particleCount?: number;
  baseOpacity?: number;
  speedMultiplier?: number;
}

export default function CosmicParticles({
  particleCount = 80,
  baseOpacity = 0.6,
  speedMultiplier = 0.5,
}: CosmicParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    // Check for user preference for reduced motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => mediaQuery.removeEventListener("change", handleMotionChange);
  }, []);

  useEffect(() => {
    if (reduceMotion) return; // Don't animate if requested not to

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    // Colors matching brand: #00a5e0 (cyan), #26017b (purple)
    const colors = [
      { r: 0, g: 165, b: 224 },   // Cyan
      { r: 38, g: 1, b: 123 },    // Purple
      { r: 15, g: 100, b: 200 },  // Mid-blue for blending
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const count = window.innerWidth < 768 ? Math.floor(particleCount * 0.6) : particleCount;
      
      for (let i = 0; i < count; i++) {
        const colorTarget = colors[Math.floor(Math.random() * colors.length)];
        const maxA = (Math.random() * 0.4 + 0.2) * baseOpacity; // Very subtle
        
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.5, // 1-4px effectively when drawn, keep sub-pixel
          dx: (Math.random() - 0.5) * 0.3 * speedMultiplier,
          dy: (Math.random() * -0.5 - 0.1) * speedMultiplier, // Slight upward bias
          color: `${colorTarget.r}, ${colorTarget.g}, ${colorTarget.b}`,
          alpha: Math.random() * maxA,
          pulseSpeed: (Math.random() * 0.01 + 0.002) * speedMultiplier,
          maxAlpha: maxA,
        });
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        // Draw glow
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
        gradient.addColorStop(0, `rgba(${p.color}, ${p.alpha})`);
        gradient.addColorStop(1, `rgba(${p.color}, 0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw core
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 1.5})`; // White hot center
        ctx.fill();

        // Move
        p.x += p.dx;
        p.y += p.dy;

        // Pulse (oscilate alpha)
        p.alpha += p.pulseSpeed;
        if (p.alpha >= p.maxAlpha || p.alpha <= 0.05) {
          p.pulseSpeed = -p.pulseSpeed;
        }

        // Screen wrap (gentle reset)
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.y > canvas.height + 10) {
          p.y = -10;
          p.x = Math.random() * canvas.width; // Randomize entry X when wrapping bottom to top
        }
      });

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    drawParticles();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleCount, baseOpacity, speedMultiplier, reduceMotion]);

  if (reduceMotion) return null; // Accessibility fallback

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: -2 }}
      aria-hidden="true"
    />
  );
}
