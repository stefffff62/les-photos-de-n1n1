import React from 'react';
import { ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&h=1080&fit=crop"
          alt="Photography background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/50 to-dark"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 animate-fade-in">
          Capturer <span className="text-primary">l'instant</span>
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-8 max-w-3xl mx-auto animate-fade-in-delay">
          Photographe professionnel spécialisé dans le portrait, les paysages et les événements
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
          <a
            href="#gallery"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary text-dark font-bold rounded-full hover:bg-yellow-500 transition-all transform hover:scale-105 shadow-lg"
          >
            Découvrir mon travail
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-dark transition-all transform hover:scale-105"
          >
            Me contacter
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#gallery"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce z-10"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </a>
    </section>
  );
};