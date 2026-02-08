"use client";

import { motion } from "framer-motion";

const needs = [
    { text: "Knowledge Depth", ao: "AO1", color: "bg-[#15C39A]", shadow: "shadow-[#15C39A]/50" },
    { text: "Argument Quality", ao: "AO1", color: "bg-[#15C39A]", shadow: "shadow-[#15C39A]/50" },
    { text: "Factual Accuracy", ao: "AO1", color: "bg-[#15C39A]", shadow: "shadow-[#15C39A]/50" },
    { text: "Source Analysis", ao: "AO2", color: "bg-indigo-500", shadow: "shadow-indigo-500/50" },
    { text: "Applied Context", ao: "AO2", color: "bg-indigo-500", shadow: "shadow-indigo-500/50" },
    { text: "Evidence Integration", ao: "AO2", color: "bg-indigo-500", shadow: "shadow-indigo-500/50" },
    { text: "Counter Arguments", ao: "AO3", color: "bg-purple-500", shadow: "shadow-purple-500/50" },
    { text: "Balanced Judgement", ao: "AO3", color: "bg-purple-500", shadow: "shadow-purple-500/50" },
    { text: "Critical Evaluation", ao: "AO3", color: "bg-purple-500", shadow: "shadow-purple-500/50" },
    { text: "Essay Structure", ao: "AO4", color: "bg-amber-500", shadow: "shadow-amber-500/50" },
    { text: "Academic Tone", ao: "AO4", color: "bg-amber-500", shadow: "shadow-amber-500/50" },
    { text: "Clarity & Grammar", ao: "AO4", color: "bg-amber-500", shadow: "shadow-amber-500/50" },
];

export default function NeedsSection() {
    return (
        <section className="py-24 px-6 bg-gradient-to-b from-white to-[#15C39A]/5 overflow-hidden">
            <div className="container mx-auto max-w-5xl">
                {/* Header */}
                <motion.div
                    className="text-center mb-16 space-y-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        12 Dimensions of{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#15C39A] to-indigo-500">
                            Examiner Feedback
                        </span>
                    </h2>
                    <p className="text-slate-500 text-lg">
                        AO-aligned feedback dimensions that mirror real mark schemes
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                    {needs.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5, y: 50 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.05,
                                type: "spring",
                                stiffness: 260,
                                damping: 20
                            }}
                            className={`${item.color} rounded-2xl p-4 md:p-6 flex flex-col items-center justify-center text-center shadow-lg ${item.shadow} hover:scale-105 transition-transform duration-300 cursor-default relative`}
                        >
                            <span className="absolute top-2 right-2 text-white/60 text-xs font-bold">
                                {item.ao}
                            </span>
                            <span className="text-white font-bold w-[100px] text-sm md:text-md lg:text-lg">
                                {item.text}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
