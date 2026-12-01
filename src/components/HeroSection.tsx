'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { HeroArchitectureDiagram } from './HeroArchitectureDiagram';
import { ArrowDown, Github } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  return (
    <section id="hero" className="pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[#20282D]/80 relative overflow-hidden">
      
      {/* Background subtle grid effect */}
      <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Headline & Bio */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="inline-flex items-center space-x-2 bg-[#0D1114] border border-[#20282D] px-3 py-1 rounded font-mono text-xs text-[#9AA4AA]">
              <span className="w-2 h-2 bg-[#7CFF4F] rounded-full"></span>
              <span className="text-[#F1F3F4] font-medium">SATYAM MISHRA</span>
              <span className="text-[#5F696F]">/ SOFTWARE ENGINEER</span>
            </div>

            <div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F1F3F4] leading-[1.08] font-sans">
                I BUILD <br />
                <span className="text-[#7CFF4F] text-glow-green">INTELLIGENT</span> <br />
                SYSTEMS.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#9AA4AA] max-w-xl font-normal leading-relaxed">
                {PORTFOLIO_DATA.engineer.subheadline}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs pt-2">
              <button
                onClick={() => onNavigate('work')}
                className="bg-[#7CFF4F] text-[#080A0C] hover:bg-[#68e03d] font-bold px-6 py-3 rounded border border-[#7CFF4F] transition-all flex items-center space-x-2 group shadow-lg shadow-[#7CFF4F]/10"
              >
                <span>VIEW PROJECTS</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <a
                href={PORTFOLIO_DATA.engineer.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0D1114] text-[#F1F3F4] hover:border-[#7CFF4F]/50 hover:text-[#7CFF4F] px-6 py-3 rounded border border-[#20282D] transition-all flex items-center space-x-2"
              >
                <Github className="w-4 h-4" />
                <span>GITHUB</span>
              </a>
            </div>

          </div>

          {/* Right Column: Hero Architecture Diagram */}
          <div className="lg:col-span-5 w-full">
            <HeroArchitectureDiagram />
          </div>

        </div>

      </div>
    </section>
  );
};
