import { type Variants } from 'framer-motion';

// Luxury brands move slowly — every animation uses deliberate, expensive-feeling easing
export const luxuryEase = [0.25, 0.46, 0.45, 0.94] as const;
export const luxuryEaseSlow = [0.43, 0.13, 0.23, 0.96] as const;

// ══════════════════════════════════════════════
// SECTION REVEAL ANIMATIONS
// ══════════════════════════════════════════════

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: luxuryEase,
    },
  },
};

export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 1.2,
      ease: luxuryEase,
    },
  },
};

export const fadeUpStagger: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: luxuryEase,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.2,
    },
  },
};

// ══════════════════════════════════════════════
// SCALE ANIMATIONS
// ══════════════════════════════════════════════

export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1,
      ease: luxuryEase,
    },
  },
};

// ══════════════════════════════════════════════
// SLIDE ANIMATIONS
// ══════════════════════════════════════════════

export const slideFromLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      ease: luxuryEase,
    },
  },
};

export const slideFromRight: Variants = {
  hidden: {
    opacity: 0,
    x: 60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      ease: luxuryEase,
    },
  },
};

// ══════════════════════════════════════════════
// WINDOW REVEAL
// ══════════════════════════════════════════════

export const windowReveal: Variants = {
  hidden: {
    clipPath: 'inset(50% 50% 50% 50% round 50% 50% 0 0)',
    opacity: 0,
  },
  visible: {
    clipPath: 'inset(0% 0% 0% 0% round 50% 50% 0 0)',
    opacity: 1,
    transition: {
      duration: 1.5,
      ease: luxuryEaseSlow,
    },
  },
};

// ══════════════════════════════════════════════
// TEXT REVEAL
// ══════════════════════════════════════════════

export const textReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: luxuryEase,
    },
  },
};

// ══════════════════════════════════════════════
// HOVER EFFECTS
// ══════════════════════════════════════════════

export const hoverScale = {
  scale: 1.02,
  transition: { duration: 0.6, ease: luxuryEase },
};

export const hoverLift = {
  y: -4,
  transition: { duration: 0.4, ease: luxuryEase },
};

// ══════════════════════════════════════════════
// PAGE TRANSITIONS
// ══════════════════════════════════════════════

export const pageTransition: Variants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: luxuryEase,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.4,
      ease: luxuryEase,
    },
  },
};
