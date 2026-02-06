"use client";

import { Clock, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function ProblemSection() {
    return (
        <section className="py-20 px-6 md:px-24 bg-slate-50">
            <div className="container mx-auto max-w-5xl space-y-12">
                <div className="text-center space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        The Feedback Gap is{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#15C39A] to-indigo-500">
                            Costing You Grades
                        </span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Problem Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-red-50 border border-red-200 rounded-2xl p-8 space-y-6"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                                <Clock className="w-5 h-5 text-red-500" />
                            </div>
                            <span className="font-semibold text-red-700">Traditional Marking</span>
                        </div>
                        <p className="text-5xl font-bold text-red-500">17 days</p>
                        <p className="text-red-700/80 font-medium">Average wait for essay feedback</p>
                        <ul className="space-y-2 text-red-600/80 text-sm">
                            <li className="flex items-start gap-2">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                                Context decay — you forget what you wrote
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                                Same mistakes repeated across multiple essays
                            </li>
                        </ul>
                    </motion.div>

                    {/* Solution Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-green-50 border border-[#15C39A]/30 rounded-2xl p-8 space-y-6"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[#15C39A]/10 flex items-center justify-center">
                                <Zap className="w-5 h-5 text-[#15C39A]" />
                            </div>
                            <span className="font-semibold text-[#027E6F]">ExaminerIQ</span>
                        </div>
                        <p className="text-5xl font-bold text-[#15C39A]">90 seconds</p>
                        <p className="text-[#027E6F]/80 font-medium">Detailed examiner-grade feedback</p>
                        <ul className="space-y-2 text-[#027E6F]/80 text-sm">
                            <li className="flex items-start gap-2">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#15C39A] flex-shrink-0" />
                                Immediate iteration while context is fresh
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#15C39A] flex-shrink-0" />
                                Target band tracking across attempts
                            </li>
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
