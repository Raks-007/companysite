"use client";

import { useMousePosition } from "@/utils/useMousePosition";
import { AnimatedBackground } from "@/components/AnimatedBackground/AnimatedBackground";
import { Navigation } from "@/components/Navigation/Navigation";
import { HeroSection } from "@/components/HeroSection/HeroSection";
import { ServicesSection } from "@/components/ServicesSection/ServicesSection";
import { AboutSection } from "@/components/AboutSection/AboutSection";
import { ContactSection } from "@/components/ContactSection/ContactSection";
import { Footer } from "@/components/Footer/Footer";

export default function HomePage() {
  const mousePosition = useMousePosition();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 text-gray-900 overflow-hidden">
      <AnimatedBackground mousePosition={mousePosition} />
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}