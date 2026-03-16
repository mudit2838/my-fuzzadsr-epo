import { Reveal } from "@/app/components/Reveal";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import BackgroundGlow from "@/app/components/BackgroundGlow";

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen text-white overflow-hidden pb-20 relative">
        <BackgroundGlow />

        {/* HERO */}
        <section className="relative pt-40 pb-12 px-5 flex flex-col items-center justify-center text-center">
          <Reveal>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Privacy <span className="text-[#00a5e0]">Policy</span></h1>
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
                    Welcome to FuzzAds (&ldquo;Company&rdquo;, &ldquo;We&rdquo;, &ldquo;Us&rdquo;, or &ldquo;Our&rdquo;). We are committed
                    to protecting the personal information you share with us. This Privacy
                    Policy explains how we collect, use, disclose, and safeguard your
                    information when you visit our website, use our services, or engage
                    with us in any capacity.
                  </p>
                  <p>
                    By accessing or using our services, you acknowledge that you have
                    read, understood, and agree to be bound by this Privacy Policy. If you
                    do not agree, please discontinue use of our services immediately.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">2. Information We Collect</h2>

                <div className="space-y-8 text-[17px]">
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-xl font-bold text-[#00a5e0] mb-4">2.1 Information You Provide Directly</h3>
                    <ul className="list-disc list-outside ml-5 space-y-2">
                      <li>Full name, email address, phone number, and business details provided via contact forms or onboarding.</li>
                      <li>Payment and billing information processed securely through third-party payment processors.</li>
                      <li>Business ideas, documents, content, and files you share for service delivery.</li>
                      <li>Communications including emails, calls, and chat messages.</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-xl font-bold text-[#00a5e0] mb-4">2.2 Information Collected Automatically</h3>
                    <ul className="list-disc list-outside ml-5 space-y-2">
                      <li>IP address, browser type, operating system, and device information.</li>
                      <li>Pages visited, time spent on our website, and referral URLs.</li>
                      <li>Cookies and similar tracking technologies.</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-xl font-bold text-[#00a5e0] mb-4">2.3 Information from Third Parties</h3>
                    <ul className="list-disc list-outside ml-5 space-y-2">
                      <li>Data from social media platforms when interacting with our pages.</li>
                      <li>Analytics and advertising data from marketing partners.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">3. How We Use Your Information</h2>
                <ul className="list-disc list-outside ml-5 space-y-3 text-[17px]">
                  <li>Provide, manage, and deliver services.</li>
                  <li>Assign and coordinate your Dedicated Project Manager.</li>
                  <li>Communicate project updates and milestones.</li>
                  <li>Process payments and issue invoices.</li>
                  <li>Improve our website and internal processes.</li>
                  <li>Send promotional communications (with consent).</li>
                  <li>Comply with legal obligations.</li>
                  <li>Detect and prevent fraud or misuse.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">4. Sharing Your Information</h2>
                <div className="space-y-4 text-[17px]">
                  <p>
                    FuzzAds does not sell, trade, or rent your personal information to
                    third parties. However, we may share data in limited circumstances:
                  </p>
                  <ul className="list-disc list-outside ml-6 space-y-2 mt-4 text-gray-600 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <li>Trusted service providers such as hosting, payment, and analytics vendors.</li>
                    <li>Legal authorities when required by law.</li>
                    <li>During business transfers such as mergers or acquisitions.</li>
                    <li>With your explicit consent.</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">5. Data Retention</h2>
                <p className="text-[17px]">
                  We retain your personal information only as long as necessary for the
                  purposes outlined in this policy or as required by law. After service
                  termination, data may be retained for up to three years for legal and
                  compliance purposes before being securely deleted or anonymised.
                </p>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">6. Cookies Policy</h2>
                <p className="text-[17px]">
                  Our website uses cookies and similar technologies to improve user
                  experience and analyse traffic. These include essential cookies,
                  analytics cookies, and marketing cookies. Users may control or disable
                  cookies through browser settings.
                </p>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">7. Data Security</h2>
                <p className="text-[17px]">
                  We implement industry-standard security measures including SSL
                  encryption, secure servers, and regular security audits. However,
                  no internet transmission is completely secure.
                </p>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">8. Your Rights</h2>
                <ul className="list-disc list-outside ml-5 space-y-3 text-[17px]">
                  <li>Right to access personal data we hold about you.</li>
                  <li>Right to correction of inaccurate information.</li>
                  <li>Right to request deletion of personal data.</li>
                  <li>Right to opt-out of marketing communications.</li>
                  <li>Right to request data portability.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">9. Children&apos;s Privacy</h2>
                <p className="text-[17px]">
                  Our services are not directed to individuals under 18. We do not
                  knowingly collect personal information from minors.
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

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3 border-l-4 border-[#00a5e0] pl-4">11. Changes to This Policy</h2>
                <p className="text-[17px]">
                  We may update this Privacy Policy at any time. Changes will be posted
                  on our website with an updated effective date.
                </p>
              </div>

            </div>
          </Reveal>
        </section>
      </div>
      <Footer />
    </>
  );
}