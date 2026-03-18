"use client";


import { motion } from "framer-motion";
import CountUp from "react-countup";
import Link from "next/link";
import Image from 'next/image';
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import BackgroundGlow from "../components/BackgroundGlow";

import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";


export default function PortfolioPage() {
  const projects = [
    { id: 1, title: "Project Name", isMain: true },
    { id: 2, isPlaceholder: true },
    { id: 3, isPlaceholder: true },
    { id: 4, isPlaceholder: true },
    { id: 5, isPlaceholder: true },
    { id: 6, isPlaceholder: true },
    { id: 7, isPlaceholder: true },
    { id: 8, isPlaceholder: true },
  ];

  return (
    <>
      <div className="text-white min-h-screen pt-28.75 relative">
        <BackgroundGlow />
        <Navbar />

        {/* HERO SECTION */}
        <section className="relative pt-[160px] pb-20 px-5 flex flex-col items-center justify-center text-center">
          <SectionHeading title="Our Portfolio" highlight="Portfolio" noUnderline={true} />

          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto mb-10 leading-relaxed">
              Explore our journey of transforming bold ideas into high-impact digital realities. From creative branding to complex development, we build for success.
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <Link href="/contact" className="inline-block bg-[#01b8c2] px-10 py-4 rounded-full font-bold text-lg text-white shadow-[0_5px_20px_rgba(1,184,194,0.4)] transition-all hover:scale-105 hover:shadow-[0_8px_30px_rgba(1,184,194,0.6)]">
              Start Your Journey
            </Link>
          </Reveal>
        </section>


        {/* SECTION 2 — PROJECT STATS */}
        <section className="py-20 text-center relative z-10">
          <div className="container mx-auto px-5">
              <SectionHeading title="Projects" highlight="Projects" />

            <div className="flex flex-wrap justify-center gap-12 md:gap-32 items-center">

              {/* Stat 1 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col items-center"
              >
                <h3 className="text-5xl md:text-6xl font-extrabold text-[#00a5e0] mb-2">
                  <CountUp end={30} enableScrollSpy scrollSpyOnce />+
                </h3>
                <p className="text-lg font-semibold text-gray-300">Happy Clients</p>
              </motion.div>

              {/* Stat 2 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col items-center"
              >
                <h3 className="text-5xl md:text-6xl font-extrabold text-white mb-2">
                  <CountUp end={50} enableScrollSpy scrollSpyOnce />+
                </h3>
                <p className="text-lg font-semibold text-gray-300">Projects</p>
              </motion.div>

              {/* Stat 3 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col items-center"
              >
                <h3 className="text-5xl md:text-6xl font-extrabold text-[#00a5e0] mb-2">
                  <CountUp end={10} enableScrollSpy scrollSpyOnce /> Years
                </h3>
                <p className="text-lg font-semibold text-gray-300">Working Experience</p>
              </motion.div>

            </div>
          </div>
        </section>

        {/* SECTION 3 — PROJECT GRID */}
        <section className="py-20 relative z-10">
          <div className="container mx-auto px-5 max-w-[1200px]">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className={`rounded-[20px] aspect-3/4 flex flex-col items-center justify-center p-6 shadow-lg transition-all ${project.isMain
                    ? "bg-white border border-gray-200"
                    : "bg-gray-50 border border-gray-200"
                    }`}
                >
                  {project.isMain ? (
                    <div className="w-full h-full flex flex-col justify-end items-center pb-4 gap-5">
                      <h3 className="text-gray-900 font-bold text-xl md:text-2xl text-center">Project Name</h3>
                      <div className="group cursor-pointer">
                        <button className="border border-gray-300 text-gray-700 rounded-full px-6 py-2 flex items-center gap-2 font-medium transition-colors group-hover:bg-[#00a5e0] group-hover:border-[#00a5e0] group-hover:text-white">
                          Check Out
                          <motion.span
                            initial={{ x: 0 }}
                            whileHover={{ x: 5 }}
                            className="text-lg leading-none"
                          >
                            →
                          </motion.span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full opacity-0">
                      {/* Placeholder for images */}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="py-24 px-5 relative flex justify-center z-10">
          <div className="relative z-10 text-center max-w-4xl w-full bg-white border border-gray-200 p-12 md:p-20 rounded-[3.5rem] shadow-2xl backdrop-blur-md">
            <SectionHeading 
              title="Let's Build Something Amazing Together" 
              highlight="Amazing Together" 
              noUnderline={true} 
              textColor="text-gray-900" 
              className="mb-8"
            />
            <Reveal delay={0.2}>
              <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                Stop blending in. Partner with us to create a digital presence that commands attention and converts visitors.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link href="/contact" className="primary-btn text-lg bg-[#00a5e0] text-white px-10 py-4 rounded-full font-bold transition-all hover:scale-105 shadow-[0_10px_25px_rgba(0,165,224,0.3)] flex items-center justify-center">
                  Start Your Project
                </Link>
                <Link href="/services" className="primary-btn text-lg bg-[#00a5e0] text-white px-10 py-4 rounded-full font-bold transition-all hover:scale-105 shadow-[0_10px_25px_rgba(0,165,224,0.3)] flex items-center justify-center">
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
 