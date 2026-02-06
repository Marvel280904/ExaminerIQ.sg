"use client";

import { User, Flame, Users, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const tokenMethods = [
    {
        icon: User,
        tokens: "Earn 50 tokens",
        title: "Complete Your Profile",
        description: "Fill in your subjects, exam board, and target grades.",
        color: "text-[#15C39A]",
        bg: "bg-green-50",
    },
    {
        icon: Flame,
        tokens: "Earn 10 tokens per essay",
        title: "Submit Essays Regularly",
        description: "Build a daily habit. Streak bonuses for consecutive days.",
        color: "text-amber-500",
        bg: "bg-amber-50",
    },
    {
        icon: Users,
        tokens: "Earn 100 tokens per referral",
        title: "Refer Friends",
        description: "Share your link. When a friend signs up, you both earn.",
        color: "text-indigo-500",
        bg: "bg-indigo-50",
    },
    {
        icon: TrendingUp,
        tokens: "Earn 25 tokens",
        title: "Hit Improvement Milestones",
        description: "Move up a band? We'll reward your progress.",
        color: "text-purple-500",
        bg: "bg-purple-50",
    },
];

export default function TokenSystemSection() {
    return (
        <section className="py-20 px-6 md:px-24 bg-white">
            <div className="container mx-auto max-w-6xl space-y-12">
                <div className="text-center space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        Earn Tokens.{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#15C39A] to-indigo-500">
                            Unlock Rewards.
                        </span>
                    </h2>
                    <p className="text-slate-600 text-xl max-w-2xl mx-auto">
                        ExaminerIQ rewards consistent practice with tokens you can spend on premium features.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                    {tokenMethods.map((method, index) => (
                        <motion.div
                            key={method.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 hover:shadow-lg transition-all duration-300 space-y-4"
                        >
                            <div className={`w-12 h-12 rounded-xl ${method.bg} flex items-center justify-center`}>
                                <method.icon className={`w-6 h-6 ${method.color}`} />
                            </div>
                            <p className={`text-sm font-bold ${method.color}`}>{method.tokens}</p>
                            <h3 className="font-bold text-slate-900 text-lg">{method.title}</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">{method.description}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center">
                    <p className="text-slate-500 text-sm max-w-lg mx-auto">
                        Spend tokens on extra essay submissions, detailed rewrite suggestions, and priority processing.
                    </p>
                </div>
            </div>
        </section>
    );
}
