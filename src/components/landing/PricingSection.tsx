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
                <div className="text-center space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                        Start Free.{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#15C39A] to-indigo-500">
                            Upgrade When You&apos;re Ready.
                        </span>
                    </h2>
                    <p className="text-slate-600 text-lg">
                        No credit card required. No commitment.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.5 }}
                            className={`relative rounded-2xl p-8 space-y-6 ${
                                plan.highlighted
                                    ? "bg-white border-2 border-[#15C39A] shadow-lg shadow-[#15C39A]/10"
                                    : "bg-white border border-slate-200"
                            }`}
                        >
                            {plan.badge && (
                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#15C39A] text-white text-xs font-bold px-4 py-1 rounded-full">
                                    {plan.badge}
                                </span>
                            )}

                            <div>
                                <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                                <div className="mt-2 flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                                    {plan.period && <span className="text-slate-500">{plan.period}</span>}
                                </div>
                            </div>

                            <ul className="space-y-3">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-3 text-slate-600">
                                        <Check className="w-5 h-5 text-[#15C39A] flex-shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            {plan.highlighted ? (
                                <Button className="w-full h-12 text-base font-bold">
                                    {plan.cta}
                                </Button>
                            ) : (
                                <button className="w-full h-12 text-base font-bold rounded-full border-2 border-slate-300 text-slate-700 hover:border-[#15C39A] hover:text-[#15C39A] transition-colors">
                                    {plan.cta}
                                </button>
                            )}
                        </motion.div>
                    ))}
                </div>

                <p className="text-center text-slate-500 text-sm">
                    Plus earn tokens through gamification to unlock bonus submissions!
                </p>
            </div>
        </section>
    );
}
