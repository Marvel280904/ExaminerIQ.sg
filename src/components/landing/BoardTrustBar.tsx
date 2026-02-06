"use client";

import { motion } from "framer-motion";

const boards = ["Cambridge CIE", "Edexcel", "AQA", "OCR"];

export default function BoardTrustBar() {
    return (
        <section className="py-8 px-6 md:px-24 bg-white">
            <div className="container mx-auto text-center space-y-6">
                <p className="text-slate-400 text-sm uppercase tracking-wider font-medium">
                    Aligned to major UK exam boards
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                    {boards.map((board, index) => (
                        <motion.span
                            key={board}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.4 }}
                            className="bg-slate-100 border border-slate-200 rounded-full px-6 py-2 text-slate-700 font-semibold text-sm"
                        >
                            {board}
                        </motion.span>
                    ))}
                </div>
            </div>
        </section>
    );
}
