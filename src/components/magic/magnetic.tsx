'use client';

import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useHasFinePointer } from '@/hooks/use-media-query';

interface MagneticProps {
  children: ReactNode;
  /** How strongly the element is pulled toward the cursor (px factor). */
  strength?: number;
  className?: string;
}

/**
 * Wraps children so they magnetically follow the cursor within their bounds.
 * Disabled on touch devices for accessibility & performance.
 */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const fine = useHasFinePointer();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!fine || !ref.current) return;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * strength;
    const y = (e.clientY - (top + height / 2)) * strength;
    setPos({ x, y });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
