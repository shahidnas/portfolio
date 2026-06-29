import Link from 'next/link';
import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';
import { FaLinkedinIn, FaGithub, FaUpwork, FaXTwitter } from 'react-icons/fa6';
import { siteConfig, socialLinks, footerNav } from '@/config/site';

const socials = [
  { label: 'LinkedIn', href: socialLinks.linkedin, icon: FaLinkedinIn },
  { label: 'GitHub', href: socialLinks.github, icon: FaGithub },
  { label: 'Upwork', href: socialLinks.upwork, icon: FaUpwork },
  { label: 'Twitter', href: socialLinks.twitter, icon: FaXTwitter },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-secondary/30">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="container py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand & contact */}
          <div className="space-y-5">
            <Link href="/#home" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-fuchsia-500 text-white shadow-md shadow-primary/30">
                <Sparkles className="size-4" />
              </span>
              <span className="text-lg font-bold tracking-tight">
                Ashraf Jamil
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {siteConfig.tagline} Senior Full Stack Developer, AI Engineer &
              Mobile App Developer helping clients worldwide ship premium
              digital products.
            </p>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href={socialLinks.email}
                  className="flex items-center gap-3 transition-colors hover:text-foreground"
                >
                  <Mail className="size-4 text-primary" />
                  {siteConfig.author.email}
                </a>
              </li>
              <li>
                <a
                  href={socialLinks.phone}
                  className="flex items-center gap-3 transition-colors hover:text-foreground"
                >
                  <Phone className="size-4 text-primary" />
                  {siteConfig.author.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-primary" />
                {siteConfig.author.location}
              </li>
            </ul>
          </div>

          {/* Nav columns */}
          {footerNav.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.items.map((item) => {
                  const external = item.href.startsWith('http');
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        {...(external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex size-10 items-center justify-center rounded-full border border-border bg-background/50 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
              >
                <social.icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
