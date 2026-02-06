"use client";

import { motion } from "framer-motion";

const needs = [
    { text: "Idea Quality", color: "bg-blue-400", shadow: "shadow-blue-400/50" },
    { text: "Relevance", color: "bg-purple-400", shadow: "shadow-purple-400/50" },
    { text: "Organization", color: "bg-emerald-400", shadow: "shadow-emerald-400/50" },
    { text: "Grammar", color: "bg-yellow-400", shadow: "shadow-yellow-400/50" },
    { text: "Vocabulary", color: "bg-pink-300", shadow: "shadow-pink-300/50" },
    { text: "Sentence Variety", color: "bg-blue-400", shadow: "shadow-blue-400/50" },
    { text: "Clarity", color: "bg-orange-400", shadow: "shadow-orange-400/50" },
    { text: "Examples", color: "bg-emerald-400", shadow: "shadow-emerald-400/50" },
    { text: "Logic", color: "bg-purple-400", shadow: "shadow-purple-400/50" },
    { text: "Tone", color: "bg-yellow-400", shadow: "shadow-yellow-400/50" },
    { text: "Introduction", color: "bg-pink-300", shadow: "shadow-pink-300/50" },
    { text: "Conclusion", color: "bg-blue-400", shadow: "shadow-blue-400/50" },
];

export default function NeedsSection() {
    return (
        <section className="py-24 px-6 bg-gradient-to-b from-white to-purple-100 overflow-hidden">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        Everything Your Essay{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                            Needs
                        </span>
                    </h2>
                    <p className="text-slate-500 text-lg">
                        12 powerful feedback types to level up your writing
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {needs.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5, y: 50 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.05, // Staggered delay for "spreading" effect
                                type: "spring",
                                stiffness: 260,
                                damping: 20
                            }}
                            className={`${item.color} rounded-2xl p-4 md:p-6 flex items-center justify-center text-center shadow-lg ${item.shadow} hover:scale-105 transition-transform duration-300 cursor-default`}
                        >
                            <span className="text-white font-bold text-sm md:text-md lg:text-lg">
                                {item.text}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
