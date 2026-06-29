'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeader } from '@/components/shared/section-header';
import { Icon } from '@/lib/icons';
import { cn } from '@/lib/utils';
import { skillGroups, skillCategories } from '@/data';
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/animations';
import type { Skill, SkillCategory } from '@/types';

type Filter = 'All' | SkillCategory;

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3, delay: index * 0.02 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card/40 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
            <Icon name={skill.icon} className="size-6" />
          </span>
          <div>
            <p className="font-semibold leading-tight">{skill.name}</p>
            <p className="text-xs text-muted-foreground">{skill.category}</p>
          </div>
        </div>
        <span className="font-display text-sm font-bold text-primary">
          {skill.level}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-fuchsia-500"
        />
      </div>
    </motion.div>
  );
}

export function Skills() {
  const [filter, setFilter] = useState<Filter>('All');
  const filters: Filter[] = ['All', ...skillCategories];

  const visibleSkills =
    filter === 'All'
      ? skillGroups.flatMap((g) => g.skills)
      : (skillGroups.find((g) => g.category === filter)?.skills ?? []);

  return (
    <section id="skills" className="section bg-secondary/20">
      <div className="container">
        <SectionHeader
          eyebrow="Skills & Expertise"
          title="A full-stack toolkit"
          highlight="from pixels to pipelines"
          description="Battle-tested across frontend, backend, cloud, mobile and AI — the right tool for every layer of your product."
        />

        {/* Filter pills */}
        <motion.div
          variants={staggerContainer(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5"
        >
          {filters.map((item) => (
            <motion.button
              key={item}
              variants={fadeInUp}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                'relative rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                filter === item
                  ? 'border-transparent text-primary-foreground'
                  : 'border-border bg-card/40 text-muted-foreground hover:border-primary/40 hover:text-foreground',
              )}
            >
              {filter === item && (
                <motion.span
                  layoutId="skill-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-primary to-fuchsia-500"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {item}
            </motion.button>
          ))}
        </motion.div>

        {/* Skill grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, i) => (
              <SkillCard key={skill.name + skill.category} skill={skill} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
