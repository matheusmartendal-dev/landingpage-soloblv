/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import SpecsSection from "./components/SpecsSection";
import ConceptSection from "./components/ConceptSection";
import ModernCarousel from "./components/ModernCarousel";
import DifferentialsSection from "./components/DifferentialsSection";
import InteractiveMapSection from "./components/InteractiveMapSection";
import FloorPlansSection from "./components/FloorPlansSection";
import ContactFormSection from "./components/ContactFormSection";
import Footer from "./components/Footer";
import DotIndicator from "./components/DotIndicator";
import RegisterModal from "./components/RegisterModal";
import GalleryCarousel from "./components/GalleryCarousel";

const SECTIONS = [
  { id: "hero-section", label: "Solo Blvd." },
  { id: "specs-section", label: "Características" },
  { id: "concept-section", label: "Conceito" },
  { id: "modern-carousel-section", label: "Galeria" },
  { id: "differentials-section", label: "Diferenciais" },
  { id: "map-section", label: "Localização" },
  { id: "floorplans-section", label: "Plantas" },
  { id: "contact-form-section", label: "Contato" },
];

export default function App() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const handleContactClick = () => {
    setIsRegisterOpen(true);
  };

  const handleGalleryClick = () => {
    setIsGalleryOpen(true);
  };

  const handleMapClick = () => {
    const section = document.getElementById("map-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      id="root-editorial-layout"
      className="bg-[#111111] min-h-screen text-[#D8D8D2] font-sans relative antialiased px-3 sm:px-4 md:px-8 py-3 sm:py-4 md:py-6"
    >
      {/* Editorial Frame Border - Inset look for Desktop */}
      <div 
        id="desktop-frame-border" 
        className="pointer-events-none fixed inset-3 md:inset-5 border border-[#D8D8D2]/10 z-40 hidden md:block" 
      />

      {/* Stylized Vertical Grid Lines */}
      <div className="fixed inset-y-0 left-10 w-[1px] bg-[#D8D8D2]/5 pointer-events-none z-10" />
      <div className="fixed inset-y-0 left-1/3 w-[1px] bg-[#D8D8D2]/5 pointer-events-none z-10 hidden lg:block" />
      <div className="fixed inset-y-0 right-1/3 w-[1px] bg-[#D8D8D2]/5 pointer-events-none z-10 hidden lg:block" />
      <div className="fixed inset-y-0 right-10 w-[1px] bg-[#D8D8D2]/5 pointer-events-none z-10" />

      {/* Luxury Brand Header */}
      <Header
        onContactClick={handleContactClick}
        onGalleryClick={handleGalleryClick}
        onMapClick={handleMapClick}
      />

      {/* Vertical Floating Dots Nav */}
      <DotIndicator sections={SECTIONS} />

      {/* Main Content Stream */}
      <main id="main-content-stream" className="relative z-10">
        
        {/* SECTION 1 - Hero Introduction */}
        <HeroSection
          onSeeHomeClick={handleContactClick}
        />

        {/* SECTION 2 - Characteristics & Physical specs */}
        <SpecsSection onCtaClick={handleContactClick} />

        {/* SECTION 3 - Musical Inspiration Editorial Statement */}
        <ConceptSection />

        {/* SECTION 4 - Dynamic modern presentation sliding Gallery */}
        <ModernCarousel />

        {/* SECTION 5 - Specialized Categories of Differentials */}
        <DifferentialsSection onCtaClick={handleContactClick} />

        {/* SECTION 6 - Interactive embedded neighborhood location overview */}
        <InteractiveMapSection />

        {/* SECTION 7 - Horizontal stylized structural blueprints carousel */}
        <FloorPlansSection />

        {/* SECTION 8 - Bespoke offline visit invitations & complete lead form */}
        <ContactFormSection />

      </main>

      {/* Architectural minimal footer */}
      <Footer
        onContactClick={handleContactClick}
        onGalleryClick={handleGalleryClick}
        onMapClick={handleMapClick}
      />

      {/* Interactive Registration Drawer */}
      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />

      {/* Interactive Portfolio Gallery Drawer */}
      <GalleryCarousel
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
      />

      {/* Bottom status/location pill indicator to make it feel expensive */}
      <div 
        id="location-status-badge"
        className="fixed bottom-6 left-6 md:left-12 bg-[#151515] border border-[#D8D8D2]/15 px-3 py-1.5 flex items-center gap-2 z-30 pointer-events-none text-[9px] uppercase tracking-widest text-[#D8D8D2]/65 select-none"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#C9C7BA] animate-pulse" />
        <span>São José, SC &mdash; Plantão de Vendas Ativo</span>
      </div>
    </div>
  );
}
