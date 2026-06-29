'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { SectionHeader } from '@/components/shared/section-header';
import { ProjectCard } from './project-card';
import { cn } from '@/lib/utils';
import { projects, projectCategories } from '@/data';
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/animations';
import type { ProjectCategory } from '@/types';

type Filter = (typeof projectCategories)[number];

export function Projects() {
  const [filter, setFilter] = useState<Filter>('All');

  const visible =
    filter === 'All'
      ? projects
      : projects.filter((p) =>
          p.categories.includes(filter as ProjectCategory),
        );

  return (
    <section id="projects" className="section bg-secondary/20">
      <div className="container">
        <SectionHeader
          eyebrow="Selected Work"
          title="Projects that"
          highlight="moved the needle"
          description="A selection of live products and confidential platforms — spanning real estate, healthcare, insurance, travel, AI and Web3."
        />

        {/* NDA note */}
        <div className="mx-auto mt-6 flex max-w-xl items-center justify-center gap-2 text-center text-sm text-muted-foreground">
          <Lock className="size-4 text-amber-500" />
          Some work is protected under NDA — source code and links are withheld.
        </div>

        {/* Filters */}
        <motion.div
          variants={staggerContainer(0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {projectCategories.map((cat) => (
            <motion.button
              key={cat}
              variants={fadeInUp}
              type="button"
              onClick={() => setFilter(cat)}
              className={cn(
                'relative rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                filter === cat
                  ? 'border-transparent text-primary-foreground'
                  : 'border-border bg-card/40 text-muted-foreground hover:border-primary/40 hover:text-foreground',
              )}
            >
              {filter === cat && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-primary to-fuchsia-500"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-12 text-center text-muted-foreground">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
