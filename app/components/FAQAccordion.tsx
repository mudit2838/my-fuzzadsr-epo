"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import { Reveal } from "./Reveal";

interface FAQ {
    question: string;
    answer: string;
}

export default function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="max-w-4xl mx-auto w-full flex flex-col gap-4">
            {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                    <Reveal delay={0.05 * (index % 5)} key={index}>
                        <div
                            className={`group border-2 rounded-2xl overflow-hidden transition-all duration-400 ${isOpen ? 'border-[#00a5e0] bg-white shadow-xl shadow-[#00a5e0]/30 -translate-y-1' : 'border-gray-200 bg-white hover:border-[#00a5e0] hover:shadow-[0_15px_40px_rgba(0,165,224,0.25)] hover:-translate-y-1'}`}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex justify-between items-center p-5 md:p-6 text-left focus:outline-none"
                                aria-expanded={isOpen}
                            >
                                <span className={`font-bold text-lg md:text-[20px] transition-all duration-300 pr-4 flex-1 ${isOpen ? 'text-[#00a5e0]' : 'text-gray-900 group-hover:text-[#00a5e0] group-hover:translate-x-2'}`}>
                                    {faq.question}
                                </span>
                                <motion.div
                                    animate={{ rotate: isOpen ? 180 : 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className={`flex-shrink-0 p-1.5 rounded-full transition-all duration-300 ${isOpen ? 'bg-[#00a5e0] text-white shadow-md shadow-[#00a5e0]/50' : 'bg-gray-100 text-[#00a5e0] group-hover:bg-[#00a5e0] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#00a5e0]/40'}`}
                                >
                                    <FiChevronDown size={22} className="transition-transform duration-300 group-hover:scale-110" />
                                </motion.div>
                            </button>
                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="p-5 md:p-6 pt-0 text-gray-600 text-base md:text-lg leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </Reveal>
                );
            })}
        </div>
    );
}
