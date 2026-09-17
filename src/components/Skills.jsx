import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolioData';
import { editorialEase, viewportConfig } from '../utils/motion';

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 border-t border-neutral-200 bg-[#FBFBFD]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Simple, Strong Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black font-display mb-16"
        >
          Skills
        </motion.h2>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: editorialEase }}
              className="p-8 rounded-2xl border border-neutral-200 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold tracking-tight text-black font-display mb-6">
                  {group.category}
                </h3>

                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="inline-flex items-center px-3.5 py-2 rounded-lg border border-neutral-200 bg-neutral-50/60 text-xs font-medium text-neutral-800 cursor-default select-none hover:border-neutral-400 hover:bg-white transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
