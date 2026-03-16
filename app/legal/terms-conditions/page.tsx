import { Reveal } from "@/app/components/Reveal";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import BackgroundGlow from "@/app/components/BackgroundGlow";

export default function TermsConditions() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen text-white overflow-hidden pb-20 relative">
        <BackgroundGlow />

        {/* HERO */}
        <section className="relative pt-[160px] pb-12 px-5 flex flex-col items-center justify-center text-center">
          <Reveal>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Terms & <span className="text-[#00a5e0]">Conditions</span></h1>
          </Reveal>
          <Reveal delay={0.01}>
            <p className="text-lg text-gray-400 font-medium">Effective Date: 8 March 2026</p>
          </Reveal>
        </section>

        {/* CONTENT */}
        <section className="px-5 max-w-4xl mx-auto">
          <Reveal delay={0.1}>
            <div className="bg-white shadow-xl border border-gray-200 p-8 md:p-14 rounded-[3rem] text-gray-600 space-y-12 leading-relaxed">

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">1. Introduction</h2>
                <div className="space-y-4 text-[17px]">
                  <p>
                    Welcome to FuzzAds. These Terms and Conditions govern your use of
                    our website and services. By accessing or using our services, you
                    agree to comply with and be bound by these Terms and Conditions.
                  </p>
                  <p>
                    If you do not agree with any part of these terms, you should
                    discontinue use of our services immediately.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">2. Services</h2>
                <div className="space-y-4 text-[17px]">
                  <p>
                    FuzzAds provides digital services including but not limited to
                    website development, application development, digital marketing,
                    branding, and related consulting services.
                  </p>
                  <p>
                    We reserve the right to modify, suspend, or discontinue any part
                    of our services at any time without prior notice.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">3. Client Responsibilities</h2>
                <ul className="list-disc list-outside ml-5 space-y-3 text-[17px]">
                  <li>Provide accurate and complete information required for project execution.</li>
                  <li>Respond to communication and approvals in a timely manner.</li>
                  <li>Ensure that any content provided does not violate intellectual property rights.</li>
                  <li>Make payments according to agreed timelines.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">4. Payments and Billing</h2>
                <div className="space-y-4 text-[17px]">
                  <p>
                    All services provided by FuzzAds require payment as agreed in the
                    project proposal or contract.
                  </p>
                  <ul className="list-disc list-outside ml-6 space-y-2 mt-4 text-gray-600 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <li>Payments may be required upfront or based on project milestones.</li>
                    <li>Failure to complete payment may result in suspension of services.</li>
                    <li>All invoices must be paid within the agreed payment period.</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">5. Intellectual Property</h2>
                <div className="space-y-4 text-[17px]">
                  <p>
                    Upon full payment, the client will receive ownership rights to the
                    final deliverables unless otherwise specified in the agreement.
                  </p>
                  <p>
                    FuzzAds retains the right to showcase completed projects in
                    portfolios or marketing materials unless otherwise agreed.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">6. Confidentiality</h2>
                <p className="text-[17px]">
                  Both parties agree to maintain confidentiality of any proprietary
                  or sensitive information shared during the course of the project.
                </p>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">7. Limitation of Liability</h2>
                <div className="space-y-4 text-[17px]">
                  <p>
                    FuzzAds shall not be liable for any indirect, incidental, or
                    consequential damages arising from the use of our services.
                  </p>
                  <p>
                    Our liability is limited to the amount paid for the services
                    related to the claim.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">8. Project Delays</h2>
                <p className="text-[17px]">
                  Project timelines may be affected if the client delays providing
                  necessary information, feedback, approvals, or required resources.
                </p>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">9. Termination</h2>
                <p className="text-[17px]">
                  Either party may terminate the project or service agreement with
                  written notice if the other party fails to meet agreed obligations.
                </p>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">10. Changes to Terms</h2>
                <p className="text-[17px]">
                  FuzzAds reserves the right to update or modify these Terms and
                  Conditions at any time. Updates will be posted on this page with
                  the revised effective date.
                </p>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">11. Contact Us</h2>
                <div className="space-y-3 p-6 bg-[#00a5e0]/5 rounded-2xl border border-[#00a5e0]/20 text-[17px]">
                  <p><strong className="text-gray-900 font-bold inline-block w-24">Company:</strong> FuzzAds</p>
                  <p>
                    <strong className="text-gray-900 font-bold inline-block w-24">Email:</strong>
                    <a
                      href="mailto:info@fuzzads.com"
                      className="text-blue-600 hover:text-blue-800 hover:underline transition"
                    >
                      Info@fuzzads.com
                    </a>
                  </p>
                  <p>
                    <strong className="text-gray-900 font-bold inline-block w-24">Website:</strong>
                    <a
                      href="https://www.fuzzads.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      www.fuzzads.com
                    </a>
                  </p>
                </div>
              </div>

            </div>
          </Reveal>
        </section>
      </div>
      <Footer />
    </>
  );
}