import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { journeyMilestones } from '../data/portfolioData';
import { editorialEase, viewportConfig } from '../utils/motion';

function MilestoneCard({ milestone, index, isDesktop }) {
  const itemRef = useRef(null);

  // Measure continuous scroll progress of this specific item relative to viewport
  const { scrollYProgress: itemProgress } = useScroll({
    target: itemRef,
    offset: ["start 85%", "center 55%"],
  });

  const isEven = index % 2 === 0;
  
  const xTranslate = useTransform(
    itemProgress,
    [0, 1],
    [isEven ? -20 : 20, 0]
  );

  const yTranslate = useTransform(itemProgress, [0, 1], [14, 0]);

  const cardOpacity = useTransform(itemProgress, [0, 0.7, 1], [0.35, 0.85, 1]);
  const nodeScale = useTransform(itemProgress, [0, 0.7, 1], [0.85, 1.15, 1]);

  const [active, setActive] = useState(false);
  useEffect(() => {
    return itemProgress.on("change", (latest) => {
      setActive(latest >= 0.55);
    });
  }, [itemProgress]);

  return (
    <div
      ref={itemRef}
      className={`relative w-full mb-6 sm:mb-10 md:mb-14 last:mb-0 flex flex-col ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      } items-start md:items-center`}
    >
      {/* Node Dot for Desktop (Center) */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-20 items-center justify-center pointer-events-none">
        <motion.div
          style={{ scale: nodeScale }}
          className={`w-5 h-5 rounded-full border-2 transition-colors duration-300 flex items-center justify-center ${
            active
              ? 'bg-black border-black shadow-sm'
              : 'bg-white border-neutral-300'
          }`}
        >
          <div
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
              active ? 'bg-white' : 'bg-neutral-300'
            }`}
          />
        </motion.div>
      </div>

      {/* Node Dot for Mobile (Left-aligned) */}
      <div className="flex md:hidden absolute left-2.5 sm:left-4 -translate-x-1/2 z-20 top-5 items-center justify-center pointer-events-none">
        <motion.div
          style={{ scale: nodeScale }}
          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 transition-colors duration-300 ${
            active ? 'bg-black border-black' : 'bg-white border-neutral-300'
          }`}
        />
      </div>

      {/* Content Column */}
      <div
        className={`w-full md:w-1/2 pl-8 sm:pl-11 md:pl-0 ${
          isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
        }`}
      >
        <motion.div
          style={{
            x: isDesktop ? xTranslate : 0,
            y: isDesktop ? 0 : yTranslate,
            opacity: cardOpacity,
          }}
          className={`p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border transition-colors duration-300 ${
            active
              ? 'bg-white border-neutral-400 shadow-[0_4px_20px_rgba(0,0,0,0.04)]'
              : 'bg-white/60 border-neutral-200'
          }`}
        >
          {/* Year Marker */}
          <div
            className={`flex items-center gap-2 mb-2 ${
              isEven ? 'md:justify-end' : 'md:justify-start'
            }`}
          >
            <span className="text-xs font-mono font-semibold tracking-wider text-black bg-neutral-100 px-2.5 py-0.5 rounded-md">
              {milestone.year}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-base sm:text-lg font-bold tracking-tight text-black font-display mb-1.5 sm:mb-2">
            {milestone.title}
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            {milestone.description}
          </p>
        </motion.div>
      </div>

      <div className="hidden md:block w-1/2" />
    </div>
  );
}

export default function Journey() {
  const containerRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 65%", "end 75%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 450,
    damping: 45,
    restDelta: 0.001
  });

  const lineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="journey"
      ref={containerRef}
      className="py-16 sm:py-20 md:py-32 border-t border-neutral-200 bg-[#FBFBFD] relative overflow-x-clip"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Simple, Strong Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black font-display mb-10 sm:mb-14 md:mb-20 text-left md:text-center"
        >
          Journey
        </motion.h2>

        {/* Timeline Container */}
        <div className="relative">
          
          {/* Desktop Center Base Line (Neutral) */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[1.5px] -translate-x-1/2 bg-neutral-200" />

          {/* Desktop Center Progress Line (Reacts to scroll) */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[1.5px] -translate-x-1/2 overflow-hidden pointer-events-none">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-black origin-top"
            />
          </div>

          {/* Mobile Left Base Line */}
          <div className="block md:hidden absolute left-2.5 sm:left-4 top-5 bottom-4 w-[1.5px] -translate-x-1/2 bg-neutral-200" />

          {/* Mobile Left Progress Line */}
          <div className="block md:hidden absolute left-2.5 sm:left-4 top-5 bottom-4 w-[1.5px] -translate-x-1/2 overflow-hidden pointer-events-none">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-black origin-top"
            />
          </div>

          {/* Milestones */}
          <div className="relative z-10">
            {journeyMilestones.map((milestone, idx) => (
              <MilestoneCard
                key={milestone.id}
                milestone={milestone}
                index={idx}
                isDesktop={isDesktop}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
