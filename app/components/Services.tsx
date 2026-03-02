"use client";

import Image from "next/image";

const services = [
  {
    title: "Web Development",
    description:
      "Lightning-fast, hyper-responsive, and visually stunning.",
    image: "/Web.png",
  },
  {
    title: "App Development",
    description:
      "Pocket-sized experiences your users will love.",
    image: "/App.png",
  },
  {
    title: "SEO",
    description:
      "Climb the ranks and get found by the people who matter.",
    image: "/seo.png",
  },
  {
    title: "Digital Marketing",
    description:
      "Campaigns that grab attention and drive real conversions.",
    image: "/digital.png",
  },
];

export default function ServicesSection() {
  const instagramUrl = "https://instagram.com/YOUR_INSTAGRAM_USERNAME";

  return (
    <section className="services-section">
      <div className="services-container">
        <h2 className="services-title">Our Services</h2>

        <p className="services-subtitle">
          We build powerful digital experiences that help brands grow,
          scale, and dominate in competitive markets.
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card"
              onClick={() => window.open(instagramUrl, "_blank")}
            >
              <div className="service-icon">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={110}
                  height={110}
                />
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}