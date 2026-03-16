import { Reveal } from "./Reveal";
import { FaRocket, FaLightbulb, FaHandshake, FaChartLine } from "react-icons/fa";

export default function About() {
  const team = [
    { name: "Hritik Singh", role: "Operational Head", img: "/team/mk photo.png" },
    { name: "Anshul Shokhanda", role: "Sales Head", img: "/team/mk photo.png" },
    { name: "Mudit Chauhan", role: "App Developer", img: "/team/mk photo.png" },
    { name: "Saksham Gahlaut", role: "Web Developer", img: "/team/sksm.png" },
  ];

  const values = [
    {
      icon: <FaRocket className="text-3xl" />,
      title: "Innovation",
      desc: "Cutting-edge solutions that keep you ahead of the curve."
    },
    {
      icon: <FaLightbulb className="text-3xl" />,
      title: "Creativity",
      desc: "Unique brand identities that tell a compelling story."
    },
    {
      icon: <FaChartLine className="text-3xl" />,
      title: "Results",
      desc: "Data-driven strategies focused on measurable growth."
    },
    {
      icon: <FaHandshake className="text-3xl" />,
      title: "Partnership",
      desc: "Dedicated support as an extension of your team."
    }
  ];

  return (
    <>
    
      <section id="about" className="relative overflow-hidden scroll-mt-24">

        <div
          className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`, backgroundSize: '40px 40px' }}
        ></div>

        {/* HERO */}

        <Reveal>
          <div className="relative h-screen w-full overflow-hidden group">

            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              style={{ backgroundImage: "url('/about-fuzz.png')" }}
            />

            <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0b]/30 via-[#0b0b0b]/60 to-[#0b0b0b]"></div>

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#00000000_40%,#0b0b0b_90%)]"></div>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 drop-shadow-[0_4px_20px_rgba(0,165,224,0.5)] tracking-tighter">
                About <span className="text-[#00a5e0]">FuzzAds</span>
              </h1>

              <p className="text-xl md:text-3xl text-gray-100 max-w-4xl drop-shadow-xl font-medium mb-14 leading-tight">
                We bridge the gap between imagination and digital reality.
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-4 px-12 py-6 bg-white text-[#0b0b0b] font-semibold text-lg rounded-3xl hover:bg-[#00a5e0] hover:text-white transition-all duration-300 ease-out shadow-[0_0_30px_rgba(0,165,224,0.4)] hover:shadow-[0_0_40px_rgba(0,165,224,0.5)] group-hover:scale-105"
              >
                Let’s Build Something Legendary
                <FaRocket className="text-2xl" />
              </a>

            </div>

            {/* <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/70">
              <span className="text-xs tracking-[0.3em] font-medium">SCROLL TO DISCOVER</span>
              <div className="w-px h-14 bg-gradient-to-b from-transparent via-white/60 to-transparent" />
            </div> */}

          </div>
        </Reveal>

        {/* CONTENT */}

        <div className="max-w-7xl mx-auto px-5 space-y-32 py-20 relative z-10">

          {/* STORY */}

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <Reveal fullHeight>
              <div className="space-y-8 bg-white backdrop-blur-md shadow-lg border border-gray-100 p-10 md:p-14 rounded-3xl h-full flex flex-col justify-center">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 relative w-fit">
                  <span className="text-[#26017b]">Our</span>&nbsp;
                  <span className="text-[#00a5e0]">Story</span>
                  <span className="absolute -bottom-2 left-0 w-full h-[3px] bg-[#00a5e0] rounded-full"></span>
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed py-1">
                  FuzzAds is a creative digital agency dedicated to helping businesses grow through innovative technology and modern marketing strategies.
                </p>

                <div className="bg-gray-50 border border-gray-200 p-10 rounded-3xl italic">
                  <p className="text-gray-700 leading-relaxed">
                    "Our mission is simple: transform every brand&apos;s unique story into impactful digital experiences that help businesses stand out and succeed."
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2} fullHeight>
              <div className="relative group h-full">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#00a5e0] to-[#26017b] rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>

                <div className="relative bg-white shadow-lg backdrop-blur-md border border-gray-100 p-10 md:p-14 rounded-3xl text-gray-600 space-y-8 text-lg h-full flex flex-col justify-center">
                  <p>
                    We build powerful digital solutions—from websites and mobile apps to SEO and marketing campaigns—that attract the right audience and drive real results.
                  </p>

                  <p>
                    By combining deep technical expertise with a funky, creative approach, we ensure that your digital presence is not just functional, but unforgettable.
                  </p>
                </div>
              </div>
            </Reveal>

          </div>

          {/* TEAM */}

          <section id="about" className="scroll-mt-24 py-20">

            <Reveal>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Meet The <span className="text-[#00a5e0]">Visionaries</span>
                </h2>

                <p className="text-xl text-gray-400 max-w-2xl mx-auto block mt-4">
                  The technical firepower and creative spark behind your next big digital win.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="max-w-4xl mx-auto bg-white shadow-xl backdrop-blur-md border border-gray-200 p-10 md:p-12 rounded-3xl group hover:border-[#00a5e0] transition-all duration-500 mb-12 hover:shadow-[0_20px_50px_rgba(0,165,224,0.15)] hover:-translate-y-2">

                <div className="flex flex-col md:flex-row items-center gap-10 text-center md:text-left">

                  <div className="w-56 h-56 rounded-3xl overflow-hidden border-4 border-[#00a5e0]/20 shadow-xl flex-shrink-0 group-hover:border-[#00a5e0] transition-colors duration-500">
                    <img
                      src="/team/mk photo.png"
                      alt="Pratham Chaudhary - Founder & CEO"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>

                  <div>
                    <p className="text-[#00a5e0] font-black tracking-[0.25em] uppercase text-sm mb-3">
                      Founder & CEO
                    </p>

                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                      Pratham Chaudhary
                    </h3>

                    <p className="text-gray-600 text-lg">
                      "Turning bold ideas into unforgettable digital experiences since day one."
                    </p>
                  </div>

                </div>

              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {team.map((member, idx) => (

                <Reveal key={idx} delay={0.15 * idx} fullHeight>

                  <div className="group bg-white shadow-lg border border-gray-200 hover:border-[#00a5e0] p-8 rounded-3xl text-center transition-all duration-500 ease-out hover:-translate-y-3 h-full flex flex-col hover:shadow-[0_20px_50px_rgba(0,165,224,0.15)] relative overflow-hidden">

                    <div className="absolute inset-0 bg-gradient-to-br from-[#00a5e0]/0 to-[#00a5e0]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div className="relative z-10 flex flex-col items-center h-full text-center">
                      <div className="relative w-32 h-32 mx-auto mb-6 transform transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">

                        <div className="absolute inset-0 bg-gradient-to-tr from-[#00a5e0] to-[#26017b] rounded-full scale-90 opacity-20 group-hover:scale-100 transition-all duration-500 blur-sm"></div>

                        <img
                          src={member.img}
                          alt={`${member.name} - ${member.role}`}
                          className="w-full h-full object-cover rounded-full border-4 border-white shadow-md relative z-10"
                          loading="lazy"
                        />

                      </div>

                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#00a5e0] transition-colors duration-300">
                        {member.name}
                      </h3>

                      <p className="text-[#00a5e0] text-sm font-medium tracking-widest mt-auto mb-2">
                        {member.role}
                      </p>
                    </div>

                  </div>

                </Reveal>

              ))}

            </div>

          </section>

          {/* VALUES */}

          <section className="scroll-mt-24">

            <Reveal>
              <div className="text-center mb-16">

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Why <span className="text-[#00a5e0]">FuzzAds?</span>
                </h2>

                <p className="text-xl text-gray-400 max-w-2xl mx-auto block mt-4">
                  Our core values drive your success.
                </p>

              </div>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {values.map((val, idx) => (

                <Reveal key={idx} delay={0.1 * idx} fullHeight>

                  <div className="group relative overflow-hidden h-full bg-white shadow-lg border border-gray-200 p-8 rounded-3xl hover:border-[#00a5e0] hover:-translate-y-3 transition-all duration-500 ease-out hover:shadow-[0_20px_50px_rgba(0,165,224,0.15)] flex flex-col">

                    <div className="absolute inset-0 bg-gradient-to-br from-[#00a5e0]/0 to-[#00a5e0]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div className="relative z-10 flex flex-col h-full text-center sm:text-left">
                      <div className="text-[#00a5e0] bg-[#00a5e0]/10 p-4 rounded-xl inline-flex text-center justify-center sm:inline-block mb-6 w-max mx-auto sm:mx-0 transform transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 origin-center sm:origin-left">
                        {val.icon}
                      </div>

                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#00a5e0] transition-colors duration-300">
                        {val.title}
                      </h3>

                      <p className="text-gray-600 text-sm md:text-[15px] leading-relaxed flex-grow">
                        {val.desc}
                      </p>
                    </div>

                  </div>

                </Reveal>

              ))}

            </div>

          </section>

        </div>

      </section>
    </>
  );
}