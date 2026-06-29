'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BlogCard } from './blog-card';
import { cn } from '@/lib/utils';
import { blogCategories } from '@/data';
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/animations';
import type { BlogPost } from '@/types';

type Filter = (typeof blogCategories)[number];

export function BlogList({ posts }: { posts: BlogPost[] }) {
  const [filter, setFilter] = useState<Filter>('All');

  const visible =
    filter === 'All'
      ? posts
      : posts.filter((post) => post.category === filter);

  return (
    <>
      {/* Filters */}
      <motion.div
        variants={staggerContainer(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="flex flex-wrap items-center justify-center gap-2.5"
      >
        {blogCategories.map((cat) => (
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
                layoutId="blog-filter"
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
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <p className="mt-12 text-center text-muted-foreground">
          No articles in this category yet.
        </p>
      )}
    </>
  );
}
