"use client";

import { Pencil, Bot, FileText, ArrowRight, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
    {
        icon: Pencil,
        title: "Write Your Essay",
        description:
            "Write your GP essay and the question into EssayAI. Works with any 8881 topic: society, politics, technology, environment, arts.",
        color: "from-blue-400 to-blue-600",
        shadow: "shadow-blue-500/30",
    },
    {
        icon: Bot,
        title: "AI Agents Analyse",
        description:
            "6 specialists run in parallel: question analysis, content evaluation, language evaluation, holistic marking, language correction, and content improvement.",
        color: "from-purple-400 to-purple-600",
        shadow: "shadow-purple-500/30",
    },
    {
        icon: FileText,
        title: "Get Detailed Feedback",
        description:
            "See your grade (A-E, /50), examiner report, top strengths, areas to improve, inline corrections, rewritten passages, and what would make this an A.",
        color: "from-pink-400 to-pink-600",
        shadow: "shadow-pink-500/30",
    },
];

export default function StepsSection() {
    return (
        <section className="py-20 px-6 md:px-24 bg-gradient-to-br from-blue-50 to-purple-100">
            <div className="container mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        From Essay to Feedback in{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
                            3 Steps
                        </span>
                    </h2>
                    <p className="text-slate-600 text-xl">
                        Simple steps to get detailed feedback on your essay
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {steps.map((step, index) => (
                        <div key={index} className="relative flex flex-col items-center">
                            {/* Step Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.5 }}
                                className="relative z-10 flex flex-col items-center text-center max-w-sm"
                            >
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
                            </motion.div>

                            {/* Arrow Connector (Desktop) */}
                            {index < steps.length - 1 && (
                                <div className="hidden md:block absolute top-[2.5rem] -right-[50%] w-full h-10 z-0">
                                    <div className="flex justify-center items-center w-full h-full">
                                        <ArrowRight className="w-8 h-8 text-slate-300" />
                                    </div>
                                </div>
                            )}
                            {/* Arrow Connector (Mobile) */}
                            {index < steps.length - 1 && (
                                <div className="md:hidden py-6">
                                    <ArrowDown className="w-8 h-8 text-slate-300" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
