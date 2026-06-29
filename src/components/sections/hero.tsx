'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Download, CalendarCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Magnetic } from '@/components/magic/magnetic';
import { Particles } from '@/components/magic/particles';
import { AuroraText } from '@/components/magic/aurora-text';
import { Stats } from './stats';
import { LogoMarquee } from './logo-marquee';
import { siteConfig } from '@/config/site';
import { staggerContainer, fadeInUp, blurInUp } from '@/lib/animations';

const floatingBadges = [
  { label: 'Next.js', className: 'left-[6%] top-[28%]', delay: 0 },
  { label: 'AI / LLM', className: 'right-[8%] top-[22%]', delay: 0.4 },
  { label: 'React Native', className: 'left-[10%] bottom-[26%]', delay: 0.8 },
  { label: 'Node.js', className: 'right-[7%] bottom-[30%]', delay: 1.2 },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-hero-glow" />
        <div className="absolute inset-0 bg-grid opacity-60 [--tw-bg-grid:theme(backgroundImage.grid-pattern)]" />
        <div className="absolute left-1/2 top-0 aurora h-[42rem] w-[42rem] -translate-x-1/2 rounded-full opacity-40 blur-[120px]" />
      </div>
      <Particles className="-z-10" quantity={90} />

      {/* Floating tech badges (decorative, large screens) */}
      {floatingBadges.map((badge) => (
        <motion.div
          key={badge.label}
          aria-hidden
          className={`absolute hidden lg:block ${badge.className}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -14, 0] }}
          transition={{
            opacity: { delay: 1 + badge.delay, duration: 0.6 },
            scale: { delay: 1 + badge.delay, duration: 0.6 },
            y: {
              repeat: Infinity,
              duration: 5 + badge.delay,
              ease: 'easeInOut',
            },
          }}
        >
          <div className="glass-strong rounded-2xl px-4 py-2.5 text-sm font-medium shadow-lg">
            <span className="bg-gradient-to-r from-primary to-fuchsia-500 bg-clip-text text-transparent">
              {badge.label}
            </span>
          </div>
        </motion.div>
      ))}

      <div className="container">
        <motion.div
          variants={staggerContainer(0.14)}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          {/* Availability pill */}
          <motion.div variants={fadeInUp}>
            <Badge
              variant="secondary"
              className="gap-2 border-border/70 px-4 py-1.5"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Available for freelance & contract work
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={blurInUp}
            className="mt-6 text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            I build{' '}
            <AuroraText>enterprise-grade</AuroraText> web, AI & mobile products
            that scale.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I'm{' '}
            <span className="font-semibold text-foreground">
              {siteConfig.author.name}
            </span>
            , a Senior Full Stack Developer, AI Engineer & Mobile App Developer
            with <span className="font-semibold text-foreground">10+ years</span>{' '}
            turning ambitious ideas into fast, beautiful, production-ready
            software for clients worldwide.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Magnetic>
              <Button asChild variant="gradient" size="xl">
                <Link href="/#contact">
                  Hire Me
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </Magnetic>
            <Button asChild variant="outline" size="xl">
              <Link href="/#contact">
                <CalendarCheck className="size-4" />
                Book a Consultation
              </Link>
            </Button>
            <Button asChild variant="ghost" size="xl">
              <a href={siteConfig.author.resume} download>
                <Download className="size-4" />
                Download Resume
              </a>
            </Button>
          </motion.div>

          {/* Micro trust line */}
          <motion.p
            variants={fadeInUp}
            className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"
          >
            <Sparkles className="size-4 text-gold" />
            50+ projects delivered across 4 continents
          </motion.p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mx-auto mt-20 max-w-5xl"
        >
          <Stats />
        </motion.div>

        {/* Logo marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-20"
        >
          <LogoMarquee />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-muted-foreground/40 p-1.5">
          <motion.div
            className="size-1.5 rounded-full bg-muted-foreground"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
