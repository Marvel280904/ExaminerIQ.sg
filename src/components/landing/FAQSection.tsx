"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
    {
        question: "How is ExaminerIQ different from ChatGPT?",
        answer: "ChatGPT gives generic writing feedback. ExaminerIQ runs specialist AI agents — each calibrated to a specific Assessment Objective (AO1-AO4) — and maps every piece of feedback directly to the mark scheme your examiner uses. It's purpose-built for A-Level essays, not general conversation.",
    },
    {
        question: "Which exam boards do you support?",
        answer: "We support Cambridge CIE, Edexcel, AQA, and OCR. Select your exam board when submitting, and our agents calibrate to that board's specific mark scheme and band descriptors.",
    },
    {
        question: "How long does feedback take?",
        answer: "Most essays receive full examiner-grade feedback within 90 seconds. Our multi-agent system runs in parallel, so you get a complete AO breakdown, strengths, improvements, and an action plan almost instantly.",
    },
    {
        question: "Is my essay data stored or used for training?",
        answer: "Your essays are processed for feedback and stored securely in your account for progress tracking. We never use your essays to train our AI models. You can delete your data at any time.",
    },
    {
        question: "What subjects work best?",
        answer: "ExaminerIQ works with any essay-based A-Level subject: History, English Literature, Politics, Sociology, Economics, Religious Studies, and more. Any subject with AO-based mark schemes is supported.",
    },
    {
        question: "Can I resubmit after improving?",
        answer: "Absolutely! Resubmit improved versions and compare your scores side-by-side. Track how your AO scores change over time and see exactly where you've improved.",
    },
    {
        question: "Is it really free?",
        answer: "Yes — the Explorer plan gives you 3 free essays per month with full AO-by-AO scoring. For unlimited essays and detailed examiner reports, the Scholar plan is $5/month. You can also earn tokens through gamification to unlock bonus submissions.",
    },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-20 px-6 md:px-24 bg-white">
            <div className="container mx-auto max-w-3xl space-y-12">
                {/* Header */}
                <motion.div
                    className="text-center space-y-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        Frequently Asked Questions
                    </h2>
                </motion.div>

                {/* FAQ */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                            className={`relative rounded-xl overflow-hidden ${openIndex === index
                                    ? "p-[1.5px] bg-gradient-to-r from-[#15C39A] to-indigo-500 shadow-lg"
                                    : "bg-white border border-slate-200 shadow-sm hover:border-slate-300"
                                }`}
                        >
                            <div className="bg-white rounded-[10px] overflow-hidden">
                                <button
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            setOpenIndex(openIndex === index ? null : index);
                                        }
                                    }}
                                    className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                                >
                                    <span className={`font-semibold pr-4 transition-colors ${openIndex === index ? "text-[#15C39A]" : "text-slate-900"}`}>
                                        {faq.question}
                                    </span>
                                    <motion.div
                                        animate={{
                                            rotate: openIndex === index ? 180 : 0,
                                            scale: openIndex === index ? 1.2 : 1
                                        }}
                                        transition={{ duration: 0.3, ease: "backOut" }}
                                    >
                                        <ChevronDown className={`w-5 h-5 transition-colors ${openIndex === index ? "text-[#15C39A]" : "text-slate-400"}`} />
                                    </motion.div>
                                </button>
                                <AnimatePresence>
                                    {openIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-5 pb-5 text-slate-600 leading-relaxed border-t border-slate-50 pt-2">
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
