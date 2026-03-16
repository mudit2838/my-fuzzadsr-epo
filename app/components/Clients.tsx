"use client";

import CountUp from "react-countup";
import { Reveal } from "./Reveal";

export default function Clients() {
    return (
        <section className="clients-section">

            {/* Heading */}
            <Reveal>
                <h2 className="section-title">Our Clients</h2>
                <div className="underline"></div>
            </Reveal>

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
            <div className="stats-container ">
                <Reveal delay={0.2} width="fit-content">
                    <div className="stat ">
                        <h3> 
                           
                            <CountUp
                                end={30}
                                duration={3.5}
                                enableScrollSpy
                                scrollSpyDelay={200}
                            />
                            +
                        </h3>
                        <p>Happy Clients</p>
                    </div>
                </Reveal>

                <Reveal delay={0.4} width="fit-content">
                    <div className="stat">
                        <h3>
                            <CountUp
                                end={50}
                                duration={3.5}
                                enableScrollSpy
                                scrollSpyDelay={200}
                            />
                            +
                        </h3>
                        <p>Projects</p>
                    </div>
                </Reveal>

                <Reveal delay={0.6} width="fit-content">
                    <div className="stat">
                        <h3>
                            <CountUp
                                end={10}
                                duration={3.5}
                                enableScrollSpy
                                scrollSpyDelay={200}
                            />
                            {""}+ Years
                        </h3>
                        <p>Working Experience</p>
                    </div>
                </Reveal>
            </div>

        </section>
    );
}