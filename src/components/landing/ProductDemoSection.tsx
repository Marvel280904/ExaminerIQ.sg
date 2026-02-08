"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const bands = [
    {
        name: "Band A",
        score: 100,
        aoScores: [
            { label: "AO1 — Knowledge", score: 98, color: "bg-[#15C39A]" },
            { label: "AO2 — Analysis", score: 95, color: "bg-indigo-500" },
            { label: "AO3 — Evaluation", score: 96, color: "bg-purple-500" },
            { label: "AO4 — Communication", score: 97, color: "bg-amber-500" },
        ],
        strengths: ["Exceptional factual precision", "Sophisticated argumentative structure", "Advanced academic synthesis"],
        improvements: ["Maintain consistency across topics", "Explore niche historiography", "Refine stylistic nuances"],
    },
    {
        name: "Band B",
        score: 75,
        aoScores: [
            { label: "AO1 — Knowledge", score: 78, color: "bg-[#15C39A]" },
            { label: "AO2 — Analysis", score: 65, color: "bg-indigo-500" },
            { label: "AO3 — Evaluation", score: 72, color: "bg-purple-500" },
            { label: "AO4 — Communication", score: 85, color: "bg-amber-500" },
        ],
        strengths: ["Strong factual knowledge", "Clear essay structure", "Good academic register"],
        improvements: ["Develop counter-arguments", "Deeper source analysis", "Stronger conclusion"],
    },
    {
        name: "Band C",
        score: 50,
        aoScores: [
            { label: "AO1 — Knowledge", score: 55, color: "bg-[#15C39A]" },
            { label: "AO2 — Analysis", score: 45, color: "bg-indigo-500" },
            { label: "AO3 — Evaluation", score: 48, color: "bg-purple-500" },
            { label: "AO4 — Communication", score: 52, color: "bg-amber-500" },
        ],
        strengths: ["Basic understanding of key events", "Logical paragraphing", "Relevant examples used"],
        improvements: ["Address all parts of the question", "Reduce narrative description", "Improve terminological accuracy"],
    },
];

export default function ProductDemoSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const activeBand = bands[currentIndex];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % bands.length);
        }, 4000); // Change every 4 seconds
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-20 px-6 md:px-24 bg-slate-50">
            <div className="container mx-auto max-w-6xl">
                {/* Header */}
                <motion.div
                    className="text-center mb-16 space-y-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        See Your Feedback{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#15C39A] to-indigo-500">
                            Before You Commit
                        </span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Mock Report Card */}
                    <div className="relative h-[550px] md:h-[500px]"> {/* Fixed height to prevent layout shift */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeBand.name}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="absolute inset-0 bg-gradient-to-b from-white to-blue-100/50 rounded-2xl shadow-lg border border-slate-200 p-6 md:p-8 space-y-6"
                            >
                                {/* Band Badge */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-slate-400 font-medium">Overall Band</p>
                                        <p className="text-4xl font-bold text-slate-900">{activeBand.name}</p>
                                    </div>
                                    <motion.div
                                        key={activeBand.score}
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="w-16 h-16 rounded-full bg-gradient-to-br from-[#15C39A] to-indigo-500 flex items-center justify-center text-white font-bold text-xl shadow-inner"
                                    >
                                        {activeBand.score}
                                    </motion.div>
                                </div>

                                {/* AO Bars */}
                                <div className="space-y-4">
                                    {activeBand.aoScores.map((ao) => (
                                        <div key={ao.label} className="space-y-1">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-slate-600 font-medium">{ao.label}</span>
                                                <span className="text-slate-900 font-bold">{ao.score}%</span>
                                            </div>
                                            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${ao.score}%` }}
                                                    transition={{ duration: 0.8, delay: 0.2 }}
                                                    className={`h-full ${ao.color} rounded-full`}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Strengths / Improvements Preview */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <p className="text-lg font-bold text-[#15C39A]">Top Strengths</p>
                                        <ul className="text-sm text-slate-600 space-y-1">
                                            {activeBand.strengths.map((s, i) => (
                                                <li key={i}>• {s}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-lg font-bold text-red-500">Improvements</p>
                                        <ul className="text-sm text-slate-600 space-y-1">
                                            {activeBand.improvements.map((imp, i) => (
                                                <li key={i}>• {imp}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Right: Text + CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-6 text-center lg:text-left"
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
