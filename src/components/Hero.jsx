import React, { Suspense, lazy, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { editorialEase } from '../utils/motion';

const TypographicLotusCanvas = lazy(() => import('./TypographicLotus'));

export default function Hero({ onOpenResume }) {
  const heroRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  const handlePointerMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="min-h-0 lg:min-h-[88svh] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-16 flex flex-col justify-center relative overflow-hidden bg-[#FBFBFD]"
    >
      {/* Extracted Monochrome Holographic Text Lotus — Hero only */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none opacity-65 sm:opacity-100"
      >
        <Suspense fallback={null}>
          <TypographicLotusCanvas
            background="transparent"
            tone="light"
            externalPointerRef={pointerRef}
          />
        </Suspense>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full relative z-10">
        {/* Main Grid: Clean Monochrome Asymmetrical Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">

          {/* Left Column: Typography & Intent */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col items-start">

            {/* Introductory Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: editorialEase }}
              className="text-[2.15rem] sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold tracking-tighter text-black font-display leading-[1.08] mb-3 sm:mb-4"
            >
              Hi, I'm {personalInfo.name}.
            </motion.h1>

            {/* Role Establishment */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: editorialEase }}
              className="text-lg sm:text-2xl font-medium tracking-tight text-neutral-600 font-display mb-4 sm:mb-6"
            >
              {personalInfo.role}
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26, ease: editorialEase }}
              className="text-[15px] sm:text-lg text-neutral-700 leading-relaxed max-w-xl mb-7 sm:mb-9 font-normal"
            >
              Focused on frontend development: building responsive web interfaces, component-driven React applications, and interactive experiences centered on structure, typography, and usability.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: editorialEase }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto"
            >
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 sm:py-3.5 rounded-full bg-black text-white text-sm font-semibold tracking-wide hover:bg-neutral-800 active:scale-[0.98] transition-all shadow-sm"
              >
                <span>Explore Work</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 sm:py-3.5 rounded-full border border-neutral-300 hover:border-neutral-500 bg-white text-black text-sm font-medium tracking-wide hover:bg-neutral-50 active:scale-[0.98] transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Profile Visual & Landscape GIF Showcase */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col items-center lg:items-end">
            {/* Visual Composition: 2 Aligned Columns */}
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] sm:flex sm:flex-row items-stretch justify-center lg:justify-end gap-3 sm:gap-5 w-full max-w-[460px] sm:max-w-none">

              {/* Column 1: Profile Photo & Focus Note */}
              <div className="flex flex-col gap-2.5 sm:gap-3 w-full sm:w-48 lg:w-44 xl:w-52 shrink-0 min-w-0">
                {/* Profile Photo (Rounded-Square Container) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: editorialEase }}
                  className="relative w-full aspect-square rounded-2xl overflow-hidden border border-neutral-200 bg-white p-1 sm:p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] ring-1 ring-neutral-200/60 group/photo hover:border-neutral-300 hover:shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-all duration-500"
                >
                  <div className="w-full h-full rounded-xl overflow-hidden bg-neutral-100">
                    <img
                      src="/assets/rapiporto-square.jpeg"
                      alt="Rapi - Frontend Developer"
                      className="w-full h-full object-cover grayscale contrast-[1.05] group-hover/photo:grayscale-0 group-hover/photo:scale-105 transition-all duration-700"
                    />
                  </div>
                </motion.div>

                {/* Focus Note (Matches Photo width) */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.32, ease: editorialEase }}
                  className="flex-1 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border border-neutral-200 bg-white shadow-sm hover:border-neutral-300 transition-colors flex flex-col justify-center"
                >
                  <span className="text-[11px] sm:text-xs text-neutral-500 block mb-0.5 font-medium">Focus</span>
                  <span className="text-[11px] sm:text-sm font-semibold text-black font-display leading-snug sm:whitespace-nowrap">Frontend Web</span>
                </motion.div>
              </div>

              {/* Column 2: Landscape GIF & Core Tools Note */}
              <div className="flex flex-col gap-2.5 sm:gap-3 w-full sm:max-w-[341px] lg:max-w-[313px] xl:max-w-[370px] min-w-0">
                {/* Landscape GIF (16:9 Aspect Ratio) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.28, ease: editorialEase }}
                  className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-neutral-200 bg-white p-1 sm:p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] ring-1 ring-neutral-200/60 group/gif hover:border-neutral-300 hover:shadow-[0_14px_36px_rgba(0,0,0,0.08)] transition-all duration-500"
                >
                  <div className="w-full h-full rounded-xl overflow-hidden bg-neutral-950/[0.03] flex items-center justify-center">
                    <img
                      src="/assets/Animated GIF.gif"
                      alt="Interface motion showcase"
                      className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover/gif:scale-[1.02]"
                    />
                  </div>
                </motion.div>

                {/* Core Tools Note (Matches GIF width) */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4, ease: editorialEase }}
                  className="flex-1 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border border-neutral-200 bg-white shadow-sm hover:border-neutral-300 transition-colors flex flex-col justify-center"
                >
                  <span className="text-[11px] sm:text-xs text-neutral-500 block mb-0.5 font-medium">Core Tools</span>
                  <span className="text-[11px] sm:text-sm font-semibold text-black font-display leading-snug sm:whitespace-nowrap">React & TypeScript</span>
                </motion.div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
