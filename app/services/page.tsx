"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Reveal } from "@/app/components/Reveal";
import {
  FaCode, FaWordpress, FaShoppingCart, FaPaintBrush, FaTools,
  FaApple, FaAndroid, FaMobileAlt, FaDraftingCompass, FaRegSun,
  FaSearch, FaMapMarkerAlt, FaShareAlt, FaGoogle, FaBullhorn, FaPenNib, FaEnvelope,
  FaPencilAlt, FaPalette, FaCamera, FaIdCard, FaBookOpen, FaGamepad,
  FaArrowRight
} from "react-icons/fa";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import BackgroundGlow from "../components/BackgroundGlow";

// ----------------------------------------------------------------------
// DATA PAYLOADS
// ----------------------------------------------------------------------

const mainCategories = [
  {
    id: "web-dev",
    title: "Web Development",
    icon: <FaCode className="text-4xl text-[#00a5e0]" />,
    desc: "Lightning-fast, highly-responsive and conversion-optimized websites.",
    link: "/services/web-development"
  },
  {
    id: "app-dev",
    title: "App Development",
    icon: <FaMobileAlt className="text-4xl text-[#00a5e0]" />,
    desc: "Seamless, intuitive native and cross-platform mobile experiences.",
    link: "/services/app-development"
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: <FaBullhorn className="text-4xl text-[#00a5e0]" />,
    desc: "Data-driven campaigns that dominate search and social media.",
    link: "/services/digital-marketing"
  },
  {
    id: "graphic-design",
    title: "Graphic Design & Branding",
    icon: <FaPalette className="text-4xl text-[#00a5e0]" />,
    desc: "Striking visual identities that make your brand unforgettable.",
    link: "/services/graphic-branding"
  }
];

const webServices = [
  { icon: <FaCode />, title: "Custom Website Development", desc: "Tailored hard-coded solutions.", link: "/services/web-development" },
  { icon: <FaWordpress />, title: "WordPress Development", desc: "Flexible, manageable CMS sites.", link: "/services/web-development" },
  { icon: <FaShoppingCart />, title: "E-Commerce Development", desc: "High-converting online stores.", link: "/services/web-development" },
  { icon: <FaPaintBrush />, title: "Website Redesign", desc: "Modernize your legacy website.", link: "/services/web-development" },
  { icon: <FaTools />, title: "Maintenance & Support", desc: "Keeping your site secure & fast.", link: "/services/web-development" },
];

const appServices = [
  { icon: <FaApple />, title: "iOS App Development", desc: "Premium native apps for Apple ecosystem.", link: "/services/app-development" },
  { icon: <FaAndroid />, title: "Android App Development", desc: "Scalable apps for the Android market.", link: "/services/app-development" },
  { icon: <FaGamepad />, title: "Cross-Platform Development", desc: "One codebase, multiple platforms.", link: "/services/app-development" },
  { icon: <FaDraftingCompass />, title: "UI/UX Design for Apps", desc: "Intuitive, user-first interfaces.", link: "/services/app-development" },
  { icon: <FaRegSun />, title: "App Maintenance & Updates", desc: "Bug fixes and feature drops.", link: "/services/app-development" },
];

const marketingServices = [
  { icon: <FaSearch />, title: "Search Engine Optimization", desc: "Rank higher on Google organically.", link: "/services/digital-marketing" },
  { icon: <FaMapMarkerAlt />, title: "Local SEO", desc: "Dominating local search in your city.", link: "/services/digital-marketing" },
  { icon: <FaShareAlt />, title: "Social Media Marketing", desc: "Engaging your community.", link: "/services/digital-marketing" },
  { icon: <FaGoogle />, title: "Google Ads Management", desc: "High-ROI PPC campaigns.", link: "/services/digital-marketing" },
  { icon: <FaBullhorn />, title: "Meta Ads Management", desc: "Targeted Facebook & Instagram ads.", link: "/services/digital-marketing" },
  { icon: <FaPenNib />, title: "Content Marketing", desc: "Compelling copy that converts.", link: "/services/digital-marketing" },
  { icon: <FaEnvelope />, title: "Email Marketing", desc: "Automated nurture sequences.", link: "/services/digital-marketing" },
];

const designServices = [
  { icon: <FaPencilAlt />, title: "Logo Design", desc: "Unique, memorable brand marks.", link: "/services/graphic-branding" },
  { icon: <FaPalette />, title: "Brand Kit Creation", desc: "Cohesive colors, typography, and assets.", link: "/services/graphic-branding" },
  { icon: <FaCamera />, title: "Social Media Creatives", desc: "Scroll-stopping daily posts.", link: "/services/graphic-branding" },
  { icon: <FaIdCard />, title: "Visiting Card Design", desc: "Professional networking essentials.", link: "/services/graphic-branding" },
  { icon: <FaBookOpen />, title: "Brochure & Flyer Design", desc: "High-quality print collateral.", link: "/services/graphic-branding" },
  { icon: <FaDraftingCompass />, title: "UI/UX Design", desc: "Digital product prototyping.", link: "/services/graphic-branding" },
];

const processSteps = [
  { id: 1, title: "Strategy", desc: "We analyze your goals and market." },
  { id: 2, title: "Design", desc: "We craft stunning visual prototypes." },
  { id: 3, title: "Development", desc: "We code and rigorously test." },
  { id: 4, title: "Launch & Growth", desc: "We deploy and drive traffic." },
];

// ----------------------------------------------------------------------
// PAGE COMPONENT
// ----------------------------------------------------------------------

export default function ServicesPage() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Account for fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (<>
    <Navbar />
    <div className="min-h-screen text-white overflow-hidden pb-20 relative">
      <BackgroundGlow />

      {/* 1. HERO SECTION */}
      <section className="relative pt-[160px] pb-20 px-5 flex flex-col items-center justify-center text-center">

        <Reveal>
          <motion.h1
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Our <span className="text-[#1db6ff]">Services</span>
          </motion.h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            From funky web design to hyper-targeted SEO, we deliver the technical firepower and creative spark to make your business unstoppable in the digital landscape.
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <Link href="/contact" className="inline-block primary-btn text-lg">
            Start Your Project
          </Link>
        </Reveal>
      </section>

      {/* 2. SERVICES OVERVIEW SECTION */}
      <section className="py-20 px-5 max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 relative pb-4 inline-block">
              Core Capabilities
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#00a5e0] rounded-full"></span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mainCategories.map((category, idx) => (
            <Reveal key={category.id} delay={0.1 * idx} fullHeight>
              <div
                onClick={() => scrollToSection(category.id)}
                className="group bg-white border border-gray-200 p-8 rounded-3xl cursor-pointer transition-all duration-500 hover:border-[#00a5e0] hover:-translate-y-3 shadow-lg hover:shadow-[0_20px_50px_rgba(29,182,255,0.15)] flex flex-col h-full relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#1db6ff]/0 to-[#1db6ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="mb-6 transform transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3 origin-left">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl text-gray-900 font-bold mb-3">{category.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-8 flex-grow">{category.desc}</p>
                  <div className="flex items-center text-[#1db6ff] font-semibold text-sm group-hover:translate-x-2 transition-transform duration-300 mt-auto">
                    Explore Services <FaArrowRight className="ml-2" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* REUSABLE GRID COMPONENT BUILDER */}
      <div className="max-w-7xl mx-auto px-5 space-y-32 py-10">

        {/* 3. WEB DEVELOPMENT */}
        <section id="web-dev" className="scroll-m-32">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-6">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Web <span className="text-[#1db6ff]">Development</span></h2>
                <p className="text-gray-400 max-w-2xl">High-performance digital experiences built for speed, scale, and conversion.</p>
              </div>
              <Link href="/services/web-development" className="text-[#1db6ff] hover:text-white transition-colors duration-300 flex items-center gap-2 mt-4 md:mt-0 font-medium">
                View Service Details <FaArrowRight />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {webServices.map((svc, idx) => (
              <Reveal key={idx} delay={0.1 * idx} fullHeight>
                <Link href={svc.link} className="block group bg-white border border-gray-200 p-6 rounded-2xl transition-all duration-300 hover:border-[#1db6ff] hover:-translate-y-3 shadow-md hover:shadow-[0_15px_30px_rgba(29,182,255,0.15)] h-full">
                  <div className="flex items-start gap-4">
                    <div className="text-2xl text-[#1db6ff] bg-[#1db6ff]/10 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      {svc.icon}
                    </div>
                    <div>
                      <h4 className="text-lg text-gray-900 font-bold mb-1 group-hover:text-[#1db6ff] transition-colors">{svc.title}</h4>
                      <p className="text-gray-600 text-sm">{svc.desc}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4. APP DEVELOPMENT */}
        <section id="app-dev" className="scroll-m-32  py-24">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-6">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-4">App <span className="text-[#1db6ff]">Development</span></h2>
                <p className="text-gray-400 max-w-2xl">Beautiful native and cross-platform mobile apps your users will love.</p>
              </div>
              <Link href="/services/app-development" className="text-[#1db6ff] hover:text-white transition-colors duration-300 flex items-center gap-2 mt-4 md:mt-0 font-medium">
                View Service Details <FaArrowRight />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appServices.map((svc, idx) => (
              <Reveal key={idx} delay={0.1 * idx} fullHeight>
                <Link href={svc.link} className="block group bg-white border border-gray-200 p-6 rounded-2xl transition-all duration-300 hover:border-[#1db6ff] hover:-translate-y-3 shadow-md hover:shadow-[0_15px_30px_rgba(29,182,255,0.15)] h-full">
                  <div className="flex items-start gap-4">
                    <div className="text-2xl text-[#1db6ff] bg-[#1db6ff]/10 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      {svc.icon}
                    </div>
                    <div>
                      <h4 className="text-lg text-gray-900 font-bold mb-1 group-hover:text-[#1db6ff] transition-colors">{svc.title}</h4>
                      <p className="text-gray-600 text-sm">{svc.desc}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 5. DIGITAL MARKETING */}
        <section id="digital-marketing" className="scroll-m-32">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-6">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Digital <span className="text-[#1db6ff]">Marketing</span></h2>
                <p className="text-gray-400 max-w-2xl">Data-driven strategies that capture attention and drive revenue.</p>
              </div>
              <Link href="/services/digital-marketing" className="text-[#1db6ff] hover:text-white transition-colors duration-300 flex items-center gap-2 mt-4 md:mt-0 font-medium">
                View Service Details <FaArrowRight />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketingServices.map((svc, idx) => (
              <Reveal key={idx} delay={0.1 * idx} fullHeight>
                <Link
                  href={svc.link}
                  className="block group bg-white border border-gray-200 p-6 rounded-2xl transition-all duration-300 hover:border-[#1db6ff] hover:-translate-y-3 shadow-md hover:shadow-[0_15px_30px_rgba(29,182,255,0.15)] h-full"
                >
                  <div className="flex items-start gap-4">

                    <div className="text-2xl text-[#1db6ff] bg-[#1db6ff]/10 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      {svc.icon}
                    </div>

                    <div>
                      <h4 className="text-lg text-gray-900 font-bold mb-1 group-hover:text-[#1db6ff] transition-colors">
                        {svc.title}
                      </h4>

                      <p className="text-gray-600 text-sm">
                        {svc.desc}
                      </p>
                    </div>

                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 6. GRAPHIC DESIGNING & BRANDING */}
        <section id="graphic-design" className="scroll-m-32  py-24">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-6">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Graphic Design <span className="text-[#1db6ff]">& Branding</span></h2>
                <p className="text-gray-400 max-w-2xl">Aesthetics that embody your core values and captivate your audience.</p>
              </div>
              <Link href="/services/graphic-branding" className="text-[#1db6ff] hover:text-white transition-colors duration-300 flex items-center gap-2 mt-4 md:mt-0 font-medium">
                View Service Details <FaArrowRight />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {designServices.map((svc, idx) => (
              <Reveal key={idx} delay={0.1 * idx} fullHeight>
                <Link href={svc.link} className="block group bg-white border border-gray-200 p-6 rounded-2xl transition-all duration-300 hover:border-[#1db6ff] hover:-translate-y-3 shadow-md hover:shadow-[0_15px_30px_rgba(29,182,255,0.15)] flex items-center gap-5 h-full">
                  <div className="text-2xl text-[#1db6ff] bg-[#1db6ff]/10 p-4 rounded-full group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300 flex-shrink-0">
                    {svc.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-[#1db6ff] transition-colors">{svc.title}</h4>
                    <p className="text-gray-600 text-sm">{svc.desc}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

      </div>

      {/* 7. HOW WE WORK (PROCESS) */}
      <section className="py-24 px-5 bg-black/20 relative mt-10 border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our <span className="text-[#1db6ff]">Process</span></h2>
            <p className="text-gray-400 mb-16 max-w-2xl mx-auto">A proven framework designed to turn your big ideas into measurable success.</p>
          </Reveal>

          <div className="flex flex-col md:flex-row justify-between relative">
            {/* Desktop Connecting Line */}
            <div className="hidden md:block absolute top-[40px] left-[10%] right-[10%] h-[2px] bg-white/10 z-0">
              <motion.div
                className="h-full bg-[#1db6ff]"
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
              />
            </div>

            {processSteps.map((step, idx) => (
              <Reveal key={step.id} delay={0.3 + (idx * 0.2)}>
                <div className="relative z-10 flex flex-col items-center flex-1 mb-10 md:mb-0 px-4">
                  <div className="w-20 h-20 rounded-full bg-[#0b0b0b] border-2 border-[#1db6ff] flex items-center justify-center text-3xl font-bold text-[#1db6ff] mb-6 shadow-[0_0_20px_rgba(29,182,255,0.2)] group hover:scale-110 hover:bg-[#1db6ff] hover:text-white transition-all duration-300 cursor-default">
                    {step.id}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm max-w-[200px]">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION */}
      <section className="py-24 px-5 relative flex justify-center">

        <div className="relative z-10 text-center max-w-3xl w-full bg-white border border-gray-200 p-10 md:p-16 rounded-[3rem] shadow-xl backdrop-blur-md">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Let’s Build Something <br className="hidden md:block" /> <span className="text-[#1db6ff]">Amazing Together</span></h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-xl text-gray-600 mb-10">Stop blending in. Partner with us to create a digital presence that commands attention and converts visitors.</p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="flex flex-col sm:flex-row justify-center gap-5">
              <Link href="/contact" className="primary-btn text-lg bg-[#00a5e0]">
                Start Your Project
              </Link>
              <Link href="/about" className="primary-btn text-lg">
                About Our Agency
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
