import { Reveal } from "@/app/components/Reveal";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import BackgroundGlow from "@/app/components/BackgroundGlow";

export default function RefundPolicy() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen text-white overflow-hidden pb-20 relative">
        <BackgroundGlow />

        {/* HERO */}
        <section className="relative pt-[160px] pb-12 px-5 flex flex-col items-center justify-center text-center">
          <Reveal>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Refund <span className="text-[#00a5e0]">Policy</span></h1>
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
                    At FuzzAds, we are committed to delivering high-quality digital
                    services and ensuring customer satisfaction. This Refund Policy
                    outlines the conditions under which refunds may or may not be
                    issued for services purchased through our platform.
                  </p>
                  <p>
                    By purchasing or engaging our services, you acknowledge and agree
                    to the terms of this Refund Policy.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">2. General Refund Policy</h2>
                <div className="space-y-4 text-[17px]">
                  <p>
                    Due to the nature of digital services, most services provided by
                    FuzzAds are non-refundable once work has commenced. Resources,
                    time, and expertise are allocated immediately after project
                    confirmation.
                  </p>
                  <p>
                    However, refunds may be considered under specific circumstances
                    outlined below.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">3. Eligibility for Refunds</h2>
                <ul className="list-disc list-outside ml-5 space-y-3 text-[17px]">
                  <li>If a project has not yet started after payment confirmation.</li>
                  <li>If FuzzAds is unable to deliver the agreed service.</li>
                  <li>If the client cancels the project before work begins.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">4. Non-Refundable Situations</h2>
                <ul className="list-disc list-outside ml-6 space-y-2 mt-4 text-gray-600 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <li>Once project work has begun or resources have been allocated.</li>
                  <li>Completed milestones or deliverables already approved by the client.</li>
                  <li>Change of mind after the service has started.</li>
                  <li>Delays caused by the client such as lack of required information or approvals.</li>
                  <li>Third-party service fees such as domain registrations, hosting, plugins, or external tools.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">5. Partial Refunds</h2>
                <p className="text-[17px]">
                  In certain cases, partial refunds may be issued depending on the
                  stage of project completion. The refund amount will be determined
                  based on the work completed and resources utilized up to the time
                  of cancellation.
                </p>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">6. Refund Request Process</h2>
                <div className="space-y-4 text-[17px]">
                  <p>
                    To request a refund, clients must submit a written request to our
                    support team with complete project details and the reason for the
                    request.
                  </p>
                  <ul className="list-disc list-outside ml-6 space-y-2 mt-4 text-gray-600 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <li>Requests must be submitted within 7 days of payment.</li>
                    <li>All requests will be reviewed by our management team.</li>
                    <li>Approved refunds will be processed within 7-10 business days.</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">7. Payment Gateway Charges</h2>
                <p className="text-[17px]">
                  Any transaction or payment gateway fees charged during the payment
                  process are non-refundable. Refunds, if approved, will only apply
                  to the service amount.
                </p>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">8. Dispute Resolution</h2>
                <p className="text-[17px]">
                  If a client has concerns regarding service delivery, we encourage
                  them to contact our support team first so that we can resolve the
                  issue professionally before initiating a refund request.
                </p>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">9. Policy Updates</h2>
                <p className="text-[17px]">
                  FuzzAds reserves the right to update or modify this Refund Policy
                  at any time. Updates will be reflected on this page with a revised
                  effective date.
                </p>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">10. Contact Us</h2>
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
                  </p>                 <p>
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