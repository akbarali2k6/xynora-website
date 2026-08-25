import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyXynoraSection } from "@/components/WhyXynoraSection";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ContactSection } from "@/components/ContactSection";
import { FinalCTASection } from "@/components/FinalCTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian-950 text-slate-100 selection:bg-brand-600 selection:text-white relative">
      {/* Top Sticky Navigation */}
      <Navbar />

      {/* Main Page Flow */}
      <main className="flex-grow">
        {/* 1. Hero with Animated Particle Canvas & Cinematic Typography */}
        <HeroSection />

        {/* 2. "More Than an Agency" About Section */}
        <AboutSection />

        {/* 3. "Built for Growth" Interactive 6 Services Spotlight Cards */}
        <ServicesSection />

        {/* 4. Strategic Pillars (Strategy, Creativity, Tech, Execution) */}
        <WhyXynoraSection />

        {/* 5. Selected Work & Project Visuals */}
        <SelectedWorkSection />

        {/* 6. 4-Step Process (Discover, Define, Create, Deliver) */}
        <ProcessSection />

        {/* 7. Interactive Project Brief / Contact Form */}
        <ContactSection />

        {/* 8. Final High-Impact Collaboration Banner */}
        <FinalCTASection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
