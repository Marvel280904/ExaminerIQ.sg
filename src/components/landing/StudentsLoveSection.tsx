"use client";

import { Target, Zap, Brain, Shield } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        icon: Target,
        color: "text-[#15C39A]",
        bg: "bg-green-50",
        title: "AO-Aligned Marking",
        description: "Every mark maps to AO1-AO4. Feedback your examiner would give.",
    },
    {
        icon: Zap,
        color: "text-amber-500",
        bg: "bg-amber-50",
        title: "90-Second Turnaround",
        description: "Multiple specialist agents work in parallel. Full report in under 2 minutes.",
    },
    {
        icon: Brain,
        color: "text-purple-500",
        bg: "bg-purple-50",
        title: "Iterative Improvement",
        description: "Resubmit, compare scores, track progress across attempts.",
    },
    {
        icon: Shield,
        color: "text-indigo-500",
        bg: "bg-indigo-50",
        title: "Multi-Board Support",
        description: "Cambridge CIE, Edexcel, AQA, OCR. Select your board, get calibrated feedback.",
    },
];

export default function StudentsLoveSection() {
    return (
        <section className="relative py-20 px-6 md:px-24 overflow-hidden">
            {/* Background Image */}
            <motion.div
                className="absolute inset-0 z-0"
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeOut" }}
            >
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: 'url(/images/student.png)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                    }}
                />
                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/60 to-slate-900/70"></div>
            </motion.div>

            <div className="container mx-auto space-y-12 relative z-10">
                {/* Header */}
                <motion.div
                    className="text-center space-y-4 relative"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white">
                        Why Students Choose{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#15C39A] to-indigo-500">
                            ExaminerIQ
                        </span>
                    </h2>
                    <p className="text-white/70 text-xl">
                        Everything you need to ace your A-Level essays
                    </p>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-gradient-to-b from-blue-100/50 to-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center hover:shadow-lg hover:scale-105 transition-all duration-300 group"
                        >
                            <div
                                className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                            >
                                <feature.icon className={`w-6 h-6 ${feature.color}`} />
                            </div>
                            <h3 className="font-bold text-slate-900 text-lg mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-slate-600 text-md leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
