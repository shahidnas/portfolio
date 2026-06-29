'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { fadeInUp } from '@/lib/animations';
import type { Project } from '@/types';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      layout
      variants={fadeInUp}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card/40 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
    >
      {/* Cover */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.tagline}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className={cn(
            'absolute inset-0 bg-gradient-to-t opacity-60 mix-blend-multiply',
            project.accent,
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />

        {/* Top badges */}
        <div className="absolute inset-x-4 top-4 flex items-start justify-between">
          <div className="flex flex-wrap gap-1.5">
            {project.categories.slice(0, 2).map((cat) => (
              <Badge key={cat} variant="secondary" className="backdrop-blur">
                {cat}
              </Badge>
            ))}
          </div>
          {project.confidential ? (
            <Badge variant="nda" className="backdrop-blur">
              <Lock className="size-3" />
              NDA
            </Badge>
          ) : (
            <Badge variant="success" className="backdrop-blur">
              Live
            </Badge>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{project.industry}</span>
          <span className="size-1 rounded-full bg-muted-foreground/50" />
          <span>{project.year}</span>
        </div>
        <h3 className="mt-2 text-xl font-bold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>

        {/* Tech stack */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-foreground"
          >
            View case study
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live site`}
              className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <ExternalLink className="size-4" />
            </a>
          ) : (
            <span
              title="Protected under NDA"
              className="flex size-9 items-center justify-center rounded-full border border-amber-500/30 text-amber-500"
            >
              <Lock className="size-4" />
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
