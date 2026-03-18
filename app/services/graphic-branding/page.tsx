"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/app/components/Reveal";
import { SectionHeading } from "@/app/components/SectionHeading";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import BackgroundGlow from "../../components/BackgroundGlow";

const designServices = [
  {
    title: "Logo Design",
    image: "/services/logo-design.png",
    desc: "Professional logo designs that represent your brand identity and create a strong first impression."
  },
  {
    title: "Brand Kit Creation",
    image: "/services/brand-kit.png",
    desc: "Complete brand identity packages including color palette, typography, and visual design guidelines."
  },
  {
    title: "Social Media Creatives",
    image: "/services/social-creatives.png",
    desc: "Eye-catching social media designs that increase engagement and strengthen your brand presence online."
  },
  {
    title: "Visiting Card Design",
    image: "/services/visiting-card.png",
    desc: "Elegant and professional business card designs that leave a lasting impression on clients."
  },
  {
    title: "Brochure & Flyer Design",
    image: "/services/brochure.png",
    desc: "Creative brochures and flyers designed to promote your products and services effectively."
  },
  {
    title: "UI/UX Design",
    image: "/services/uiux.png",
    desc: "Modern and intuitive interface designs that enhance user experience and product usability."
  }
];

export default function GraphicDesigning() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen text-white overflow-hidden pb-20 relative">
        <BackgroundGlow />

        {/* HERO SECTION */}
        <section className="relative pt-[160px] pb-10 px-5 flex flex-col items-center justify-center text-center">
          <Reveal>
            <SectionHeading
              title="Graphic Design & Branding"
              highlight="Branding"
              noUnderline={true}
            />
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto mb-12 leading-relaxed">
              We create bold, unforgettable visual identities that tell your story and capture your audience&apos;s imagination. From logos to complete brand kits, we make you look legendary.
            </p>
          </Reveal>
        </section>

        {/* INTRO */}
        <section className="py-5 px-5 max-w-4xl mx-auto text-center">
          <Reveal>
            <SectionHeading title="Comprehensive Brand Design" highlight="Design" />
            <p className="text-gray-200 text-lg max-w-2xl mx-auto mt-4">
              Everything you need to build a consistent, professional, and impactful brand presence.
            </p>
          </Reveal>
        </section>

        {/* SERVICES GRID */}
        <section className="max-w-7xl mx-auto px-5 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {designServices.map((svc, idx) => (
              <Reveal key={idx} delay={0.1 * idx} fullHeight>
                <div className="group bg-white border border-gray-200 p-8 rounded-3xl transition-all duration-500 hover:border-[#1db6ff] hover:-translate-y-3 shadow-lg hover:shadow-[0_20px_50px_rgba(29,182,255,0.15)] flex flex-col h-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1db6ff]/0 to-[#1db6ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10 flex flex-col h-full items-center text-center">
                    <div className="mb-6 transform transition-transform duration-500 group-hover:scale-110">
                      <Image
                        src={svc.image}
                        alt={svc.title}
                        width={140}
                        height={140}
                        className="object-contain drop-shadow-sm h-[140px] w-auto"
                      />
                    </div>
                    <h3 className="text-2xl text-gray-900 font-bold mb-4">
                      {svc.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-5 relative flex justify-center">
          <div className="relative z-10 text-center max-w-4xl w-full bg-white border border-gray-200 p-12 md:p-20 rounded-[3.5rem] shadow-2xl backdrop-blur-md">
            <Reveal>
              <SectionHeading 
                title="Need Creative Designs for Your Brand?" 
                highlight="Your Brand?" 
                noUnderline={true} 
                textColor="text-gray-900" 
                className="mb-8"
              />
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                Let our designers craft stunning visuals that elevate your brand and make you stand out from the competition.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link href="/contact" className="primary-btn text-lg bg-[#00a5e0] text-white px-10 py-4 rounded-full font-bold shadow-[0_10px_25px_rgba(0,165,224,0.35)] hover:shadow-[0_12px_35px_rgba(0,165,224,0.5)] transition-all hover:scale-105">
                  Start Your Project
                </Link>
                <Link href="/services" className="primary-btn text-lg bg-[#00a5e0] text-white px-10 py-4 rounded-full font-bold shadow-[0_10px_25px_rgba(0,165,224,0.35)] hover:shadow-[0_12px_35px_rgba(0,165,224,0.5)] transition-all hover:scale-105">
                  Our Services
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}