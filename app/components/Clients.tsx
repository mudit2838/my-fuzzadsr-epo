"use client";

import CountUp from "react-countup";

export default function Clients() {
  return (
    <section className="clients-section">

      {/* Heading */}
      <h2 className="section-title">Our Clients</h2>
        <div className="underline"></div>

    <p className="clients-subtext">
        We proudly collaborate with visionary brands and growing businesses,
        delivering impactful digital solutions that drive real results.
    </p>

      {/* Clients Slider */}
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

      {/* Stats */}
      <div className="stats-container">
        <div className="stat">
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

        <div className="stat">
            <h3>
            <CountUp
                end={10}
                duration={3.5}
                enableScrollSpy
                scrollSpyDelay={200}
            />
            {" "}+ Years
            </h3>
            <p>Working Experience</p>
        </div>
        </div>

    </section>
  );
}