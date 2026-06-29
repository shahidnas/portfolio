import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface AuroraTextProps {
  children: ReactNode;
  className?: string;
}

/**
 * Animated, gradient "aurora" text used for hero highlights.
 */
export function AuroraText({ children, className }: AuroraTextProps) {
  return (
    <span
      className={cn(
        'inline-block bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-x',
        'bg-gradient-to-r from-primary via-fuchsia-500 to-gold',
        className,
      )}
    >
      {children}
    </span>
  );
}
