'use client';

import Image from 'next/image';
import { Star, Quote } from 'lucide-react';
import { SectionHeader } from '@/components/shared/section-header';
import { Marquee } from '@/components/magic/marquee';
import { testimonials } from '@/data';
import type { Testimonial } from '@/types';

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="relative w-[340px] shrink-0 overflow-hidden rounded-3xl border border-border bg-card/50 p-6 backdrop-blur transition-colors hover:border-primary/40 sm:w-[400px]">
      <Quote className="absolute right-5 top-5 size-9 text-primary/10" />
      <div className="flex items-center gap-1 text-gold">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="size-4 fill-current" />
        ))}
      </div>
      <blockquote className="mt-4 text-pretty text-sm leading-relaxed text-foreground/90">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        <div className="relative size-11 overflow-hidden rounded-full">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            fill
            sizes="44px"
            className="object-cover"
          />
        </div>
        <div>
          <p className="flex items-center gap-1.5 text-sm font-semibold">
            {testimonial.name}
            <span aria-hidden>{testimonial.country}</span>
          </p>
          <p className="text-xs text-muted-foreground">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const firstRow = testimonials.slice(0, Math.ceil(testimonials.length / 2));
  const secondRow = testimonials.slice(Math.ceil(testimonials.length / 2));

  return (
    <section id="testimonials" className="section overflow-hidden">
      <div className="container">
        <SectionHeader
          eyebrow="Testimonials"
          title="Trusted by founders &"
          highlight="teams worldwide"
          description="Don't just take my word for it — here's what clients across four continents say about working with me."
        />
      </div>

      <div className="relative mt-16 flex flex-col gap-5">
        <Marquee pauseOnHover className="[--duration:48s] [--gap:1.25rem]">
          {firstRow.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:48s] [--gap:1.25rem]">
          {secondRow.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </Marquee>
        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background to-transparent" />
      </div>
    </section>
  );
}
