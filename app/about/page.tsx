
import About from "../components/About";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Link from "next/link";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";



export default function AboutPage() {
  return (
    <div className="text-white min-h-screen pt-24 relative">
      <Navbar />
      <About />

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
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">Stop blending in. Partner with us to create a digital presence that commands attention and converts visitors.</p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link href="/contact" className="primary-btn text-lg bg-[#00a5e0] text-white px-10 py-4 rounded-full shadow-[0_10px_25px_rgba(0,165,224,0.35)] hover:shadow-[0_12px_35px_rgba(0,165,224,0.5)] font-bold transition-all hover:scale-105 flex items-center justify-center">
                Start Your Project
              </Link>
              <Link href="/services" className="primary-btn text-lg bg-[#00a5e0] text-white px-10 py-4 rounded-full shadow-[0_10px_25px_rgba(0,165,224,0.35)] hover:shadow-[0_12px_35px_rgba(0,165,224,0.5)] font-bold transition-all hover:scale-105 flex items-center justify-center">
                Our Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}