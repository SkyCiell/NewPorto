import React from 'react';
import { motion } from 'framer-motion';
import { aboutData, personalInfo } from '../data/portfolioData';
import { editorialEase, viewportConfig } from '../utils/motion';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-32 border-t border-neutral-200 bg-[#FBFBFD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Simple, Strong Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black font-display mb-8 sm:mb-12 md:mb-16"
        >
          About Me
        </motion.h2>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">

          {/* Left Column: Visual Profile */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.75, delay: 0.1, ease: editorialEase }}
              className="relative rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100"
            >
              <img
                src="/assets/Hirotaka-Nifuji.jpg"
                alt="Hirotaka Nifuji"
                className="w-full aspect-[16/9] object-cover grayscale-0 md:grayscale-[80%] md:hover:grayscale-0 contrast-[1.02] transition-all duration-700"
              />
              <div className="p-4 sm:p-5 border-t border-neutral-200 bg-white space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-xs text-neutral-600">
                  <span>Location</span>
                  <span className="text-black font-medium">{personalInfo.location}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-xs text-neutral-600">
                  <span>Specialization</span>
                  <span className="text-black font-medium">Frontend Development</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Focus Areas & Approach */}
          <div className="lg:col-span-7 flex flex-col gap-8 sm:gap-10">

            {/* Who Rapi Is */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.7, delay: 0.15, ease: editorialEase }}
            >
              <p className="text-[15px] sm:text-lg text-neutral-700 leading-relaxed font-normal mb-6 sm:mb-8">
                {aboutData.summary}
              </p>

              {/* Focus Areas */}
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4">
                {aboutData.focusAreas.map((area, idx) => (
                  <motion.div
                    key={area.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportConfig}
                    transition={{ duration: 0.55, delay: 0.22 + idx * 0.08, ease: editorialEase }}
                    className="p-4 rounded-xl border border-neutral-200 bg-white"
                  >
                    <h3 className="text-sm font-semibold text-black font-display mb-1">
                      {area.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {area.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* How Rapi Builds */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.7, delay: 0.35, ease: editorialEase }}
              className="pt-6 border-t border-neutral-200"
            >
              <h3 className="text-lg font-bold tracking-tight text-black font-display mb-4">
                How I Build
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-3.5">
                {aboutData.approach.map((item, idx) => (
                  <motion.div
                    key={item.heading}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportConfig}
                    transition={{ duration: 0.55, delay: 0.4 + idx * 0.08, ease: editorialEase }}
                    className="p-4 rounded-xl border border-neutral-200 bg-white"
                  >
                    <h4 className="text-sm font-semibold text-black font-display mb-1">
                      {item.heading}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
