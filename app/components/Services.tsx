"use client";

import Image from "next/image";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { useRouter } from "next/navigation";

interface Service {
  title: string;
  description: string;
  image: string;
  link: string;
}

const services: Service[] = [
  {
    title: "Web Development",
    description:
      "Lightning-fast, hyper-responsive, and visually stunning.",
    image: "/Web.png",
    link: "/services/web-development",
  },
  {
    title: "App Development",
    description:
      "Pocket-sized experiences your users will love.",
    image: "/App.png",
    link: "/services/app-development",
  },
  {
    title: "SEO",
    description:
      "Climb the ranks and get found by the people who matter.",
    image: "/seo.png",
    link: "/services/seo",
  },
  {
    title: "Digital Marketing",
    description:
      "Campaigns that grab attention and drive real conversions.",
    image: "/digital.png",
    link: "/services/digital-marketing",
  },
];

export default function ServicesSection() {
  const router = useRouter();

  return (
    <section className="py-24 px-5">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <SectionHeading title="Our Services" highlight="Services" />

        <Reveal delay={0.2}>
          <p className="text-center text-gray-200 text-lg max-w-2xl mx-auto mb-16 leading-relaxed">
            We build powerful digital experiences that help brands grow,
            scale, and dominate in competitive markets.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full ">
          {services.map((service, index) => (
            <Reveal key={index} delay={0.2 + index * 0.1} fullHeight>
              <div
                className="group relative bg-white border border-gray-200 rounded-[2rem] p-8 md:p-10 cursor-pointer transition-all duration-500 overflow-hidden hover:-translate-y-4 shadow-lg hover:shadow-[0_20px_50px_rgba(29,182,255,0.15)] hover:border-4 hover:border-[#00a5e0] flex flex-col items-start h-full"
                onClick={() => router.push(service.link)}
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(29,182,255,0.12),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                
                <div className="relative z-10 mb-6 w-[70px] h-[70px] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-contain"
                  />
                </div>

                <h3 className="relative z-10 text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#00a5e0] transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="relative z-10 text-[15px] text-gray-500 leading-relaxed font-medium">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}