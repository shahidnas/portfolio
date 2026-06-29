'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { mainNav, siteConfig } from '@/config/site';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './theme-toggle';
import { useActiveSection } from '@/hooks/use-active-section';

const sectionIds = [
  'home',
  'about',
  'skills',
  'services',
  'projects',
  'process',
  'contact',
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === '/';
  const active = useActiveSection(onHome ? sectionIds : []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href.startsWith('/#')) {
      return onHome && active === href.replace('/#', '');
    }
    return pathname.startsWith(href) && href !== '/';
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'py-3' : 'py-5',
      )}
    >
      <nav
        className={cn(
          'container flex items-center justify-between rounded-full px-4 transition-all duration-500',
          scrolled
            ? 'glass-strong h-14 shadow-lg shadow-black/5'
            : 'h-14 bg-transparent',
        )}
        aria-label="Primary"
      >
        {/* Brand */}
        <Link
          href="/#home"
          className="group flex items-center gap-2.5 pl-2"
          aria-label={`${siteConfig.name} — home`}
        >
          <span className="relative flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-fuchsia-500 text-white shadow-md shadow-primary/30">
            <Sparkles className="size-4" />
          </span>
          <span className="text-base font-bold tracking-tight">
            Ashraf<span className="text-primary">.</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  'relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                  isActive(item.href) && 'text-foreground',
                )}
              >
                {isActive(item.href) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-secondary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2 pr-1">
          <ThemeToggle className="hidden sm:flex" />
          <Button
            asChild
            variant="gradient"
            size="sm"
            className="hidden md:inline-flex"
          >
            <Link href="/#contact">Hire Me</Link>
          </Button>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-full border border-border bg-background/50 backdrop-blur lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="container mt-3 lg:hidden"
          >
            <div className="glass-strong rounded-3xl p-4 shadow-xl">
              <ul className="flex flex-col">
                {mainNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors hover:bg-secondary',
                        isActive(item.href)
                          ? 'text-foreground'
                          : 'text-muted-foreground',
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-3 flex items-center gap-3 px-2">
                <Button asChild variant="gradient" className="flex-1">
                  <Link href="/#contact" onClick={() => setOpen(false)}>
                    Hire Me
                  </Link>
                </Button>
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
