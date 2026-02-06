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

export default function Home() {
  return (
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
  );
}
