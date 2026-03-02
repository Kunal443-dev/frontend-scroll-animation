import React, { useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/Herosection";
import ScrollSection from "./components/ScrollSection";
import FooterCTA from "./components/FooterCTA";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  return (
    <div className="bg-ink min-h-screen font-body">
      <div className="noise fixed inset-0 pointer-events-none z-50 opacity-[0.035]" />

      <CustomCursor />
      <Navbar />
      <HeroSection />

      <ScrollSection
        tag="Formula"
        title={["ENGINEERED", "TO EXCEL"]}
        sub="Every ingredient chosen with surgical precision. No fillers, no fluff — just the cleanest energy formulation ever bottled."
        titleColor="text-cream"
        bg="bg-ink"
      />

      <ScrollSection
        tag="Impact"
        title={["FEEL THE", "DIFFERENCE"]}
        sub="From the first sip to hours later — ItzFizz delivers sustained clarity without the crash."
        titleColor="text-accent"
        bg="bg-ink-soft"
      />

      <FooterCTA />
    </div>
  );
}