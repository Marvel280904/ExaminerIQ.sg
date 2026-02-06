import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function FooterSection() {
    return (
        <footer className="bg-slate-900 text-white py-16 px-6 md:px-24">
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Logo & Tagline */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#15C39A] to-indigo-500 flex items-center justify-center">
                                <GraduationCap size={18} />
                            </div>
                            <span className="font-bold text-xl">ExaminerIQ</span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Examiner-grade A-Level essay feedback in 90 seconds. Aligned to Cambridge CIE, Edexcel, AQA, and OCR mark schemes.
                        </p>
                    </div>

                    {/* Nav Links */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-400">Product</h4>
                        <nav className="flex flex-col gap-2">
                            <Link href="#how-it-works" className="text-slate-300 hover:text-white transition-colors text-sm">
                                How It Works
                            </Link>
                            <Link href="#pricing" className="text-slate-300 hover:text-white transition-colors text-sm">
                                Pricing
                            </Link>
                            <Link href="#faq" className="text-slate-300 hover:text-white transition-colors text-sm">
                                FAQ
                            </Link>
                        </nav>
                    </div>

                    {/* Legal Links */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-400">Legal</h4>
                        <nav className="flex flex-col gap-2">
                            <Link href="/privacy" className="text-slate-300 hover:text-white transition-colors text-sm">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="text-slate-300 hover:text-white transition-colors text-sm">
                                Terms of Service
                            </Link>
                        </nav>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-800 text-center">
                    <p className="text-slate-500 text-sm">
                        &copy; 2025 ExaminerIQ. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
