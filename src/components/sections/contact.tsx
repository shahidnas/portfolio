'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { FaLinkedinIn, FaGithub, FaUpwork } from 'react-icons/fa6';
import { SectionHeader } from '@/components/shared/section-header';
import { Reveal } from '@/components/shared/reveal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ContactForm } from './contact-form';
import { siteConfig, socialLinks } from '@/config/site';
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/animations';

const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: siteConfig.author.email,
    href: socialLinks.email,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: siteConfig.author.phone,
    href: socialLinks.phone,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: siteConfig.author.location,
  },
  {
    icon: Clock,
    label: 'Response time',
    value: 'Within 24 hours',
  },
];

const socials = [
  { label: 'LinkedIn', href: socialLinks.linkedin, icon: FaLinkedinIn },
  { label: 'GitHub', href: socialLinks.github, icon: FaGithub },
  { label: 'Upwork', href: socialLinks.upwork, icon: FaUpwork },
];

const faqs = [
  {
    q: 'What is your typical project timeline?',
    a: 'It depends on scope, but most landing pages take 1–2 weeks, full web apps 4–10 weeks, and larger platforms are delivered in milestones. I always share a clear timeline up front.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Absolutely. I work with clients across the US, Europe, the Middle East and Asia, and I am flexible with timezones and communication tools.',
  },
  {
    q: 'Can you take over an existing project?',
    a: 'Yes. I regularly audit, refactor and extend existing codebases — improving performance, stability and developer experience along the way.',
  },
  {
    q: 'How do we get started?',
    a: 'Send a message below with a few details about your project. I will reply within 24 hours to schedule a free consultation and map out next steps.',
  },
];

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="container">
        <SectionHeader
          eyebrow="Get in Touch"
          title="Let's build something"
          highlight="remarkable together"
          description="Have a project in mind or just want to explore an idea? I'd love to hear from you. Expect a reply within 24 hours."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left — contact details */}
          <div className="flex flex-col gap-8">
            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="grid gap-4 sm:grid-cols-2"
            >
              {contactDetails.map((detail) => {
                const content = (
                  <div className="group flex items-start gap-3 rounded-2xl border border-border bg-card/40 p-5 backdrop-blur transition-colors hover:border-primary/40">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <detail.icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">
                        {detail.label}
                      </p>
                      <p className="truncate text-sm font-semibold">
                        {detail.value}
                      </p>
                    </div>
                  </div>
                );
                return (
                  <motion.div key={detail.label} variants={fadeInUp}>
                    {detail.href ? (
                      <a href={detail.href}>{content}</a>
                    ) : (
                      content
                    )}
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Socials */}
            <Reveal>
              <p className="mb-3 text-sm font-medium text-muted-foreground">
                Connect with me
              </p>
              <div className="flex items-center gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex size-12 items-center justify-center rounded-2xl border border-border bg-card/40 text-muted-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                  >
                    <social.icon className="size-5" />
                  </a>
                ))}
              </div>
            </Reveal>

            {/* FAQ */}
            <Reveal>
              <p className="mb-3 text-sm font-medium text-muted-foreground">
                Frequently asked
              </p>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>

          {/* Right — form */}
          <Reveal variants={fadeInUp}>
            <div className="gradient-border rounded-3xl">
              <div className="rounded-3xl bg-card/60 p-6 backdrop-blur sm:p-8">
                <h3 className="text-xl font-bold tracking-tight">
                  Send me a message
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Fill in the form below and I'll be in touch shortly.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
