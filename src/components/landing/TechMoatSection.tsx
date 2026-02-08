"use client";

import { useEffect } from "react";
import { BookOpen, Search, Scale, AlignLeft } from "lucide-react";
import { motion } from "framer-motion";

const agents = [
    {
        ao: "AO1",
        title: "Knowledge & Understanding",
        description: "Evaluates depth of subject knowledge, accuracy of facts, and relevance of examples to the question.",
        icon: BookOpen,
        color: "text-[#15C39A]",
        borderColor: "border-t-[#15C39A]",
        bg: "bg-green-50",
    },
    {
        ao: "AO2",
        title: "Analysis & Application",
        description: "Assesses how well evidence is applied, sources are analysed, and concepts are connected to the argument.",
        icon: Search,
        color: "text-indigo-500",
        borderColor: "border-t-indigo-500",
        bg: "bg-indigo-50",
    },
    {
        ao: "AO3",
        title: "Evaluation & Judgement",
        description: "Measures critical thinking, balance of perspectives, and quality of counter-arguments and conclusions.",
        icon: Scale,
        color: "text-purple-500",
        borderColor: "border-t-purple-500",
        bg: "bg-purple-50",
    },
    {
        ao: "AO4",
        title: "Communication & Structure",
        description: "Reviews essay structure, academic tone, clarity of expression, grammar, and spelling accuracy.",
        icon: AlignLeft,
        color: "text-amber-500",
        borderColor: "border-t-amber-500",
        bg: "bg-amber-50",
    },
];

export default function TechMoatSection() {
    useEffect(() => {
        // Load Spline viewer script
        const script = document.createElement('script');
        script.type = 'module';
        script.src = 'https://unpkg.com/@splinetool/viewer@1.12.51/build/spline-viewer.js';
        document.head.appendChild(script);

        return () => {
            // Cleanup script on unmount
            document.head.removeChild(script);
        };
    }, []);

    return (
        <section className="py-20 px-6 md:px-24 bg-white">
            <div className="container mx-auto max-w-6xl">
                {/* Header */}
                <motion.div
                    className="text-center space-y-4 z-10"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        Not Another{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#15C39A] to-indigo-500">
                            GPT Wrapper
                        </span>
                    </h2>
                    <p className="text-slate-600 text-xl max-w-2xl mx-auto">
                        ExaminerIQ runs a team of specialist AI agents, each calibrated to a specific Assessment Objective.
                    </p>
                </motion.div>

                {/* Spline 3D Viewer */}
                <motion.div
                    className="relative w-full h-[400px] md:h-[500px] z-0"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                >
                    {/* @ts-ignore - Spline viewer is a custom web component */}
                    <spline-viewer url="https://prod.spline.design/5cozcY6Ld3JVvSlj/scene.splinecode"></spline-viewer>
                    {/* Watermark Cover - Bottom Right */}
                    <div className="absolute bottom-2 right-2 bg-white w-[150px] h-[50px] z-10"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 z-10">
                    {agents.map((agent, index) => (
                        <motion.div
                            key={agent.ao}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className={`bg-white border border-slate-200 ${agent.borderColor} border-t-4 rounded-2xl shadow-sm p-6 hover:shadow-lg transition-all duration-300`}
                        >
                            <div className="flex items-start gap-4">
                                <div className={`w-12 h-12 rounded-xl ${agent.bg} flex items-center justify-center flex-shrink-0`}>
                                    <agent.icon className={`w-6 h-6 ${agent.color}`} />
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <span className={`text-xs font-bold ${agent.color} bg-slate-100 px-2 py-0.5 rounded-full`}>
                                            {agent.ao}
                                        </span>
                                        <h3 className="font-bold text-slate-900 text-xl">{agent.title}</h3>
                                    </div>
                                    <p className="text-slate-600 text-md leading-relaxed">
                                        {agent.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <p className="text-center text-slate-500 text-md max-w-xl mx-auto mt-6">
                    Unlike ChatGPT, every piece of feedback maps directly to the mark scheme your examiner uses.
                </p>
            </div>
        </section>
    );
}
