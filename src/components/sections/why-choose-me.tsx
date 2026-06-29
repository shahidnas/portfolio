'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/section-header';
import { SpotlightCard } from '@/components/magic/spotlight-card';
import { Button } from '@/components/ui/button';
import { Icon } from '@/lib/icons';
import { whyChooseMe } from '@/data';
import { cn } from '@/lib/utils';
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/animations';

export function WhyChooseMe() {
  return (
    <section id="why-me" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Why Clients Choose Me"
          title="The difference between"
          highlight="good and exceptional"
          description="Hiring me means more than code — it means a reliable partner obsessed with quality, speed and your results."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyChooseMe.map((value, index) => (
            <motion.div
              key={value.title}
              variants={fadeInUp}
              className={cn(index === 0 && 'sm:col-span-2 lg:col-span-1')}
            >
              <SpotlightCard className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/40 p-7 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/40">
                <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-fuchsia-500/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <Icon name={value.icon} className="size-7" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA banner */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative mt-16 overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-fuchsia-500/5 to-transparent p-8 sm:p-12"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 size-60 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
                Ready to build something exceptional?
              </h3>
              <p className="mt-2 max-w-xl text-pretty text-muted-foreground">
                Let's turn your idea into a fast, beautiful, production-ready
                product — on time and on budget.
              </p>
            </div>
            <Button asChild variant="gradient" size="xl" className="shrink-0">
              <Link href="/#contact">
                Start your project
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
