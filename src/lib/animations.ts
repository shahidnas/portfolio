import type { Variants } from 'framer-motion';

/**
 * Reusable Framer Motion variants & transitions.
 * Keeping animation definitions here keeps components clean and consistent.
 */

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;
export const easeInOutSmooth = [0.65, 0, 0.35, 1] as const;

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: easeOutExpo },
  },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easeOutExpo },
  },
};

export const blurInUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: easeOutExpo },
  },
};

/** Stagger container — animate children in sequence. */
export const staggerContainer = (
  stagger = 0.08,
  delayChildren = 0,
): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

/** Per-word/letter reveal for headline animations. */
export const wordReveal: Variants = {
  hidden: { opacity: 0, y: '100%' },
  visible: {
    opacity: 1,
    y: '0%',
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};

/**
 * Default viewport config for scroll-triggered reveals.
 *
 * Uses a rootMargin trigger (fires as the element *enters* the viewport)
 * rather than a percentage `amount`. A percentage threshold (e.g. 0.25) can
 * never be satisfied on sections taller than the viewport — leaving their
 * `whileInView` animations stuck at the `hidden` (opacity:0) state, which made
 * tall grids like Services invisible on common laptop/mobile heights.
 */
export const viewportOnce = {
  once: true,
  margin: '0px 0px -120px 0px',
} as const;
