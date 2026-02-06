"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const aoScores = [
    { label: "AO1 — Knowledge", score: 78, color: "bg-[#15C39A]" },
    { label: "AO2 — Analysis", score: 65, color: "bg-indigo-500" },
    { label: "AO3 — Evaluation", score: 72, color: "bg-purple-500" },
    { label: "AO4 — Communication", score: 85, color: "bg-amber-500" },
];

export default function ProductDemoSection() {
    return (
        <section className="py-20 px-6 md:px-24 bg-slate-50">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        See Your Feedback{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#15C39A] to-indigo-500">
                            Before You Commit
                        </span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Mock Report Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 md:p-8 space-y-6"
                    >
                        {/* Band Badge */}
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-400 font-medium">Overall Band</p>
                                <p className="text-4xl font-bold text-slate-900">Band B</p>
                            </div>
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#15C39A] to-indigo-500 flex items-center justify-center text-white font-bold text-xl">
                                75
                            </div>
                        </div>

                        {/* AO Bars */}
                        <div className="space-y-4">
                            {aoScores.map((ao) => (
                                <div key={ao.label} className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-600 font-medium">{ao.label}</span>
                                        <span className="text-slate-900 font-bold">{ao.score}%</span>
                                    </div>
                                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${ao.score}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.8, delay: 0.3 }}
                                            className={`h-full ${ao.color} rounded-full`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Strengths / Improvements Preview */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <p className="text-sm font-bold text-[#15C39A]">Top Strengths</p>
                                <ul className="text-xs text-slate-600 space-y-1">
                                    <li>Strong factual knowledge</li>
                                    <li>Clear essay structure</li>
                                    <li>Good academic register</li>
                                </ul>
                            </div>
                            <div className="space-y-2">
                                <p className="text-sm font-bold text-red-500">Priority Improvements</p>
                                <ul className="text-xs text-slate-600 space-y-1">
                                    <li>Develop counter-arguments</li>
                                    <li>Deeper source analysis</li>
                                    <li>Stronger conclusion</li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Text + CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
                            A full examiner report, broken down by Assessment Objective
                        </h3>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            Every report includes your band grade, AO-by-AO score breakdown, your top strengths, priority areas for improvement, and a personalised action plan to move up a band.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            Track your progress over time. Resubmit improved versions and watch your scores climb.
                        </p>
                        <Button className="h-12 px-8 text-base font-bold">
                            Try It Free
                        </Button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
