import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RegulationsBar from "./components/RegulationsBar";
import WhyRegisterSection from "./components/WhyRegisterSection";
import HowItWorksSection from "./components/HowItWorksSection";
import BenefitsSection from "./components/BenefitsSection";
import OfferSection from "./components/OfferSection";
import AwardsBar from "./components/AwardsBar";
import ReviewsSection from "./components/ReviewsSection";
import FAQSection from "./components/FAQSection";
import FinalCTASection from "./components/FinalCTASection";
import "./styles/variables.css";
import "./App.css";

export default function App() {
  return (
    <div className="app" dir="rtl" lang="ar">
      <Navbar />
      <main>
        <Hero />
        <RegulationsBar />
        <WhyRegisterSection />
        <HowItWorksSection />
        <BenefitsSection />
        <OfferSection />
        <AwardsBar />
        <ReviewsSection />
        <FAQSection />
        <FinalCTASection />
      </main>
    </div>
  );
}
