'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * A slim gradient progress bar pinned to the top of the viewport that fills
 * as the user scrolls the page.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary via-fuchsia-500 to-gold"
    />
  );
}
