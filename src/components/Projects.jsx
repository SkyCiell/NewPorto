import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import { editorialEase, viewportConfig } from '../utils/motion';

const getProjectRevealVariant = (index) => {
  if (index === 0) {
    return {
      hidden: { opacity: 0, y: 24 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: editorialEase } },
    };
  }
  if (index === 1) {
    return {
      hidden: { opacity: 0, x: 24 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: editorialEase } },
    };
  }
  if (index === 2) {
    return {
      hidden: { opacity: 0, x: -24 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: editorialEase } },
    };
  }
  return {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: editorialEase } },
  };
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-32 border-t border-neutral-200 bg-[#FBFBFD] overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Simple, Strong Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black font-display mb-10 sm:mb-12 md:mb-16"
        >
          Selected Works
        </motion.h2>

        {/* Projects List */}
        <div className="space-y-14 sm:space-y-20 md:space-y-24">
          {projectsData.map((project, idx) => {
            const isReversed = idx % 2 !== 0;
            const revealVariant = getProjectRevealVariant(idx);

            return (
              <motion.div
                key={project.id}
                variants={revealVariant}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center ${isReversed ? 'lg:flex-row-reverse' : ''
                  }`}
              >
                {/* Visual Preview */}
                <div
                  className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View ${project.title} details`}
                    className="group relative block w-full text-left cursor-pointer rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100 transition-all duration-300 hover:border-neutral-400 active:border-neutral-400 active:scale-[0.99] shadow-[0_4px_24px_rgba(0,0,0,0.03)]"
                  >
                    <span className="block aspect-[16/10] overflow-hidden">
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.45, ease: editorialEase }}
                        className="w-full h-full object-cover object-center grayscale-0 md:grayscale contrast-[1.03] md:group-hover:grayscale-0 transition-all duration-500"
                      />
                    </span>

                    <span className="hidden md:flex absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-center justify-center pointer-events-none">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Project</span>
                      </span>
                    </span>
                  </button>
                </div>

                {/* Narrative & Details */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                >
                  {/* Tagline */}
                  <span className="text-xs text-neutral-500 mb-1.5 sm:mb-2 block">
                    {project.tagline}
                  </span>

                  {/* Project Title */}
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-black font-display mb-3 sm:mb-4">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-neutral-600 leading-relaxed mb-5 sm:mb-6">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-neutral-100 text-neutral-700 border border-neutral-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-black text-white text-xs font-semibold tracking-wide hover:bg-neutral-800 active:scale-[0.98] transition-all whitespace-nowrap"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full border border-neutral-300 text-neutral-800 text-xs font-medium hover:border-neutral-500 hover:bg-neutral-50 active:scale-[0.98] transition-all whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full border border-neutral-300 text-neutral-800 text-xs font-medium hover:border-neutral-500 hover:bg-neutral-50 active:scale-[0.98] transition-all whitespace-nowrap"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="mt-12 sm:mt-16 flex justify-center"
        >
          <a
            href="https://github.com/SkyCiell"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 rounded-full border border-neutral-300 hover:border-black bg-white hover:bg-neutral-50 text-black text-sm font-medium tracking-wide active:scale-[0.98] transition-all shadow-xs"
          >
            <span>View all projects on GitHub</span>
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>

      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
