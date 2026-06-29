# Deployment Guide

This guide covers deploying the **Ashraf Jamil Portfolio** to production with world-class performance, security and SEO.

---

## 1. Prerequisites

- **Node.js 18.18+** (Node 20/22 recommended)
- A Git repository (GitHub/GitLab/Bitbucket)
- A custom domain (optional but recommended)

---

## 2. Environment Variables

Copy `.env.example` to `.env.local` (local) and configure the same keys in your host's dashboard (production):

| Variable               | Required | Description                                              |
| ---------------------- | -------- | -------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | ✅       | Canonical absolute site URL (e.g. `https://ashrafjamil.dev`). Drives SEO, OG, sitemap & canonicals. |
| `RESEND_API_KEY`       | ⛔       | API key to deliver contact-form email (see below).       |
| `CONTACT_INBOX`        | ⛔       | Inbox that receives contact submissions.                 |
| `NEXT_PUBLIC_GA_ID`    | ⛔       | Google Analytics measurement ID.                         |

> Without email keys the contact form still validates and acknowledges submissions safely (logged server-side). Wire a provider to deliver real email.

---

## 3. Deploy to Vercel (recommended)

Vercel is the zero-config home for Next.js.

1. Push the repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the repository.
3. Framework preset is auto-detected as **Next.js** — no overrides needed.
4. Add the environment variables from step 2.
5. Click **Deploy**.

### Custom domain

1. In the Vercel project → **Settings → Domains**, add your domain.
2. Point your DNS (A / CNAME) records as instructed.
3. Update `NEXT_PUBLIC_SITE_URL` to the production domain and redeploy.

---

## 4. Deploy with Docker (any host)

A production image using the Next.js standalone output:

```dockerfile
# Dockerfile
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
```

> To use this, add `output: 'standalone'` to `next.config.mjs`.

```bash
docker build -t ashraf-portfolio .
docker run -p 3000:3000 --env-file .env.local ashraf-portfolio
```

---

## 5. Deploy to Netlify / Cloudflare / Node host

- **Netlify**: install the official Next.js runtime; build command `npm run build`, publish `.next`.
- **Cloudflare Pages**: use the Next.js preset (note: the `/opengraph-image` and `/apple-icon` routes use the Edge runtime and are fully compatible).
- **Self-managed Node**: `npm run build` then `npm run start` behind a reverse proxy (Nginx/Caddy) with HTTPS.

---

## 6. Wiring the Contact Form (Resend example)

1. `npm install resend`
2. Add `RESEND_API_KEY` and `CONTACT_INBOX` to your environment.
3. Uncomment the Resend block in [`src/app/actions/contact.ts`](./src/app/actions/contact.ts).
4. Verify your sending domain in the Resend dashboard.

Any provider works (SendGrid, Postmark, Nodemailer) — just swap the call inside the server action.

---

## 7. Post-Deploy Checklist

- [ ] `NEXT_PUBLIC_SITE_URL` matches the live domain
- [ ] `https://your-domain/sitemap.xml` resolves
- [ ] `https://your-domain/robots.txt` resolves
- [ ] OG preview looks correct (test with [opengraph.xyz](https://www.opengraph.xyz))
- [ ] Submit the sitemap in **Google Search Console**
- [ ] Run **Lighthouse** (target: Performance / SEO / Best Practices / Accessibility ≥ 95)
- [ ] Replace placeholder images in `public/images/**` with real screenshots
- [ ] Replace social URLs in `src/config/site.ts`
- [ ] Add the real résumé PDF at `public/ashraf-jamil-resume.pdf`

---

## 8. Performance Notes

- Server Components by default → minimal client JavaScript.
- `next/image` with AVIF/WebP, lazy loading and correct `sizes`.
- Fonts self-hosted via `next/font` with `display: swap`.
- Security headers configured in `next.config.mjs`.
- Smooth scroll, particles and the custom cursor all respect `prefers-reduced-motion`.

Happy shipping 🚀
