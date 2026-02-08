"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const plans = [
    {
        name: "Explorer",
        price: "Free",
        period: "",
        badge: null,
        features: [
            "3 essays per month",
            "All exam boards",
            "AO-by-AO scores",
            "Basic improvement tips",
        ],
        cta: "Start Free",
        highlighted: false,
    },
    {
        name: "Scholar",
        price: "$5",
        period: "/mo",
        badge: "Most Popular",
        features: [
            "Unlimited essays",
            "Detailed examiner reports",
            "Improvement tracking",
            "Priority processing",
            "Personalised action plans",
        ],
        cta: "Get Scholar",
        highlighted: true,
    },
];

export default function PricingSection() {
    return (
        <section id="pricing" className="py-20 px-6 md:px-24 bg-slate-50">
            <div className="container mx-auto max-w-4xl space-y-12">
                {/* Header */}
                <motion.div
                    className="text-center space-y-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        Start Free.{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#15C39A] to-indigo-500">
                            Upgrade When You&apos;re Ready.
                        </span>
                    </h2>
                    <p className="text-slate-600 text-lg">
                        No credit card required. No commitment.
                    </p>
                </motion.div>

                {/* Plans */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
                            className={`relative rounded-[1rem] p-8 flex flex-col ${plan.highlighted
                                    ? "bg-gradient-to-br from-white to-blue-100/50 border-2 border-[#15C39A] shadow-xl shadow-[#15C39A]/10"
                                    : "bg-white border border-slate-200 shadow-sm"
                                }`}
                        >
                            {plan.badge && (
                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#15C39A] text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                                    {plan.badge}
                                </span>
                            )}

                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                                <div className="mt-2 flex items-baseline gap-1">
                                    <span className="text-4xl font-black text-slate-900">{plan.price}</span>
                                    {plan.period && <span className="text-slate-500 font-medium">{plan.period}</span>}
                                </div>
                            </div>

                            <ul className="space-y-4 flex-1 mb-8">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3 text-slate-600">
                                        <div className="mt-1 w-5 h-5 rounded-full bg-[#15C39A]/10 flex items-center justify-center flex-shrink-0">
                                            <Check className="w-3.5 h-3.5 text-[#15C39A]" />
                                        </div>
                                        <span className="text-md font-medium">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {plan.highlighted ? (
                                <Button className="w-full h-14 text-base font-bold shadow-lg shadow-[#15C39A]/30 transform transition-transform">
                                    {plan.cta}
                                </Button>
                            ) : (
                                <button className="w-full h-14 text-base font-bold rounded-full border-2 border-slate-200 text-slate-700 hover:border-[#15C39A] hover:text-[#15C39A] hover:bg-slate-50 transition-all transform hover:scale-105">
                                    {plan.cta}
                                </button>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Token Usage */}
                <motion.p
                    className="text-center text-slate-500 text-lg font-medium"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                >
                    Plus earn tokens through gamification to unlock bonus submissions!
                </motion.p>
            </div>
        </section>
    );
}
