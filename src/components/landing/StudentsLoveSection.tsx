"use client";

import { BookOpen, Zap, Brain, Target } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        icon: BookOpen,
        color: "text-blue-500",
        bg: "bg-blue-50",
        title: "8881 Syllabus-Calibrated",
        description: "Aligned to SEAB marking scheme. Official band descriptors built in.",
    },
    {
        icon: Zap,
        color: "text-yellow-500",
        bg: "bg-yellow-50",
        title: "20–30 Second Turnaround",
        description: "With 6 AI agents. Get feedback faster than reading your essay.",
    },
    {
        icon: Brain,
        color: "text-purple-500",
        bg: "bg-purple-50",
        title: "12 Types of Feedback",
        description: "Content, grammar, ideas, structure, vocabulary, and more.",
    },
    {
        icon: Target,
        color: "text-green-500",
        bg: "bg-green-50",
        title: "Clear Score Matrix",
        description: "Clear score matrix based on 8881 Syllabus-Calibrated standards.",
    },
];

export default function StudentsLoveSection() {
    return (
        <section className="py-20 px-6 md:px-24">
            <div className="container mx-auto space-y-12">
                {/* Header */}
                <div className="text-center space-y-4 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[60%] bg-gradient-to-r from-blue-400/50 to-purple-400/50 blur-3xl rounded-full pointer-events-none" />
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        Why Students Love{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
                            EssayAI
                        </span>
                    </h2>
                    <p className="text-slate-600 text-xl">
                        Everything you need to write amazing essays
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-slate-50 rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center hover:shadow-lg hover:scale-105 transition-all duration-300 group"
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
