/**
 * Home - Main page assembling all report sections
 * Design: High-End Editorial Magazine style
 * Sections: Hero → Market Overview → Value Chain → Applications → Key Players → Policy Outlook → Footer
 */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarketOverview from "@/components/MarketOverview";
import ValueChain from "@/components/ValueChain";
import Applications from "@/components/Applications";
import KeyPlayers from "@/components/KeyPlayers";
import PolicyOutlook from "@/components/PolicyOutlook";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[oklch(0.98_0.008_90)]">
      <Navbar />
      <HeroSection />
      <MarketOverview />
      <ValueChain />
      <Applications />
      <KeyPlayers />
      <PolicyOutlook />
      <Footer />
    </div>
  );
}
