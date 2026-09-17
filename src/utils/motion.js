/**
 * Central Motion System & Tokens for Rapi Portfolio
 * Built on Framer Motion with restrained, editorial curves.
 */

export const editorialEase = [0.16, 1, 0.3, 1];

export const viewportConfig = {
  once: true,
  margin: "-60px",
};

export const viewportReversible = {
  once: false,
  margin: "-80px",
};

/**
 * Standard subtle fade up variant
 */
export const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay: custom * 0.08,
      ease: editorialEase,
    },
  }),
};

/**
 * Directional reveal (up, down, left, right)
 */
export const fadeInDirection = (direction = 'up', distance = 28, delay = 0) => {
  const x = direction === 'left' ? -distance : direction === 'right' ? distance : 0;
  const y = direction === 'up' ? distance : direction === 'down' ? -distance : 0;

  return {
    hidden: {
      opacity: 0,
      x,
      y,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.8,
        delay,
        ease: editorialEase,
      },
    },
  };
};

/**
 * Stagger parent container
 */
export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

/**
 * Subdued scale & fade
 */
export const subtleScale = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.85,
      delay,
      ease: editorialEase,
    },
  }),
};
