'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#080A0C] border-t border-[#20282D] py-8 font-mono text-xs text-[#5F696F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[#9AA4AA]">
            SATYAM MISHRA &copy; {new Date().getFullYear()}
          </div>

          <button
            onClick={() => onNavigate('hero')}
            className="flex items-center space-x-1.5 text-[#9AA4AA] hover:text-[#7CFF4F] transition-colors bg-[#0D1114] border border-[#20282D] px-3 py-1.5 rounded"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
