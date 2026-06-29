'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { SectionHeader } from '@/components/shared/section-header';
import { SpotlightCard } from '@/components/magic/spotlight-card';
import { Icon } from '@/lib/icons';
import { cn } from '@/lib/utils';
import { services } from '@/data';
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/animations';
import type { Service } from '@/types';

function ServiceCard({ service }: { service: Service }) {
  return (
    <motion.div
      variants={fadeInUp}
      className={cn(service.featured && 'sm:col-span-2 lg:col-span-1')}
    >
      <SpotlightCard
        className={cn(
          'group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card/40 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/5',
          service.featured
            ? 'border-primary/30 bg-gradient-to-br from-primary/[0.06] to-transparent'
            : 'border-border hover:border-primary/40',
        )}
      >
        {service.featured && (
          <span className="absolute right-5 top-5 rounded-full bg-gold/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-gold">
            Popular
          </span>
        )}

        <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-fuchsia-500/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
          <Icon name={service.icon} className="size-7" />
        </div>

        <h3 className="text-lg font-semibold tracking-tight">
          {service.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {service.description}
        </p>

        <ul className="mt-5 space-y-2">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <Check className="size-4 shrink-0 text-emerald-500" />
              {feature}
            </li>
          ))}
        </ul>

        <Link
          href="/#contact"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-foreground"
        >
          Discuss your project
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </SpotlightCard>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Services"
          title="Everything you need to"
          highlight="ship and scale"
          description="From a single landing page to a full enterprise AI platform — one partner across the entire delivery lifecycle."
        />

        <motion.div
          variants={staggerContainer(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
