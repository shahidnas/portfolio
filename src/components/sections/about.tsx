'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, Target, ArrowRight, Quote } from 'lucide-react';
import { SectionHeader } from '@/components/shared/section-header';
import { Reveal } from '@/components/shared/reveal';
import { Button } from '@/components/ui/button';
import { Icon } from '@/lib/icons';
import { aboutStory, coreValues, whyHireMe } from '@/data';
import { siteConfig } from '@/config/site';
import {
  fadeInUp,
  scaleIn,
  staggerContainer,
  viewportOnce,
} from '@/lib/animations';
import { Timeline } from './timeline';

export function About() {
  return (
    <section id="about" className="section">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="A senior partner who"
          highlight="owns the outcome"
          description="More than a developer — a long-term technology partner invested in your product's success from first call to final launch."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Portrait & quick facts */}
          <Reveal variants={scaleIn} className="lg:sticky lg:top-28 lg:self-start">
            <div className="gradient-border overflow-hidden rounded-3xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image
                  src={siteConfig.author.avatar}
                  alt={`Portrait of ${siteConfig.author.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                {/* Floating credential card */}
                <div className="absolute inset-x-4 bottom-4">
                  <div className="glass-strong rounded-2xl p-4">
                    <p className="text-sm font-semibold">
                      {siteConfig.author.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {siteConfig.author.title}
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="font-semibold text-primary">
                          {siteConfig.author.experience}
                        </p>
                        <p className="text-muted-foreground">Experience</p>
                      </div>
                      <div>
                        <p className="font-semibold text-primary">B.Tech</p>
                        <p className="text-muted-foreground">
                          Asansol Engg. College
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Story, mission, why hire */}
          <div className="flex flex-col gap-10">
            <Reveal>
              <p className="text-pretty text-lg font-medium leading-relaxed">
                {aboutStory.intro}
              </p>
              <div className="mt-5 space-y-4 text-muted-foreground">
                {aboutStory.paragraphs.map((para, i) => (
                  <p key={i} className="text-pretty leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Mission */}
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-primary/5 p-6">
                <Quote className="absolute right-4 top-4 size-10 text-primary/15" />
                <div className="mb-2 flex items-center gap-2 text-primary">
                  <Target className="size-5" />
                  <span className="text-sm font-semibold uppercase tracking-wider">
                    My Mission
                  </span>
                </div>
                <p className="text-pretty leading-relaxed">
                  {aboutStory.mission}
                </p>
              </div>
            </Reveal>

            {/* Why hire me */}
            <Reveal>
              <h3 className="mb-4 text-lg font-semibold">Why hire me</h3>
              <motion.ul
                variants={staggerContainer(0.08)}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="grid gap-3 sm:grid-cols-2"
              >
                {whyHireMe.map((reason) => (
                  <motion.li
                    key={reason}
                    variants={fadeInUp}
                    className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                    {reason}
                  </motion.li>
                ))}
              </motion.ul>
              <div className="mt-7">
                <Button asChild variant="gradient">
                  <Link href="/#contact">
                    Let's work together
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Core values */}
        <div className="mt-24">
          <Reveal>
            <h3 className="mb-8 text-center text-2xl font-bold tracking-tight">
              The values behind every engagement
            </h3>
          </Reveal>
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {coreValues.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                className="group rounded-2xl border border-border bg-card/40 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/40"
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-fuchsia-500/10 text-primary transition-transform group-hover:scale-110">
                  <Icon name={value.icon} className="size-6" />
                </div>
                <h4 className="mb-2 font-semibold">{value.title}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="mt-24 grid gap-12 lg:grid-cols-[0.4fr_0.6fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <span className="eyebrow">
                <span className="size-1.5 rounded-full bg-primary" />
                My Journey
              </span>
              <h3 className="mt-5 text-balance text-2xl font-bold tracking-tight sm:text-3xl">
                A decade of shipping software that matters
              </h3>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                From my first production app to leading complex AI and
                enterprise builds, every step has sharpened how I design, code
                and deliver.
              </p>
            </div>
          </Reveal>
          <Timeline />
        </div>
      </div>
    </section>
  );
}
