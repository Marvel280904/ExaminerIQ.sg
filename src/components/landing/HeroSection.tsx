"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Pencil, BookOpen, Lightbulb, Brain, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
    return (
        <section className="min-h-screen pt-24 pb-12 px-6 md:px-24 flex items-center bg-gradient-to-b from-blue-100/50 to-white">
            <div className="container mx-auto grid xl:grid-cols-2 gap-12 items-center">
                {/* Left Column: Text & Badges */}
                <div className="space-y-8">
                    <div className="space-y-4 text-center xl:text-left">
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                            Write Better Essays <br />
                            with{" "}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 inline-flex items-center gap-2">
                                Essay AI
                                <Sparkles className="w-8 h-8 md:w-12 md:h-12 text-yellow-400 fill-yellow-400" />
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
                            AI-powered marking calibrated to Singapore's 8881 syllabus. Instant feedback, smarter ideas, and get A scores in seconds.
                        </p>
                    </div>

                    <div className="flex items-center justify-center xl:justify-start gap-2 text-sm font-medium text-slate-600">
                        <div className="w-5 h-5 rounded-full border border-green-500 flex items-center justify-center text-green-500">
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
                        Aligned with 8881 Syllabus Standards
                    </div>

                    {/* Icons/Badges */}
                    <div className="flex items-center justify-center xl:justify-start gap-6 pt-4">
                        <AnimatedIcon delay={0}>
                            <Pencil className="w-8 h-8 text-orange-400 -rotate-12" strokeWidth={2.5} />
                        </AnimatedIcon>
                        <AnimatedIcon delay={0.1}>
                            <div className="relative">
                                <BookOpen className="w-8 h-8 text-green-500 fill-green-100" />
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-400 rounded-full" />
                            </div>
                        </AnimatedIcon>
                        <AnimatedIcon delay={0.2}>
                            <Lightbulb className="w-8 h-8 text-yellow-400 fill-yellow-100" />
                        </AnimatedIcon>
                        <AnimatedIcon delay={0.3}>
                            <Brain className="w-8 h-8 text-pink-400" />
                        </AnimatedIcon>
                        <AnimatedIcon delay={0.4}>
                            <Star className="w-8 h-8 text-yellow-500 fill-yellow-400 rotate-12" />
                        </AnimatedIcon>
                    </div>
                </div>

                {/* Right Column: Form Card */}
                <div className="relative">
                    {/* Background decorative blob */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-200 to-purple-200 rounded-[2rem] blur-2xl opacity-30" />

                    <div className="relative bg-white rounded-[2rem] p-6 md:p-8 shadow-xl border border-slate-100 space-y-6">

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-md font-bold text-slate-700">Essay Question</label>
                                <Input placeholder="Do you think homework is necessary for students?" className="h-14 px-4 mt-1 text-slate-700 bg-slate-50 border-slate-200 focus:bg-white transition-colors" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-md font-bold text-slate-700">Your Essay</label>
                                <Textarea
                                    placeholder="Write your essay here... Don't worry, we'll help improve it!"
                                    className="min-h-[200px] p-4 mt-1 text-slate-700 bg-slate-50 border-slate-200 focus:bg-white transition-colors resize-none"
                                />
                            </div>
                        </div>

                        <Button className="w-full h-14 text-base font-bold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-shadow">
                            <span className="mr-2">🎯</span> Mark My Essay!
                        </Button>

                    </div>
                </div>
            </div>
        </section>
    );
}

function AnimatedIcon({ children, delay }: { children: React.ReactNode; delay: number }) {
    return (
        <div className={`hover:-translate-y-2 transition-transform duration-300 cursor-pointer animate-in fade-in zoom-in duration-700 fill-mode-backwards`} style={{ animationDelay: `${delay * 1000}ms` }}>
            {children}
        </div>
    )
}
