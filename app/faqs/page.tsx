
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FAQAccordion from "../components/FAQAccordion";
import { Reveal } from "../components/Reveal";
import Link from "next/link";
import BackgroundGlow from "../components/BackgroundGlow";


const faqs = [
    {
        question: "What services does FuzzAds offer?",
        answer: "FuzzAds is a full-service digital agency. We specialize in custom web development, UI/UX design, SEO, digital marketing, graphic branding, and performance marketing to help brands grow their digital presence."
    },
    {
        question: "How long does it take to develop a website?",
        answer: "The timeline depends on the complexity and scope of the project. A standard corporate website typically takes 3-6 weeks, while more complex web applications or e-commerce platforms can take 8-12 weeks."
    },
    {
        question: "How much does a website cost?",
        answer: "Our pricing is project-based and tailored to your specific needs. Costs vary depending on design requirements, functionality, and integrations. We provide transparent, custom quotes after an initial consultation to understand your goals."
    },
    {
        question: "Do you offer custom web development?",
        answer: "Yes, absolutely! We build fully custom web solutions using modern tech stacks like Next.js, React, and Tailwind CSS to ensure your site is fast, scalable, and unique to your brand, rather than relying on generic templates."
    },
    {
        question: "Do you provide SEO and digital marketing services?",
        answer: "Yes, we offer comprehensive SEO and digital marketing campaigns. Our strategies cover on-page and off-page SEO, technical SEO, content marketing, and paid advertising to drive targeted traffic to your site and improve search engine rankings."
    },
    {
        question: "Can you redesign my existing website?",
        answer: "Definitely. We can revamp your existing website to improve user experience (UX), modernize the design, enhance performance, and ensure it aligns with your current brand identity and business objectives."
    },
    {
        question: "What technologies do you use?",
        answer: "We leverage cutting-edge technologies to build robust digital products. Our primary stack includes Next.js, React, TypeScript, Tailwind CSS, Framer Motion for animations, and Node.js for backend solutions."
    },
    {
        question: "Do you provide ongoing maintenance?",
        answer: "Yes, we offer post-launch support and maintenance packages. This ensures your website stays secure, up-to-date, performs optimally, and allows for continuous improvements based on user feedback and analytics."
    },
    {
        question: "How does the project process work?",
        answer: "Our process typically involves four phases: 1. Discovery & Consultation, 2. Strategy & Design, 3. Development & Testing, and 4. Launch & Optimization. We maintain clear communication and collaborate closely with you throughout every step."
    },
    {
        question: "Will my website be mobile responsive?",
        answer: "100%. We employ a mobile-first design approach. Every website we build is fully responsive and optimized to look and function perfectly across all devices, from mobile phones to large desktop screens."
    },
    {
        question: "Do you offer support after project completion?",
        answer: "Absolutely. We are committed to your long-term success. We provide various support options, ranging from basic bug fixes to comprehensive retainers for continuous feature development and marketing support."
    },
    {
        question: "How can I get started with FuzzAds?",
        answer: "Getting started is easy! You can click the 'Get a Free Consultation' button on this page, fill out our contact form, or reach out to us directly via email or phone. We'll schedule a time to discuss your project needs and how we can help."
    }
];

export default function FaqsPage() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <Navbar />

            <main className="min-h-screen text-white font-sans pb-20 pt-[160px] md:pt-[200px] relative">
                <BackgroundGlow />
                {/* Hero Section */}
                <section className="px-5 text-center max-w-3xl mx-auto mb-16 relative z-10">
                    <Reveal>
                        <div className="flex justify-center items-center gap-2 text-sm text-gray-400 mb-6 font-medium">
                            <Link href="/" className="hover:text-[#00a5e0] transition-colors">Home</Link>
                            <span>/</span>
                            <span className="text-[#00a5e0]">FAQs</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white tracking-tight">
                            Frequently Asked <span className="text-[#00a5e0]">Questions</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                            Find answers to common questions about our digital marketing services, web development process, pricing, and more.
                        </p>
                    </Reveal>
                </section>

                {/* FAQs Accordion Section */}
                <section className="px-5 mb-24">
                    <FAQAccordion faqs={faqs} />
                </section>

                {/* CTA Section */}
                <section className="px-5 text-center max-w-3xl mx-auto relative z-10">
                    <Reveal delay={0.2}>
                        <div className="bg-white border border-gray-200 rounded-3xl p-10 md:p-14 shadow-xl hover:shadow-[0_20px_50px_rgba(0,165,224,0.15)] transition-shadow duration-300">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                                Still have questions?
                            </h2>
                            <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto leading-relaxed">
                                Can&apos;t find the answer you&apos;re looking for? Our team is here to help you get the clarity you need.
                            </p>
                            <Link
                                href="/contact"
                                className="inline-block bg-[#00a5e0] text-white font-bold py-4 px-10 rounded-full text-lg shadow-[0_8px_20px_rgba(0,165,224,0.3)] hover:bg-[#008fca] hover:shadow-[0_8px_25px_rgba(0,165,224,0.4)] transition-all duration-300 hover:scale-105"
                            >
                                Get a Free Consultation
                            </Link>
                        </div>
                    </Reveal>
                </section>
            </main>

            <Footer />
        </>
    );
}
