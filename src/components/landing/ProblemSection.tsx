"use client";

import { Clock, Zap, Star, Sparkles, BookOpen, Heart, Award, TrendingDown, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

// Enhanced floating decoration component with more playful animations
const FloatingIcon = ({ icon: Icon, delay = 0, duration = 3, className = "" }: any) => {
    return (
        <motion.div
            initial={{ y: 0, opacity: 0.4, scale: 0.8 }}
            animate={{
                y: [-20, 20, -20],
                opacity: [0.3, 0.8, 0.3],
                rotate: [0, 15, -15, 0],
                scale: [0.8, 1.1, 0.8]
            }}
            transition={{
                duration,
                delay,
                repeat: Infinity,
                ease: "easeInOut"
            }}
            className={`absolute ${className} pointer-events-none`}
        >
            <Icon className="w-6 h-6 drop-shadow-lg" />
        </motion.div>
    );
};

// Bouncing badge component
const BouncingBadge = ({ icon: Icon, label, color }: any) => {
    return (
        <div className="flex items-center gap-2 transition-all duration-300 group-hover:translate-y-[-4px]">
            <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", type: "tween" }}
                className={`w-10 h-10 rounded-full ${color} flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-125 group-hover:shadow-xl group-hover:rotate-12`}
            >
                <Icon className="w-5 h-5 transition-transform group-hover:scale-110" />
            </motion.div>
            <span className="font-bold tracking-wide text-sm uppercase transition-all group-hover:scale-105 group-hover:tracking-wider">{label}</span>
        </div>
    );
};

export default function ProblemSection() {
    return (
        <section className="py-20 px-6 md:px-24 relative overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/30 to-slate-50">
            {/* Animated background gradient blobs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-pink-300/40 to-purple-300/40 rounded-full blur-3xl"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-300/40 to-cyan-300/40 rounded-full blur-3xl"
            />

            {/* Floating decorative elements with more variety */}
            <FloatingIcon icon={Star} delay={0} duration={3} className="top-20 left-[10%] text-yellow-400" />
            <FloatingIcon icon={Sparkles} delay={0.5} duration={4} className="top-40 right-[15%] text-pink-400" />
            <FloatingIcon icon={BookOpen} delay={1} duration={5} className="bottom-32 left-[12%] text-blue-400" />
            <FloatingIcon icon={Heart} delay={1.5} duration={3.5} className="top-10 right-[25%] text-red-400" />
            <FloatingIcon icon={Award} delay={2} duration={4.5} className="bottom-20 right-[10%] text-purple-400" />
            <FloatingIcon icon={Star} delay={0.7} duration={3.8} className="top-32 right-[60%] text-indigo-400" />
            <FloatingIcon icon={Sparkles} delay={1.2} duration={4.2} className="bottom-40 right-[50%] text-yellow-300" />

            <div className="container mx-auto max-w-6xl space-y-12 relative z-10">
                {/* Header with animated gradient text */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center space-y-4"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        The Feedback Gap is{" "}
                        <span className="bg-gradient-to-r from-green-500 via-green-500 to-green-600 bg-clip-text text-transparent">
                            Costing You Grades
                        </span>
                    </h2>
                    <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                        See the dramatic difference in learning speed ⚡
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {/* Problem Card - Enhanced with bouncy animations */}
                    <motion.div
                        initial={{ opacity: 0, x: -40, rotateY: 10 }}
                        whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.7,
                            type: "spring",
                            stiffness: 100
                        }}
                        whileHover={{
                            scale: 1.05,
                            y: -10,
                            rotateZ: -2,
                            transition: {
                                type: "spring",
                                stiffness: 300,
                                damping: 15
                            }
                        }}
                        className="bg-gradient-to-br from-red-50 via-pink-50 to-red-50 border-2 border-red-200 rounded-3xl p-8 space-y-6 shadow-xl hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group cursor-pointer"
                    >
                        {/* Animated background pattern */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute -top-10 -right-10 w-40 h-40 bg-red-200/20 rounded-full blur-2xl"
                        />

                        {/* Sad emoji indicator */}
                        <motion.div
                            animate={{ rotate: [0, -10, 10, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", type: "tween" }}
                            className="absolute top-4 right-4 text-4xl opacity-20"
                        >
                            😔
                        </motion.div>

                        <BouncingBadge
                            icon={Clock}
                            label="Traditional Marking"
                            color="bg-gradient-to-br from-red-100 to-red-200 text-red-600"
                        />

                        <div className="transition-transform group-hover:scale-110">
                            <p className="text-6xl md:text-7xl font-extrabold bg-gradient-to-br from-red-500 to-red-700 bg-clip-text text-transparent">
                                17 days
                            </p>
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "100%" }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="h-1 bg-gradient-to-r from-red-400 to-red-600 rounded-full mt-2"
                            />
                        </div>

                        <p className="text-red-700 font-semibold text-lg flex items-center gap-2">
                            <TrendingDown className="w-5 h-5" />
                            Average wait for essay feedback
                        </p>

                        <ul className="space-y-3 text-red-700 text-md">
                            {[
                                "Context decay — you forget what you wrote",
                                "Same mistakes repeated across multiple essays"
                            ].map((item, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 + idx * 0.1 }}
                                    className="flex items-start gap-3 transition-transform group-hover:translate-x-2"
                                >
                                    <motion.span
                                        animate={{ scale: [1, 1.3, 1] }}
                                        transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                                        className="mt-1.5 w-2 h-2 rounded-full bg-red-500 flex-shrink-0 shadow-lg shadow-red-300"
                                    />
                                    <span className="leading-relaxed transition-colors group-hover:text-red-800">
                                        {item}
                                    </span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Solution Card - Enhanced with bouncy animations */}
                    <motion.div
                        initial={{ opacity: 0, x: 40, rotateY: -10 }}
                        whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.7,
                            type: "spring",
                            stiffness: 100
                        }}
                        whileHover={{
                            scale: 1.05,
                            y: -10,
                            rotateZ: 2,
                            transition: {
                                type: "spring",
                                stiffness: 300,
                                damping: 15
                            }
                        }}
                        className="bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 border-2 border-[#15C39A]/40 rounded-3xl p-8 space-y-6 shadow-xl hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group cursor-pointer"
                    >
                        {/* Animated background pattern */}
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#15C39A]/20 rounded-full blur-2xl"
                        />

                        {/* Happy emoji indicator */}
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", type: "tween" }}
                            className="absolute top-4 right-4 text-4xl opacity-20"
                        >
                            🎉
                        </motion.div>

                        <BouncingBadge
                            icon={Zap}
                            label="ExaminerIQ"
                            color="bg-gradient-to-br from-[#15C39A]/20 to-[#15C39A]/30 text-[#027E6F]"
                        />

                        <div className="transition-transform group-hover:scale-110">
                            <p className="text-6xl md:text-7xl font-extrabold bg-gradient-to-br from-[#15C39A] to-[#027E6F] bg-clip-text text-transparent">
                                90 sec
                            </p>
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "100%" }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="h-1 bg-gradient-to-r from-[#15C39A] to-[#027E6F] rounded-full mt-2"
                            />
                        </div>

                        <p className="text-[#027E6F] font-semibold text-lg flex items-center gap-2">
                            <TrendingUp className="w-5 h-5" />
                            Detailed examiner-grade feedback
                        </p>

                        <ul className="space-y-3 text-[#027E6F] text-md">
                            {[
                                "Immediate iteration while context is fresh",
                                "Target band tracking across attempts"
                            ].map((item, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 + idx * 0.1 }}
                                    className="flex items-start gap-3 transition-transform group-hover:translate-x-2"
                                >
                                    <motion.span
                                        animate={{ scale: [1, 1.3, 1] }}
                                        transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                                        className="mt-1.5 w-2 h-2 rounded-full bg-[#15C39A] flex-shrink-0 shadow-lg shadow-[#15C39A]/50"
                                    />
                                    <span className="leading-relaxed transition-colors group-hover:text-[#027E6F]/90">
                                        {item}
                                    </span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Fun comparison arrow */}
                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                    className="flex justify-center"
                >
                    <motion.div
                        animate={{ x: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="bg-white px-6 py-3 rounded-full shadow-lg border-2 border-slate-200 flex items-center gap-2 text-slate-700 font-semibold"
                    >
                        <span className="text-2xl">⚡</span>
                        <span>283x Faster!</span>
                        <span className="text-2xl">⚡</span>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
