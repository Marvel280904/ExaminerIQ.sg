"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Pencil, BookOpen, Lightbulb, Brain, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
    return (
        <section className="min-h-screen pt-24 pb-12 px-6 md:px-24 flex items-center bg-gradient-to-b from-[#15C39A]/5 to-white">
            <div className="container mx-auto grid xl:grid-cols-2 gap-12 items-center">
                {/* Left Column: Text & Badges */}
                <motion.div
                    className="space-y-8"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="space-y-4 text-center xl:text-left">
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                            Every A-Level Essay Deserves an Examiner.{" "}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#15C39A] to-indigo-500 inline-flex items-center gap-2">
                                We Built One.
                                <Sparkles className="w-8 h-8 md:w-12 md:h-12 text-amber-400 fill-amber-400" />
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
                            Human-Level Consistency. AI-Level Speed. Get examiner-grade feedback aligned to your board&apos;s mark scheme in 90 seconds.
                        </p>
                    </div>

                    <div className="flex items-center justify-center xl:justify-start gap-2 text-sm font-medium text-slate-600">
                        <div className="w-5 h-5 rounded-full border border-[#15C39A] flex items-center justify-center text-[#15C39A]">
                            <svg
                                width="12"
                                height="8"
                                viewBox="0 0 12 8"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M1 4L4.5 7.5L11 1"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        Aligned to Cambridge CIE, Edexcel, AQA &amp; OCR
                    </div>

                    {/* Icons/Badges */}
                    <div className="flex items-center justify-center xl:justify-start gap-6 pt-4">
                        <AnimatedIcon delay={0}>
                            <Pencil className="w-8 h-8 text-[#15C39A] -rotate-12" strokeWidth={2.5} />
                        </AnimatedIcon>
                        <AnimatedIcon delay={0.1}>
                            <div className="relative">
                                <BookOpen className="w-8 h-8 text-indigo-500 fill-indigo-100" />
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full" />
                            </div>
                        </AnimatedIcon>
                        <AnimatedIcon delay={0.2}>
                            <Lightbulb className="w-8 h-8 text-amber-400 fill-amber-100" />
                        </AnimatedIcon>
                        <AnimatedIcon delay={0.3}>
                            <Brain className="w-8 h-8 text-purple-500" />
                        </AnimatedIcon>
                        <AnimatedIcon delay={0.4}>
                            <Star className="w-8 h-8 text-[#15C39A] fill-[#15C39A]/20 rotate-12" />
                        </AnimatedIcon>
                    </div>
                </motion.div>

                {/* Right Column: Form Card */}
                <motion.div
                    className="relative"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                >
                    {/* Background decorative blob */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#15C39A]/30 to-indigo-300/30 rounded-[2rem] blur-2xl opacity-30" />

                    <div className="relative bg-white rounded-[2rem] p-6 md:p-8 shadow-xl border border-slate-100 space-y-6">

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-md font-bold text-slate-700">Essay Question</label>
                                <Input placeholder="e.g. Evaluate the extent to which globalisation has benefited developing countries." className="h-14 px-4 mt-1 text-slate-700 bg-slate-50 border-slate-200 focus:bg-white transition-colors" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-md font-bold text-slate-700">Your Essay</label>
                                <Textarea
                                    placeholder="Paste your essay here..."
                                    className="min-h-[200px] p-4 mt-1 text-slate-700 bg-slate-50 border-slate-200 focus:bg-white transition-colors resize-none"
                                />
                            </div>
                        </div>

                        <Button className="w-full h-14 text-base font-bold shadow-lg shadow-[#15C39A]/20 hover:shadow-[#15C39A]/30 transition-shadow">
                            Mark My Essay!
                        </Button>

                        <p className="text-center text-sm text-slate-400">
                            10 free submissions per day. No account required.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function AnimatedIcon({ children, delay }: { children: React.ReactNode; delay: number }) {
    return (
        <motion.div
            className="cursor-pointer"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -8, scale: 1.1 }}
            transition={{
                delay,
                type: "spring",
                stiffness: 260,
                damping: 20
            }}
        >
            {children}
        </motion.div>
    );
}
