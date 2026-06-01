"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TargetProfiles from "@/components/TargetProfiles";
import Roadmap from "@/components/Roadmap";
import ChaosCalculator from "@/components/ChaosCalculator";
import AboutMelissa from "@/components/AboutMelissa";
import FAQ from "@/components/FAQ";
import CheckoutModal from "@/components/CheckoutModal";
import Footer from "@/components/Footer";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index: React.FC = () => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const openCheckout = () => setIsCheckoutOpen(true);
  const closeCheckout = () => setIsCheckoutOpen(false);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200 overflow-x-hidden">
      
      {/* Dynamic Header */}
      <Header onOpenCheckout={openCheckout} />

      {/* Hero Section - Matching 1.jpg */}
      <Hero onOpenCheckout={openCheckout} />

      {/* Target Profiles Section - Matching 2.jpg */}
      <TargetProfiles />

      {/* Live Roadmap Section - Matching 3.jpg */}
      <Roadmap />

      {/* Interactive Chaos Calculator Tool */}
      <ChaosCalculator />

      {/* About Melissa & Social Proof - Matching 4.jpg */}
      <AboutMelissa onOpenCheckout={openCheckout} />

      {/* FAQ Accordions block */}
      <FAQ />

      {/* Checkout Drawer/Modal Popover */}
      <CheckoutModal isOpen={isCheckoutOpen} onClose={closeCheckout} />

      {/* Elegant Footer */}
      <Footer onOpenCheckout={openCheckout} />

      {/* Made with Dyad branding */}
      <div className="bg-neutral-950 py-4 border-t border-neutral-900/40">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;