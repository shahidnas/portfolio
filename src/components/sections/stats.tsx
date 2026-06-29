'use client';

import { motion } from 'framer-motion';
import { stats } from '@/data';
import { Icon } from '@/lib/icons';
import { CountUp } from '@/components/shared/count-up';
import { staggerContainer, fadeInUp, viewportOnce } from '@/lib/animations';

/**
 * Hero stats band: animated count-up metrics that establish credibility
 * the moment a visitor lands.
 */
export function Stats() {
  return (
    <motion.div
      variants={staggerContainer(0.12)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
    >
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          variants={fadeInUp}
          className="group relative overflow-hidden rounded-2xl border border-border bg-card/40 p-6 backdrop-blur transition-colors hover:border-primary/40"
        >
          <div className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100" />
          <div className="mb-3 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon name={stat.icon} className="size-5" />
          </div>
          <div className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            <CountUp to={stat.value} suffix={stat.suffix} />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
