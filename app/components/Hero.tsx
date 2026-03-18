"use client";

import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { TypeAnimation } from "react-type-animation";
import BackgroundGlow from "./BackgroundGlow";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";



export default function Hero() {
  const particlesInit = async (engine: any) => {
    await loadSlim(engine);
  };

 const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 1500); // delay after page load

    return () => clearTimeout(timer);
  }, []);
  const router = useRouter();

  return (
    
    <section className="hero-section">
      <BackgroundGlow />
      <Particles
        init={particlesInit}
        options={{
          fullScreen: { enable: false },   // IMPORTANT
          background: { color: { value: "transparent" } },
          particles: {
            number: { value: 80 },
            color: { value: "#00a5e0" },
            move: { enable: true, speed: 0.8 },
            opacity: { value: 0.4 },
            size: { value: { min: 1, max: 3 } },
          },
        }}
        className="particles-bg"
      />

      {/* Hero Content */}
      <div className="hero-content">
 <h1 className="hero-title">
      {!animate ? (
        "Your Brand, Our Team"
      ) : (
        <TypeAnimation
          sequence={[
            "Your Brand,",
            1000,
            "Your Brand, Our Team",
            2000,
          ]}
          speed={60}
          repeat={Infinity}
        />
      )}
    </h1>
     

        <p className="hero-subtitle">
          From funky web design to hyper-targeted SEO, we deliver the technical firepower and <br></br>creative spark to make your business unstoppable.
        </p>

        <div className="hero-buttons">
        <button
        className="primary-btn hover:bg-transparent hover:border-[#00a5e0] hover:border-2"
        onClick={() => router.push("/contact")}
      >
        Get Started
      </button>

      <button
        className="secondary-btn"
        onClick={() => router.push("/portfolio")}
      >
        View Portfolio
      </button>

        </div>
      </div>

    </section>
  );
}