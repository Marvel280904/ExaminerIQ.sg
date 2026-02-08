"use client";

import { User, Flame, Users, TrendingUp, Star, Trophy, Sparkles, Zap, Circle } from "lucide-react";
import { motion } from "framer-motion";

// Floating decoration component
const FloatingIcon = ({ icon: Icon, delay = 0, duration = 4, className = "" }: any) => {
    return (
        <motion.div
            initial={{ y: 0, opacity: 0.2, scale: 0.8 }}
            animate={{
                y: [-20, 20, -20],
                opacity: [0.2, 0.5, 0.2],
                rotate: [0, 10, -10, 0],
                scale: [0.8, 1, 0.8]
            }}
            transition={{
                duration,
                delay,
                repeat: Infinity,
                ease: "easeInOut"
            }}
            className={`absolute ${className} pointer-events-none z-0`}
        >
            <Icon className="w-8 h-8 drop-shadow-xl" />
        </motion.div>
    );
};

const tokenMethods = [
    {
        icon: User,
        tokens: "Earn 50 tokens",
        title: "Complete Your Profile",
        description: "Fill in your subjects, exam board, and target grades.",
        color: "text-emerald-500",
        accent: "bg-emerald-500",
        bg: "bg-emerald-50",
        shadow: "shadow-emerald-200/50",
    },
    {
        icon: Flame,
        tokens: "Earn 10 tokens per essay",
        title: "Submit Essays Regularly",
        description: "Build a daily habit. Streak bonuses for consecutive days.",
        color: "text-amber-500",
        accent: "bg-amber-500",
        bg: "bg-amber-50",
        shadow: "shadow-amber-200/50",
    },
    {
        icon: Users,
        tokens: "Earn 100 tokens per referral",
        title: "Refer To Your Friends",
        description: "Share your link. When a friend signs up, you both earn.",
        color: "text-indigo-500",
        accent: "bg-indigo-500",
        bg: "bg-indigo-50",
        shadow: "shadow-indigo-200/50",
    },
    {
        icon: TrendingUp,
        tokens: "Earn 25 tokens",
        title: "Hit Improvement Milestones",
        description: "Move up a band? We'll reward your progress.",
        color: "text-purple-500",
        accent: "bg-purple-500",
        bg: "bg-purple-50",
        shadow: "shadow-purple-200/50",
    },
];

export default function TokenSystemSection() {
    return (
        <section className="py-24 px-6 md:px-24 bg-slate-50 relative overflow-hidden">
            {/* Animated background gradient blobs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-gradient-to-br from-[#15C39A]/30 to-indigo-300/30 rounded-full blur-[100px]"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-24 -right-24 w-[500px] h-[500px] bg-gradient-to-br from-indigo-300/30 to-purple-300/30 rounded-full blur-[100px]"
            />

            {/* Floating Decorations */}
            <FloatingIcon icon={Star} delay={0} className="top-20 left-[5%] text-amber-400" />
            <FloatingIcon icon={Trophy} delay={1} duration={5} className="bottom-40 right-[8%] text-indigo-400" />
            <FloatingIcon icon={Zap} delay={0.5} duration={3} className="top-40 right-[15%] text-[#15C39A]" />
            <FloatingIcon icon={Sparkles} delay={1.5} className="bottom-20 left-[10%] text-purple-400" />
            <FloatingIcon icon={Flame} delay={0.8} duration={3.5} className="top-[15%] left-[25%] text-orange-500" />
            <FloatingIcon icon={Circle} delay={1.2} duration={4.5} className="bottom-[15%] right-[25%] text-emerald-400" />
            <FloatingIcon icon={TrendingUp} delay={0.3} duration={5.5} className="top-[45%] left-[10%] text-indigo-500" />

            <div className="container mx-auto max-w-6xl space-y-16 relative z-10">
                {/* Header */}
                <motion.div
                    className="text-center space-y-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
                        Earn Tokens.{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#15C39A] via-[#15C39A] to-indigo-500">
                            Unlock Rewards.
                        </span>
                    </h2>
                    <p className="text-slate-600 text-xl max-w-2xl mx-auto">
                        ExaminerIQ rewards regular practice. The more you write, the more you win.
                    </p>
                </motion.div>

                {/* Token Methods */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                    {tokenMethods.map((method, index) => (
                        <motion.div
                            key={method.title}
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.1,
                                duration: 0.6,
                                type: "spring",
                                stiffness: 100,
                                damping: 15
                            }}
                            whileHover={{
                                y: -12,
                                rotateZ: 1,
                                transition: { type: "spring", stiffness: 300, damping: 15 }
                            }}
                            className="group relative bg-white border border-slate-100 rounded-[2rem] p-8 shadow-xl hover:shadow-2xl overflow-hidden"
                        >
                            {/* Card Background Pattern */}
                            <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full ${method.bg} opacity-20 group-hover:scale-150 transition-transform duration-500`} />

                            <div className="relative z-10 space-y-6">
                                <div className={`w-14 h-14 rounded-2xl ${method.bg} flex items-center justify-center shadow-inner`}>
                                    <method.icon className={`w-7 h-7 ${method.color} transform transition-transform group-hover:scale-125 duration-300`} />
                                </div>
                                <div className="space-y-2">
                                    <p className={`text-sm font-black uppercase tracking-widest ${method.color}`}>
                                        {method.tokens}
                                    </p>
                                    <h3 className="font-extrabold text-slate-900 text-xl leading-tight">
                                        {method.title}
                                    </h3>
                                </div>
                                <p className="text-slate-600 text-sm leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                                    {method.description}
                                </p>
                            </div>

                            {/* Decorative Bottom Bar */}
                            <div className={`absolute bottom-0 left-0 h-1.5 w-full ${method.accent} opacity-20 group-hover:opacity-100 transition-opacity`} />

                            {/* Glossy sweep */}
                            <div className="absolute inset-0 z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-tr from-transparent via-white/20 to-transparent skew-x-[-25deg]" />
                        </motion.div>
                    ))}
                </div>

                {/* Token Usage */}
                <motion.div
                    className="text-center pt-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 1 }}
                >
                    <div className="inline-block bg-white px-8 py-4 rounded-2xl shadow-lg border border-slate-100">
                        <p className="text-slate-500 text-lg font-medium flex items-center gap-3">
                            <Sparkles className="w-5 h-5 text-[#15C39A]" />
                            <span>Spend tokens on priority processing, rewrite suggestions & extra essays.</span>
                            <Sparkles className="w-5 h-5 text-indigo-400" />
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
