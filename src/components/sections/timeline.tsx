'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Milestone } from 'lucide-react';
import { timeline } from '@/data';
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/animations';
import type { TimelineEntry } from '@/types';

const typeIcon = {
  work: Briefcase,
  education: GraduationCap,
  milestone: Milestone,
} as const;

function TimelineNode({ entry }: { entry: TimelineEntry }) {
  const Icon = typeIcon[entry.type];
  return (
    <motion.li variants={fadeInUp} className="relative pl-12">
      {/* Node marker */}
      <span className="absolute left-0 top-1 flex size-9 items-center justify-center rounded-full border border-primary/30 bg-card text-primary shadow-sm">
        <Icon className="size-4" />
      </span>
      <div className="rounded-2xl border border-border bg-card/40 p-5 backdrop-blur transition-colors hover:border-primary/30">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-sm font-semibold text-primary">
            {entry.year}
          </span>
          <span className="text-base font-semibold">{entry.title}</span>
        </div>
        <p className="mt-0.5 text-sm font-medium text-muted-foreground">
          {entry.organization}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {entry.description}
        </p>
      </div>
    </motion.li>
  );
}

export function Timeline() {
  return (
    <motion.ol
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative space-y-6 before:absolute before:bottom-2 before:left-[17px] before:top-2 before:w-px before:bg-gradient-to-b before:from-primary/40 before:via-border before:to-transparent"
    >
      {timeline.map((entry) => (
        <TimelineNode key={`${entry.year}-${entry.title}`} entry={entry} />
      ))}
    </motion.ol>
  );
}
