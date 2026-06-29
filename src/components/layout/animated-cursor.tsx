'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useHasFinePointer } from '@/hooks/use-media-query';
import { useMounted } from '@/hooks/use-mounted';

/**
 * A custom two-layer cursor: a small dot that tracks precisely and a larger
 * ring that lags with spring physics and grows over interactive elements.
 * Only renders on fine-pointer (mouse) devices.
 */
export function AnimatedCursor() {
  const mounted = useMounted();
  const fine = useHasFinePointer();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.5 });

  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!fine) return;

    document.documentElement.classList.add('custom-cursor-active');

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
    };
    const leave = () => setHidden(true);
    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, label, .cursor-pointer',
      );
      setHovering(Boolean(interactive));
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    document.addEventListener('mouseleave', leave);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      document.removeEventListener('mouseleave', leave);
    };
  }, [fine, x, y]);

  if (!mounted || !fine) return null;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/60 mix-blend-difference md:block"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 1.8 : 1,
          opacity: hidden ? 0 : 1,
          backgroundColor: hovering
            ? 'rgba(139,92,246,0.12)'
            : 'rgba(139,92,246,0)',
        }}
        transition={{ duration: 0.18 }}
      />
      {/* Inner dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary md:block"
        style={{ x, y }}
        animate={{ scale: hovering ? 0 : 1, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
