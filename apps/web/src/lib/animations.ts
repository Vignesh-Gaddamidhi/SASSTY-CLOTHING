import { Variants, Transition } from "framer-motion";

/**
 * Custom Spring Transition Curves for Luxury E-Commerce UI
 */
export class LuxurySprings {
  static readonly SMOOTH_SPRING: Transition = {
    type: "spring",
    stiffness: 300,
    damping: 30,
    mass: 0.8,
  };

  static readonly ELASTIC_SPRING: Transition = {
    type: "spring",
    stiffness: 400,
    damping: 25,
  };

  static readonly EASE_OUT_EXPO: Transition = {
    duration: 0.6,
    ease: [0.16, 1, 0.3, 1],
  };
}

/**
 * Reusable Framer Motion Variants
 */
export const fadeInUpVariants: Variants = {
  initial: {
    opacity: 0,
    y: 24,
    filter: "blur(4px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: LuxurySprings.EASE_OUT_EXPO,
  },
  exit: {
    opacity: 0,
    y: -16,
    filter: "blur(4px)",
    transition: { duration: 0.25 },
  },
};

export const staggerContainerVariants: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const luxuryHoverVariants: Variants = {
  rest: {
    scale: 1,
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.05)",
  },
  hover: {
    scale: 1.025,
    boxShadow: "0 12px 30px rgba(212, 175, 55, 0.25)",
    transition: LuxurySprings.SMOOTH_SPRING,
  },
  tap: {
    scale: 0.975,
    transition: { duration: 0.1 },
  },
};
