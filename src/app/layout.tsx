import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://examineriq.sg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ExaminerIQ — Examiner-Grade A-Level Feedback in 90 Seconds",
    template: "%s | ExaminerIQ",
  },
  description:
    "AI-powered essay assessment aligned to Cambridge CIE, Edexcel, AQA, and OCR mark schemes. Get detailed AO1-AO4 examiner feedback on your A-Level essays in 90 seconds.",
  keywords: [
    "A-Level essay feedback",
    "AI essay marker",
    "Cambridge CIE essay",
    "Edexcel essay feedback",
    "AQA essay marking",
    "OCR essay assessment",
    "AO1 AO2 AO3 AO4",
    "A-Level revision",
    "essay grading AI",
    "exam board mark scheme",
    "essay improvement",
    "examiner feedback",
    "A-Level History essay",
    "A-Level English Literature essay",
    "A-Level Politics essay",
    "A-Level Sociology essay",
    "formative assessment AI",
    "ExaminerIQ",
  ],
  authors: [{ name: "ExaminerIQ" }],
  creator: "ExaminerIQ",
  publisher: "ExaminerIQ",
  category: "Education",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "ExaminerIQ",
    title: "ExaminerIQ — Examiner-Grade A-Level Feedback in 90 Seconds",
    description:
      "AI-powered essay assessment aligned to Cambridge CIE, Edexcel, AQA, and OCR mark schemes. Get detailed AO1-AO4 examiner feedback in 90 seconds.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ExaminerIQ — AI-powered A-Level essay feedback aligned to AO1-AO4 mark schemes",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ExaminerIQ — Examiner-Grade A-Level Feedback in 90 Seconds",
    description:
      "AI-powered essay assessment aligned to Cambridge CIE, Edexcel, AQA, and OCR mark schemes. 90-second AO1-AO4 feedback.",
    images: ["/og-image.png"],
    creator: "@ExaminerIQ",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
