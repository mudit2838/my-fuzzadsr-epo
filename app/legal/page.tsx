import { Reveal } from "@/app/components/Reveal";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackgroundGlow from "../components/BackgroundGlow";
import Link from "next/link";
import { FaShieldAlt, FaFileContract, FaUndoAlt, FaArrowRight } from "react-icons/fa";

export default function LegalPage() {
  const legalPages = [
    {
      title: "Privacy Policy",
      desc: "Learn how we collect, use, and protect your data.",
      icon: <FaShieldAlt className="text-4xl text-[#00a5e0]" />,
      link: "/legal/privacy-policy"
    },
    {
      title: "Terms & Conditions",
      desc: "The rules, guidelines, and agreements for using our services.",
      icon: <FaFileContract className="text-4xl text-[#00a5e0]" />,
      link: "/legal/terms-conditions"
    },
    {
      title: "Refund Policy",
      desc: "Details on our refund process, eligibility, and exceptions.",
      icon: <FaUndoAlt className="text-4xl text-[#00a5e0]" />,
      link: "/legal/refund-policy"
    }
  ];

  return (
    <>
      <Navbar />
      <div className="text-white min-h-screen pt-[160px] pb-24 relative overflow-hidden">
        <BackgroundGlow />
        
        {/* HERO */}
        <section className="relative px-5 flex flex-col items-center justify-center text-center mb-20">
          <Reveal>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Our <span className="text-[#00a5e0]">Legal</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about our legal policies, your privacy, and our terms of service.
            </p>
          </Reveal>
        </section>

        {/* CARDS */}
        <section className="px-5 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {legalPages.map((page, idx) => (
              <Reveal key={idx} delay={0.1 * idx} fullHeight>
                <Link href={page.link} className="block group bg-white border border-gray-200 p-8 rounded-3xl transition-all duration-500 hover:border-[#00a5e0] hover:-translate-y-3 shadow-lg hover:shadow-[0_20px_50px_rgba(0,165,224,0.15)] flex flex-col h-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#00a5e0]/0 to-[#00a5e0]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="mb-6 transform transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3 origin-left">
                      {page.icon}
                    </div>
                    <h3 className="text-2xl text-gray-900 font-bold mb-3 group-hover:text-[#00a5e0] transition-colors">{page.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-8 flex-grow">{page.desc}</p>
                    <div className="flex items-center text-[#00a5e0] font-semibold text-sm group-hover:translate-x-2 transition-transform duration-300 mt-auto">
                      Read Policy <FaArrowRight className="ml-2" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
