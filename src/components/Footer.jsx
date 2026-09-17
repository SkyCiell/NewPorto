import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setTimeString(new Intl.DateTimeFormat('en-GB', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-neutral-200 bg-[#FBFBFD]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold tracking-tight text-black font-display">
              Rapi
            </span>
            <div className="h-3 w-[1px] bg-neutral-300" />
            <span className="text-xs text-neutral-600">
              Frontend Developer
            </span>
          </div>

          {/* Time & Location (Monochrome) */}
          <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
            <span>Jakarta (UTC+7)</span>
            <span>•</span>
            <span className="tabular-nums text-neutral-800 font-medium">
              {timeString || '21:30:00'}
            </span>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 hover:text-black transition-colors"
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
