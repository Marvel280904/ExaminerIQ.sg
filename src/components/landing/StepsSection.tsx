"use client";

import { Pencil, Bot, FileText, ArrowRight, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
    {
        icon: Pencil,
        title: "Paste Your Essay",
        description:
            "Paste your essay and select your exam board and subject. History, English Lit, Politics, Sociology, and more.",
        color: "from-[#15C39A] to-emerald-600",
        shadow: "shadow-[#15C39A]/30",
        image: "/images/paste_essay.png"
    },
    {
        icon: Bot,
        title: "AI Examiners Analyse",
        description:
            "4 specialist AO agents plus a holistic examiner run in parallel, calibrated to your board's mark scheme.",
        color: "from-indigo-400 to-indigo-600",
        shadow: "shadow-indigo-500/30",
        image: "/images/AI.png"
    },
    {
        icon: FileText,
        title: "Get Your Examiner Report",
        description:
            "Band grade, AO-by-AO scores, top strengths, priority improvements, and a targeted action plan.",
        color: "from-purple-400 to-purple-600",
        shadow: "shadow-purple-500/30",
        image: "/images/essay_report.png"
    },
];

export default function StepsSection() {
    return (
        <section id="how-it-works" className="py-20 px-6 md:px-24 bg-slate-50">
            <div className="container mx-auto">
                {/* Header */}
                <motion.div
                    className="text-center mb-16 space-y-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        From Essay to Feedback in{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#15C39A] to-indigo-500">
                            3 Steps
                        </span>
                    </h2>
                    <p className="text-slate-600 text-xl">
                        Simple enough for revision night. Powerful enough for coursework.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-0 relative">
                    {steps.map((step, index) => (
                        <div key={index} className="relative flex flex-col items-center">
                            {/* Step Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.5 }}
                                className="relative z-10 flex flex-col items-center text-center max-w-sm p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group"
                            >
                                {/* Background Image with Overlay */}
                                <div
                                    className="absolute inset-0 z-0 bg-cover bg-center opacity-30 group-hover:opacity-40 transition-opacity duration-500 scale-110 group-hover:scale-100"
                                    style={{ backgroundImage: `url(${step.image})` }}
                                />

                                <div className="relative z-10 flex flex-col items-center">
                                    {/* Icon Circle */}
                                    <div
                                        className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.color} ${step.shadow} shadow-lg flex items-center justify-center mb-6 text-white transform transition-transform duration-300 hover:scale-110`}
                                    >
                                        <step.icon className="w-10 h-10" />
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                                        {step.title}
                                    </h3>
                                    <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>

                            {/* Arrow Connector (Desktop) */}
                            {index < steps.length - 1 && (
                                <div className="hidden xl:block absolute top-[8rem] -right-[50%] w-full h-10 z-0">
                                    <div className="flex justify-center items-center w-full h-full">
                                        <ArrowRight className="w-12 h-12 text-black" />
                                    </div>
                                </div>
                            )}
                            {/* Arrow Connector (Mobile) */}
                            {index < steps.length - 1 && (
                                <div className="xl:hidden py-6 top-[10rem]">
                                    <ArrowDown className="w-12 h-12 text-black" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
