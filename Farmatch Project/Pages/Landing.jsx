
import React, { useState, useEffect } from "react";
import HeroSection from "../components/landing/HeroSection.jsx";
import ProblemSection from "../components/landing/ProblemSection.jsx";
import SolutionSection from "../components/landing/SolutionSection.jsx";
import CarrilesSection from "../components/landing/CarrilesSection.jsx";
import TestimonialsSection from "../components/landing/TestimonialsSection.jsx";
import TrustSection from "../components/landing/TrustSection.jsx";
import FinalCTASection from "../components/landing/FinalCTASection.jsx";
import Footer from "../components/landing/Footer.jsx";

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-sm shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">
                Farmatch
              </span>
            </div>

            {/* Navigation - Desktop */}
            <nav className="hidden lg:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("triaje")}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
              >
                Triaje IA
              </button>
              <button
                onClick={() => scrollToSection("directorio")}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
              >
                Buscar Especialista
              </button>
              <button
                onClick={() => scrollToSection("empresas")}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
              >
                Para Empresas
              </button>
              <button className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                Iniciar Sesión
              </button>
              <button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all">
                Descargar la App
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button className="lg:hidden p-2">
              <div className="w-6 h-0.5 bg-gray-900 mb-1.5"></div>
              <div className="w-6 h-0.5 bg-gray-900 mb-1.5"></div>
              <div className="w-6 h-0.5 bg-gray-900"></div>
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <HeroSection scrollToSection={scrollToSection} />
      <ProblemSection />
      <SolutionSection scrollToSection={scrollToSection} />
      <CarrilesSection />
      <TestimonialsSection />
      <TrustSection />
      <FinalCTASection />
      <Footer scrollToSection={scrollToSection} />
    </div>
  );
}
