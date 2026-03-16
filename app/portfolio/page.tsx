"use client";


import { motion } from "framer-motion";
import CountUp from "react-countup";
import Link from "next/link";
import Image from 'next/image';
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import BackgroundGlow from "../components/BackgroundGlow";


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
        <section className="relative w-full overflow-hidden">

          {/* Image */}
          <div className="relative w-full h-[350px] sm:h-[450px] md:h-[600px] lg:h-[750px]">
            <div className="absolute inset-0 bg-black/20"></div>
            <Image
              src="/portfolio.png"
              alt="FuzzAds Portfolio Banner"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Button */}
          <div className="absolute bottom-20 md:bottom-30 lg:bottom-40 left-1/2 -translate-x-1/2">
            <Link href="/contact">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#01b8c2] px-8 md:px-10 py-3 rounded-full font-semibold text-base md:text-lg text-white shadow-[0_5px_20px_rgba(1,184,194,0.4)] transition-all hover:shadow-[0_8px_25px_rgba(1,184,194,0.6)]"
                >
                  Get Started
                </motion.button>
              </motion.div>
            </Link>
          </div>

        </section>


        {/* SECTION 2 — PROJECT STATS */}
        <section className="py-20 text-center relative z-10">
          <div className="container mx-auto px-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#00a5e0] mb-2 tracking-wide">Projects</h2>
              <p className="text-gray-300 font-medium text-lg mb-16">Till Now we have completed</p>
            </motion.div>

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

        {/* SECTION 4 — CTA BUTTON */}
        <section className="pb-32 pt-10 flex justify-center relative z-10">
          <Link href="/contact">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "#01b8c2", color: "white" }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#01b8c2] border-none px-10 py-3 rounded-full font-semibold text-lg text-white shadow-[0_5px_20px_rgba(1,184,194,0.4)] transition-all hover:shadow-[0_8px_25px_rgba(1,184,194,0.6)]"
              >
                Get Started
              </motion.button>
            </motion.div>
          </Link>
        </section>




      </div>
      <Footer />
    </>
  );
}
 