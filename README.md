# SAIVORA TECHNOLOGIES — Official Website

**Tagline:** Technology with Purpose  
**Live Website:** https://saivora.online (`www.saivora.online` redirects `301` → apex)  
**Workers URL:** https://saivora-technologies.saivora-tech.workers.dev

Production corporate website for **SAIVORA TECHNOLOGIES**, built with **Next.js 16 (App Router)**, **React 19**, **TypeScript 6**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, **Zod 4**, and **Resend**, deployed on **Cloudflare Workers (Free Plan)** via **`@opennextjs/cloudflare`**.

---

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack), React `19.3.1`, TypeScript `6.0.3`
- **Styling & UI:** Tailwind CSS `4.3.5`, Framer Motion, Lucide React
- **Typography:** `Space Grotesk` (headings) + `Inter` (body) via `next/font/google`
- **Forms & Email:** Zod `4` client/server validation, honeypot spam protection, Cloudflare native Rate Limit binding (`5 req/60s`), Resend API (`Reply-To` set to customer email)
- **Hosting & Adapter:** Cloudflare Workers Free Plan via `@opennextjs/cloudflare` + Wrangler `4`

---

## Website Routes

| Route | Description |
|---|---|
| `/` | Homepage (Hero, Technology Marquee, Services, Industries, Bento Why Choose Us, 6-Step Process Timeline, Portfolio Preview, SAIVORA Products Studio, Contact Form) |
| `/about` | Who We Are, Mission, Vision, Core Values & Approach |
| `/services` | Detailed 8 service sections with anchor links, features, benefits & tech |
| `/solutions` | 7 business problem-to-solution categories |
| `/portfolio` | Interactive concept/demo showcase with category filters & detail modal |
| `/contact` | Inquiry form with validation, honeypot, rate limiting & Resend delivery |
| `/privacy-policy` | Draft Privacy Policy (requires legal review before removing Draft Notice) |
| `/terms` | Draft Terms & Conditions (requires legal review before removing Draft Notice) |
| `404` | Custom branded Not Found page (`noindex`) |
| `/sitemap.xml` | Dynamic XML sitemap (`https://saivora.online/...`) |
| `/robots.txt` | Crawler rules pointing to `https://saivora.online/sitemap.xml` |

---

## Local Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Local Environment Variables
Copy `.env.example` to `.env.local` and fill in values locally (never commit `.env.local` or real secrets):

```bash
cp .env.example .env.local
```

| Variable | Purpose | Scope |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public production origin (no trailing slash), e.g. `https://saivora.online` | Public (build-time & runtime) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional public business email shown in Contact/Footer | Public |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional WhatsApp number with country code (digits only) | Public |
| `NEXT_PUBLIC_BUSINESS_LOCATION` | Optional official business location | Public |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional LinkedIn URL | Public |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Optional Instagram URL | Public |
| `NEXT_PUBLIC_FACEBOOK_URL` | Optional Facebook URL | Public |
| `RESEND_API_KEY` | Resend API key for contact form delivery | **Secret (server-only)** |
| `CONTACT_TO_EMAIL` | Recipient inbox for contact form submissions | **Secret (server-only)** |
| `CONTACT_FROM_EMAIL` | Verified sender address in Resend | **Secret (server-only)** |

> **Security:** Never prefix `RESEND_API_KEY` or other secrets with `NEXT_PUBLIC_`. Note that `.env.production` stores only the public, non-secret `NEXT_PUBLIC_SITE_URL=https://saivora.online` for reproducible SEO builds.

### 3. Run Locally
```bash
npm run dev
```

Open `http://localhost:3000`.

### 4. Verification & Build Commands
```bash
npm run typecheck    # TypeScript strict check
npm run lint         # ESLint check
npm run build        # Standard Next.js production build
npm run cf:build     # OpenNext Cloudflare Worker build (.open-next/)
npm run cf:preview   # Build + preview locally in Cloudflare workerd
```

---

## Cloudflare Workers Deployment

Production configuration lives in:
- `wrangler.jsonc` — Worker name (`saivora-technologies`), `workers_dev: true`, `custom_domain: true` for `saivora.online`, `ASSETS` binding, `CONTACT_RATE_LIMITER` (`5 req/60s` free native rate limit), and public `NEXT_PUBLIC_SITE_URL` var.
- `open-next.config.ts` — Static-first OpenNext Cloudflare config.
- `public/_headers` — Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) applied on static assets.

### Deploy Updates
```bash
npx wrangler login        # One-time auth
npm run cf:deploy         # Runs cf:build && opennextjs-cloudflare deploy
```

### Manage Production Secrets (Encrypted in Cloudflare)
```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_TO_EMAIL
npx wrangler secret put CONTACT_FROM_EMAIL
npx wrangler secret list  # Lists secret names only
```

---

## Key Project Files & Assets

- **Config & Content:** `src/config/site.ts`, `navigation.ts`, `services.ts`, `solutions.ts`, `portfolio.ts`, `products.ts`
- **Contact API & Mail:** `src/app/api/contact/route.ts`, `src/lib/validation.ts`, `src/lib/rate-limit.ts`, `src/lib/email.ts`
- **Logos:** `public/logo/saivora-logo-dark.svg`, `public/logo/saivora-logo-light.svg`, `public/logo/saivora-mark.svg`
- **Static SEO/Social Assets:** `src/app/icon.svg`, `src/app/apple-icon.png`, `src/app/opengraph-image.png`
