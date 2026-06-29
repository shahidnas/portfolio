'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useScrollProgress } from '@/hooks/use-scroll-progress';

/**
 * A floating button that appears after scrolling and smoothly returns the
 * user to the top of the page.
 */
export function BackToTop() {
  const progress = useScrollProgress();
  const visible = progress > 0.12;

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.92 }}
          className="glass-strong fixed bottom-6 right-6 z-50 flex size-12 items-center justify-center rounded-full text-primary shadow-lg shadow-primary/20 transition-colors hover:text-foreground"
        >
          <ArrowUp className="size-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
