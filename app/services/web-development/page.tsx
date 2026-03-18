"use client";


import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/app/components/Reveal";
import { SectionHeading } from "@/app/components/SectionHeading";
import Footer from "../../components/Footer";
import Navbar from "@/app/components/Navbar";
import BackgroundGlow from "../../components/BackgroundGlow";


const webServices = [
  {
    title: "Custom Website Development",
    image: "/services/custom-web2.png",
    desc: "Fully customized websites built using modern technologies like React and Next.js to deliver speed, scalability, and performance."
  },
  {
    title: "WordPress Development",
    image: "/services/wordpress.png",
    desc: "Professional WordPress websites that allow businesses to easily manage content while maintaining strong performance and modern design."
  },
  {
    title: "E-Commerce Development",
    image: "/services/ecommerce1.png",
    desc: "Secure and scalable online stores with payment integration, product management, and optimized checkout experiences."
  },
  {
    title: "Website Redesign",
    image: "/services/redesign1.png",
    desc: "Transform outdated websites into modern digital experiences with improved UI, speed, and better user engagement."
  },
  {
    title: "Website Maintenance & Support",
    image: "/services/maintenance.png",
    desc: "Continuous website updates, security monitoring, bug fixes, and performance optimization."
  }
];

export default function WebDevelopment() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen text-white overflow-hidden pb-20 relative">
        <BackgroundGlow />

        {/* HERO SECTION */}
        <section className="relative pt-[160px] pb-10 px-5 flex flex-col items-center justify-center text-center">
          <SectionHeading title="Web Development" highlight="Development" noUnderline={true} />

          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto mb-10 leading-relaxed">
              We build lightning-fast, conversion-optimized websites that are as beautiful as they are functional. Our development team combines cutting-edge tech with funky design to make your brand stand out.
            </p>
          </Reveal>
        </section>

        {/* INTRO */}
        <section className="py-5 px-5 max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-gray-400 text-lg leading-relaxed mb-16">
              At FuzzAds, we specialize in creating modern, high-performance
              websites designed to support business growth. Our development
              team focuses on performance, security, scalability, and user
              experience to ensure your website not only looks great but also
              performs exceptionally.
            </p>
          </Reveal>
        </section>

        {/* SERVICES GRID */}
        <section className="max-w-7xl mx-auto px-5 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {webServices.map((svc, idx) => (
              <Reveal key={idx} delay={0.1 * idx} fullHeight>
                <div className="group bg-white border border-gray-200 p-8 rounded-3xl transition-all duration-500 hover:border-[#1db6ff] hover:-translate-y-3 shadow-lg hover:shadow-[0_20px_50px_rgba(29,182,255,0.15)] flex flex-col h-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1db6ff]/0 to-[#1db6ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10 flex flex-col h-full items-center text-center">
                    <div className="mb-6 transform transition-transform duration-500 group-hover:scale-110">
                      <Image
                        src={svc.image}
                        alt={svc.title}
                        width={220}
                        height={220}
                        className="object-contain drop-shadow-sm h-[220px] w-auto"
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
                title="Ready to Build Your Website?" 
                highlight="Website?" 
                noUnderline={true} 
                textColor="text-gray-900" 
                className="mb-8"
              />
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                Let our expert developers create a powerful digital platform that represents your brand and drives business growth.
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
