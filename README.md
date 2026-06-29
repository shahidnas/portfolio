# Ashraf Jamil — Premium Portfolio

A world-class, agency-grade personal portfolio for **Ashraf Jamil** — Senior Full Stack Developer, AI Engineer & Mobile App Developer. Built to convert international clients on the first scroll.

> Built with the latest **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP** and **Lenis** smooth scroll. Designed to feel like a \$30,000 premium product.

---

## ✨ Highlights

- **Luxury hero** with animated aurora background, spotlight, particles & premium typography
- **Glassmorphism + gradient borders** and refined micro-interactions throughout
- **Animated cursor**, parallax, marquee logo wall and scroll-reveal animations
- **Dark & light mode** with system detection (no flash of incorrect theme)
- **Filterable projects** with detailed case studies and **NDA-protected confidential work**
- **Blog** with sample technical articles
- **Fully responsive**, accessible (WCAG-minded) and **Lighthouse 95+** oriented
- **SEO complete**: Metadata API, structured data (JSON-LD), OpenGraph, Twitter cards, sitemap, robots & canonical URLs
- **Enterprise architecture**: typed data layer, reusable UI primitives, custom hooks, isolated animations

---

## 🧱 Tech Stack

| Layer        | Technology                                                       |
| ------------ | ---------------------------------------------------------------- |
| Framework    | Next.js 15 (App Router, RSC)                                     |
| Language     | TypeScript (strict)                                              |
| Styling      | Tailwind CSS 3.4 + custom design tokens                          |
| UI Primitives| shadcn/ui pattern (Radix) + bespoke Magic/Aceternity-style parts |
| Animation    | Framer Motion · GSAP · Lenis smooth scroll                       |
| Icons        | Lucide · React Icons                                             |
| Forms        | React Hook Form + Zod                                            |
| Theming      | next-themes                                                      |

---

## 🗂 Project Structure

```
src/
├── app/                      # App Router routes
│   ├── (marketing)/          # (reserved) marketing route group
│   ├── blog/                 # Blog list + [slug] article pages
│   ├── projects/[slug]/      # Premium case-study pages
│   ├── globals.css           # Design tokens & premium utilities
│   ├── layout.tsx            # Root layout: fonts, providers, SEO shell
│   ├── page.tsx              # Home (composed of sections)
│   ├── sitemap.ts            # Dynamic sitemap
│   ├── robots.ts             # Robots policy
│   ├── manifest.ts           # PWA manifest
│   ├── not-found.tsx         # 404
│   ├── error.tsx             # 500 / runtime errors
│   └── loading.tsx           # Route-level loading skeleton
├── components/
│   ├── ui/                   # Reusable primitives (button, card, badge…)
│   ├── layout/               # Navbar, footer, providers, cursor
│   ├── sections/             # Page sections (hero, about, skills…)
│   ├── magic/                # Premium effects (marquee, particles, beams…)
│   └── shared/               # Section header, reveal wrappers, etc.
├── config/                   # Site config & navigation
├── data/                     # Typed content (skills, projects, blog…)
├── hooks/                    # Custom React hooks
├── lib/                      # Utilities, SEO helpers, animation variants
└── types/                    # Shared TypeScript types
```

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env.local   # then edit values

# 3. Run the dev server
npm run dev                  # http://localhost:3000

# 4. Production build
npm run build && npm run start
```

### Useful scripts

| Script              | Description                       |
| ------------------- | --------------------------------- |
| `npm run dev`       | Start the dev server              |
| `npm run build`     | Production build                  |
| `npm run start`     | Serve the production build        |
| `npm run lint`      | Lint with ESLint                  |
| `npm run type-check`| TypeScript type checking          |
| `npm run format`    | Format with Prettier              |

---

## 🌐 Deployment

See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for a full guide (Vercel, Docker, custom domain, env vars, performance checklist).

---

## 📝 Customisation

- **Identity & nav** → `src/config/site.ts`
- **Content** (skills, services, projects, testimonials, blog) → `src/data/*`
- **Theme / colors** → CSS variables in `src/app/globals.css` + `tailwind.config.ts`

---

## 📄 License

Private & proprietary. © Ashraf Jamil. All rights reserved.
