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
    <section id="projects" className="py-24 md:py-32 border-t border-neutral-200 bg-[#FBFBFD]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Simple, Strong Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black font-display mb-16"
        >
          Selected Works
        </motion.h2>

        {/* Projects List */}
        <div className="space-y-24">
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
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                  isReversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Visual Preview */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="group relative cursor-pointer rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100 transition-colors duration-300 hover:border-neutral-400 shadow-[0_4px_24px_rgba(0,0,0,0.03)]"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.45, ease: editorialEase }}
                        className="w-full h-full object-cover object-center grayscale contrast-[1.03] group-hover:grayscale-0 transition-all duration-500"
                      />
                    </div>

                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Project</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Narrative & Details */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  {/* Tagline */}
                  <span className="text-xs text-neutral-500 mb-2 block">
                    {project.tagline}
                  </span>

                  {/* Project Title */}
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-black font-display mb-4">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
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
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black text-white text-xs font-semibold tracking-wide hover:bg-neutral-800 active:scale-[0.98] transition-all"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-neutral-300 text-neutral-800 text-xs font-medium hover:border-neutral-500 hover:bg-neutral-50 transition-all"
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
          className="mt-16 flex justify-center"
        >
          <a
            href="https://github.com/SkyCiell"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-neutral-300 hover:border-black bg-white hover:bg-neutral-50 text-black text-sm font-medium tracking-wide active:scale-[0.98] transition-all shadow-xs"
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
