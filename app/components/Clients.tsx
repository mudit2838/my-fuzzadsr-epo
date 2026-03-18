"use client";

import CountUp from "react-countup";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { FaUsers, FaProjectDiagram, FaBriefcase } from "react-icons/fa";

export default function Clients() {
    return (
        <section className="clients-section">

            {/* Heading */}
            <SectionHeading title="Our Clients" highlight="Clients" />

            <Reveal delay={0.3}>
                <p className="clients-subtext">
                    We proudly collaborate with visionary brands and growing businesses,
                    delivering impactful digital solutions that drive real results.
                </p>
            </Reveal>

            {/* Clients Slider */}
            <Reveal delay={0.4}>
                <div className="clients-slider">
                    <div className="clients-track">
                        {[...Array(6)].map((_, index) => (
                            <div key={index} className="client-card">
                                <img src="/Growwnest-logo.png" alt="Growwnest Logo" />
                            </div>
                        ))}

                        {/* Duplicate for infinite effect */}
                        {[...Array(6)].map((_, index) => (
                            <div key={"dup-" + index} className="client-card">
                                <img src="/Growwnest-logo.png" alt="Growwnest Logo" />
                            </div>
                        ))}
                    </div>
                </div>
            </Reveal>

            {/* Stats */}
            <div className="w-full max-w-6xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
                <Reveal delay={0.2} fullHeight>
                    <div className="group relative bg-white border border-gray-200 p-6 rounded-2xl transition-all duration-300 hover:border-[#00a5e0] hover:-translate-y-2 shadow-md hover:shadow-[0_15px_30px_rgba(0,165,224,0.15)] h-full overflow-hidden">
                        <div className="flex items-start gap-5 relative z-10 text-left">
                            <div className="text-3xl text-[#00a5e0] bg-[#00a5e0]/10 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                                <FaUsers />
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-1 group-hover:text-[#00a5e0] transition-colors duration-300">
                                    <CountUp end={30} duration={3.5} enableScrollSpy scrollSpyDelay={200} />+
                                </h3>
                                <p className="text-gray-500 text-sm font-medium leading-relaxed">Partnering with brands that lead the market.</p>
                            </div>
                        </div>
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,165,224,0.05),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    </div>
                </Reveal>

                <Reveal delay={0.4} fullHeight>
                    <div className="group relative bg-white border border-gray-200 p-6 rounded-2xl transition-all duration-300 hover:border-[#00a5e0] hover:-translate-y-2 shadow-md hover:shadow-[0_15px_30px_rgba(0,165,224,0.15)] h-full overflow-hidden">
                        <div className="flex items-start gap-5 relative z-10 text-left">
                            <div className="text-3xl text-[#00a5e0] bg-[#00a5e0]/10 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                                <FaProjectDiagram />
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-1 group-hover:text-[#00a5e0] transition-colors duration-300">
                                    <CountUp end={50} duration={3.5} enableScrollSpy scrollSpyDelay={200} />+
                                </h3>
                                <p className="text-gray-500 text-sm font-medium leading-relaxed">Proven track record of digital excellence.</p>
                            </div>
                        </div>
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,165,224,0.05),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    </div>
                </Reveal>

                <Reveal delay={0.6} fullHeight>
                    <div className="group relative bg-white border border-gray-200 p-6 rounded-2xl transition-all duration-300 hover:border-[#00a5e0] hover:-translate-y-2 shadow-md hover:shadow-[0_15px_30px_rgba(0,165,224,0.15)] h-full overflow-hidden">
                        <div className="flex items-start gap-5 relative z-10 text-left">
                            <div className="text-3xl text-[#00a5e0] bg-[#00a5e0]/10 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                                <FaBriefcase />
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-1 group-hover:text-[#00a5e0] transition-colors duration-300">
                                    <CountUp end={10} duration={3.5} enableScrollSpy scrollSpyDelay={200} />+
                                </h3>
                                <p className="text-gray-500 text-sm font-medium leading-relaxed">A decade of mastering the digital craft.</p>
                            </div>
                        </div>
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,165,224,0.05),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    </div>
                </Reveal>
            </div>

        </section>
    );
}