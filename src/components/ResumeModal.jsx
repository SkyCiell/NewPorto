import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer } from 'lucide-react';
import { personalInfo, aboutData, journeyMilestones, skillCategories } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <AnimatePresence>
      <div
        data-lenis-prevent
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2.5 sm:p-6 overflow-hidden print:static print:overflow-visible print:p-0"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-xs print:hidden"
        />

        {/* Modal Container */}
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl bg-white border border-neutral-300 rounded-2xl shadow-xl overflow-hidden z-10 my-0 sm:my-8 max-h-[90dvh] flex flex-col print:border-none print:shadow-none print:m-0 print:max-h-none print:w-full"
        >
          {/* Header Action Bar */}
          <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-2.5 sm:py-4 border-b border-neutral-200 shrink-0 print:hidden">
            <span className="text-sm font-semibold text-black min-w-0 truncate">
              CV: {personalInfo.name}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl sm:rounded-lg border border-neutral-300 text-neutral-800 hover:bg-neutral-100 active:scale-[0.96] text-xs font-medium transition-all"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-neutral-500 hover:text-black hover:bg-neutral-100 active:scale-[0.96] transition-all"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable CV Content */}
          <div
            data-lenis-prevent
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y p-5 sm:p-8 md:p-12 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pb-12 space-y-6 sm:space-y-8 bg-white text-black print:overflow-visible print:p-0"
          >
            {/* CV Title Header */}
            <div className="border-b border-neutral-200 pb-5 sm:pb-6">
              <h2 id="resume-modal-title" className="text-2xl sm:text-3xl font-bold tracking-tight font-display mb-1 text-black">
                {personalInfo.name}
              </h2>
              <p className="text-sm font-medium text-neutral-700 font-display mb-3">
                {personalInfo.role}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-neutral-600">
                <span>{personalInfo.location}</span>
                <span className="hidden sm:inline">•</span>
                <a href={`mailto:${personalInfo.email}`} className="hover:underline break-all sm:break-normal">{personalInfo.email}</a>
                <span className="hidden sm:inline">•</span>
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:underline break-all sm:break-normal">{personalInfo.github.replace('https://', '')}</a>
              </div>
            </div>

            {/* Profile Summary */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
                Overview
              </h3>
              <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                {personalInfo.bio}
              </p>
            </div>

            {/* Milestones */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-4">
                Experience & Focus
              </h3>
              <div className="space-y-5 sm:space-y-6">
                {journeyMilestones.map((item) => (
                  <div key={item.id} className="border-l-2 border-neutral-300 pl-4">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 sm:gap-3 mb-1">
                      <h4 className="text-sm font-bold text-black">
                        {item.title}
                      </h4>
                      <span className="text-xs font-mono font-medium text-neutral-500 shrink-0">{item.year}</span>
                    </div>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                Skills
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {skillCategories.map((group) => (
                  <div key={group.category} className="p-3.5 rounded-xl border border-neutral-200 bg-neutral-50">
                    <div className="text-xs font-semibold text-black mb-2">
                      {group.category}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((s) => (
                        <span key={s} className="text-xs text-neutral-700 bg-white px-2 py-0.5 rounded border border-neutral-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}
