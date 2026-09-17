import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer } from 'lucide-react';
import { personalInfo, aboutData, journeyMilestones, skillCategories } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto print:p-0">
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
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl bg-white border border-neutral-300 rounded-2xl shadow-xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col print:border-none print:shadow-none print:m-0 print:max-h-none print:w-full"
        >
          {/* Header Action Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 shrink-0 print:hidden">
            <span className="text-sm font-semibold text-black">
              Curriculum Vitae — {personalInfo.name}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 text-neutral-800 hover:bg-neutral-100 text-xs font-medium transition-colors"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-neutral-500 hover:text-black hover:bg-neutral-100 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable CV Content */}
          <div className="overflow-y-auto p-8 sm:p-12 space-y-8 bg-white text-black print:p-0">
            {/* CV Title Header */}
            <div className="border-b border-neutral-200 pb-6">
              <h2 className="text-3xl font-bold tracking-tight font-display mb-1 text-black">
                {personalInfo.name}
              </h2>
              <p className="text-sm font-medium text-neutral-700 font-display mb-3">
                {personalInfo.role}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-600">
                <span>{personalInfo.location}</span>
                <span>•</span>
                <a href={`mailto:${personalInfo.email}`} className="hover:underline">{personalInfo.email}</a>
                <span>•</span>
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:underline">{personalInfo.github.replace('https://', '')}</a>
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
              <div className="space-y-6">
                {journeyMilestones.map((item) => (
                  <div key={item.id} className="border-l-2 border-neutral-300 pl-4">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="text-sm font-bold text-black">
                        {item.title}
                      </h4>
                      <span className="text-xs font-mono font-medium text-neutral-500">{item.year}</span>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
    </AnimatePresence>
  );
}
