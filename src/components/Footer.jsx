import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] md:py-12 border-t border-neutral-200 bg-[#FBFBFD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">

          {/* Brand */}
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="text-sm font-bold tracking-tight text-black font-display">
              Rapi
            </span>
            <div className="h-3 w-[1px] bg-neutral-300" />
            <span className="text-xs text-neutral-600">
              Frontend Developer
            </span>
          </div>

          {/* Back to top */}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 min-h-[44px] px-3 rounded-full text-xs font-medium text-neutral-700 hover:text-black hover:bg-neutral-100 active:scale-[0.98] transition-all"
          >
            <span>Back to top</span>
            <div className="p-1 rounded-full border border-neutral-300">
              <ArrowUp className="w-3 h-3" />
            </div>
          </button>

        </div>
      </div>
    </footer>
  );
}
