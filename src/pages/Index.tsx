import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import TokenomicsSection from "@/components/landing/TokenomicsSection";
import Web3ImpactSection from "@/components/landing/Web3ImpactSection";
import CTASection from "@/components/landing/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TokenomicsSection />
        <Web3ImpactSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
