import HeroSection from "@/components/landing/HeroSection";
import BoardTrustBar from "@/components/landing/BoardTrustBar";
import ProblemSection from "@/components/landing/ProblemSection";
import TechMoatSection from "@/components/landing/TechMoatSection";
import StudentsLoveSection from "@/components/landing/StudentsLoveSection";
import ProductDemoSection from "@/components/landing/ProductDemoSection";
import StepsSection from "@/components/landing/StepsSection";
import NeedsSection from "@/components/landing/NeedsSection";
import TokenSystemSection from "@/components/landing/TokenSystemSection";
import PricingSection from "@/components/landing/PricingSection";
import FAQSection from "@/components/landing/FAQSection";
import FooterSection from "@/components/landing/FooterSection";

const siteUrl = "https://examineriq.sg";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ExaminerIQ",
  url: siteUrl,
  logo: `${siteUrl}/og-image.png`,
  description:
    "AI-powered A-Level essay assessment platform aligned to Cambridge CIE, Edexcel, AQA, and OCR mark schemes.",
  sameAs: [],
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ExaminerIQ",
  url: siteUrl,
  description:
    "AI-powered essay assessment aligned to Cambridge CIE, Edexcel, AQA, and OCR mark schemes. Get detailed examiner feedback in 90 seconds.",
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ExaminerIQ",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  url: siteUrl,
  description:
    "AI-powered A-Level essay feedback tool. Multi-agent architecture delivers AO1-AO4 examiner-grade assessment in 90 seconds.",
  offers: [
    {
      "@type": "Offer",
      name: "Explorer",
      price: "0",
      priceCurrency: "USD",
      description: "3 free essays per month with AO-by-AO scoring",
    },
    {
      "@type": "Offer",
      name: "Scholar",
      price: "5.00",
      priceCurrency: "USD",
      priceValidUntil: "2026-12-31",
      description:
        "Unlimited essays, detailed examiner reports, improvement tracking, and personalised action plans",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    ratingCount: "120",
    bestRating: "5",
    worstRating: "1",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How is ExaminerIQ different from ChatGPT?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ChatGPT gives generic writing feedback. ExaminerIQ runs specialist AI agents — each calibrated to a specific Assessment Objective (AO1-AO4) — and maps every piece of feedback directly to the mark scheme your examiner uses. It's purpose-built for A-Level essays, not general conversation.",
      },
    },
    {
      "@type": "Question",
      name: "Which exam boards do you support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We support Cambridge CIE, Edexcel, AQA, and OCR. Select your exam board when submitting, and our agents calibrate to that board's specific mark scheme and band descriptors.",
      },
    },
    {
      "@type": "Question",
      name: "How long does feedback take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most essays receive full examiner-grade feedback within 90 seconds. Our multi-agent system runs in parallel, so you get a complete AO breakdown, strengths, improvements, and an action plan almost instantly.",
      },
    },
    {
      "@type": "Question",
      name: "Is my essay data stored or used for training?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your essays are processed for feedback and stored securely in your account for progress tracking. We never use your essays to train our AI models. You can delete your data at any time.",
      },
    },
    {
      "@type": "Question",
      name: "What subjects work best?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ExaminerIQ works with any essay-based A-Level subject: History, English Literature, Politics, Sociology, Economics, Religious Studies, and more. Any subject with AO-based mark schemes is supported.",
      },
    },
    {
      "@type": "Question",
      name: "Can I resubmit after improving?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely! Resubmit improved versions and compare your scores side-by-side. Track how your AO scores change over time and see exactly where you've improved.",
      },
    },
    {
      "@type": "Question",
      name: "Is it really free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — the Explorer plan gives you 3 free essays per month with full AO-by-AO scoring. For unlimited essays and detailed examiner reports, the Scholar plan is $5/month. You can also earn tokens through gamification to unlock bonus submissions.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webSiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareAppSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <main>
        <HeroSection />
        <BoardTrustBar />
        <ProblemSection />
        <TechMoatSection />
        <StudentsLoveSection />
        <ProductDemoSection />
        <StepsSection />
        <NeedsSection />
        <TokenSystemSection />
        <PricingSection />
        <FAQSection />
        <FooterSection />
      </main>
    </>
  );
}
