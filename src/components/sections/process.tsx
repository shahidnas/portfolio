'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/shared/section-header';
import { Icon } from '@/lib/icons';
import { processSteps } from '@/data';
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/animations';

export function Process() {
  return (
    <section id="process" className="section bg-secondary/20">
      <div className="container">
        <SectionHeader
          eyebrow="Work Process"
          title="A proven path from"
          highlight="idea to impact"
          description="A transparent, battle-tested process that keeps you informed and confident at every stage of delivery."
        />

        <motion.ol
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {processSteps.map((step, index) => (
            <motion.li
              key={step.step}
              variants={fadeInUp}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/40 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/40"
            >
              {/* Big ghost number */}
              <span className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-bold text-primary/[0.07] transition-colors group-hover:text-primary/10">
                {step.step}
              </span>

              <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-fuchsia-500/10 text-primary transition-transform group-hover:scale-110">
                <Icon name={step.icon} className="size-6" />
              </div>

              <h3 className="text-lg font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {step.deliverables.map((d) => (
                  <li
                    key={d}
                    className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                  >
                    {d}
                  </li>
                ))}
              </ul>

              {/* Connector arrow (non-last, large screens) */}
              {index < processSteps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute right-3 top-1/2 hidden size-1.5 -translate-y-1/2 rounded-full bg-primary/30 xl:block"
                />
              )}
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
