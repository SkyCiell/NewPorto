import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const startTime = performance.now();
    const duration = 1800; // ~1.8 seconds

    const animateProgress = (currentTime) => {
      const elapsed = currentTime - startTime;
      const linearRatio = Math.min(elapsed / duration, 1);
      
      const easedRatio = 1 - (1 - linearRatio) * (1 - linearRatio);
      const currentVal = Math.round(easedRatio * 100);

      setProgress(currentVal);

      if (linearRatio < 1) {
        requestAnimationFrame(animateProgress);
      } else {
        setTimeout(() => {
          setIsCompleted(true);
          setTimeout(() => {
            onComplete();
          }, 600);
        }, 300);
      }
    };

    const animId = requestAnimationFrame(animateProgress);
    return () => cancelAnimationFrame(animId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isCompleted && (
        <motion.div
          key="splash-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -20,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FBFBFD] select-none"
        >
          <div className="w-full max-w-xs px-6 flex flex-col items-center text-center">
            {/* Brand */}
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl md:text-3xl font-extrabold tracking-[0.22em] text-black font-display mb-2"
            >
              RAPI
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="text-[11px] font-medium tracking-[0.25em] text-neutral-600 uppercase mb-8"
            >
              PORTFOLIO LOADING
            </motion.p>

            {/* Thin Horizontal Loading Bar */}
            <div className="w-full h-[2px] bg-neutral-200 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-black rounded-full origin-left"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.05 }}
              />
            </div>

            {/* Percentage Indicator */}
            <div className="w-full flex justify-end items-center mt-3 text-[11px] font-mono text-neutral-500">
              <span className="tabular-nums font-medium">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
