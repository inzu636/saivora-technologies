# SAIVORA TECHNOLOGIES — Official Website

**Tagline:** Technology with Purpose

Production-ready corporate website for **SAIVORA TECHNOLOGIES**, built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, **Zod**, and **Resend**.

---

## Pages Implemented

| Route | Description |
|---|---|
| `/` | Homepage (Hero, Services Overview, About Preview, Why Choose Us, Expertise, Working Process, Industries, CTA) |
| `/about` | About Us (Who We Are, Mission, Vision, Core Values, Approach, CTA) |
| `/services` | Detailed Services page (8 dedicated service sections with features, benefits & technologies) |
| `/solutions` | Business Solutions page (7 problem-to-solution categories) |
| `/portfolio` | Portfolio Showcase with category filters, detail modals, and clearly labelled Concept/Demo projects |
| `/contact` | Contact page with validated inquiry form, honeypot, rate limiting, and Resend API handler |
| `/privacy-policy` | Draft Privacy Policy (requires legal/business review before formal publication) |
| `/terms` | Draft Terms & Conditions (requires legal/business review before formal publication) |
| `404` | Custom branded Not Found page |
| `/sitemap.xml` | Dynamic XML sitemap |
| `/robots.txt` | Dynamic robots configuration |

---

## Getting Started Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Update the variables as your official business details and service keys become available:

| Variable | Purpose | Scope |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production URL without trailing slash (e.g., `https://saivoratechnologies.com`) | Public |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public company email displayed on Contact & Footer | Public |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Country code + digits (e.g., `919876543210`). Leave blank to keep floating WhatsApp button disabled. | Public |
| `NEXT_PUBLIC_BUSINESS_LOCATION` | Official business location (hidden when blank) | Public |
| `NEXT_PUBLIC_LINKEDIN_URL` | LinkedIn profile URL (hidden when blank) | Public |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Instagram profile URL (hidden when blank) | Public |
| `NEXT_PUBLIC_FACEBOOK_URL` | Facebook profile URL (hidden when blank) | Public |
| `RESEND_API_KEY` | Resend API key for contact form delivery | Server only |
| `CONTACT_TO_EMAIL` | Official inbox that receives website inquiries | Server only |
| `CONTACT_FROM_EMAIL` | Verified sender email in Resend (e.g., `SAIVORA <noreply@yourdomain.com>`) | Server only |

> **Important:** Never prefix `RESEND_API_KEY` or other secrets with `NEXT_PUBLIC_`, and never commit `.env.local`.

### 3. Run Development Server
```bash
npm run dev
```

Open `http://localhost:3000`.

### 4. Production Verification Commands
```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## Centralized Content & Brand Assets

All key business information and assets are separated for easy updates:

- **Brand Config & Contact Details:** `src/config/site.ts`
- **Header & Footer Navigation:** `src/config/navigation.ts`
- **Services Content:** `src/config/services.ts`
- **Solutions Content:** `src/config/solutions.ts`
- **Portfolio Projects:** `src/config/portfolio.ts`
- **Logo Assets (replace with official logo later):**
  - `public/logo/saivora-logo-dark.svg` (for Midnight Navy / dark backgrounds)
  - `public/logo/saivora-logo-light.svg` (for Pearl White / light backgrounds)
  - `public/logo/saivora-mark.svg` (standalone geometric S symbol)
- **Icons & Social Preview:**
  - `src/app/icon.svg`
  - `src/app/apple-icon.tsx`
  - `src/app/opengraph-image.tsx`

---

## Resend Email Configuration

The contact endpoint lives at `POST /api/contact` (`src/app/api/contact/route.ts`) and implements:

1. Server-side validation with **Zod** (`src/lib/validation.ts`)
2. **Honeypot** field check (`website`)
3. Basic **rate limiting** (`src/lib/rate-limit.ts` — 5 requests per IP per 10 minutes; for multi-region distributed rate limiting in production, pair with Upstash Redis or Vercel KV)
4. HTML escaping & sanitization before rendering email body
5. Delivery via **Resend** (`src/lib/email.ts`)

> **Live delivery note:** Live email delivery requires a valid `RESEND_API_KEY`, a verified sending domain configured in your Resend account, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL`. Without these variables, the endpoint safely returns HTTP `503` with a clear configuration message and does not falsely claim an email was sent.

---

## GitHub & Vercel Deployment Instructions

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial SAIVORA TECHNOLOGIES website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### 2. Deploy on Vercel
1. Sign in to your own Vercel account and click **Add New → Project**.
2. Import your GitHub repository.
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Add the environment variables from `.env.example` under **Project Settings → Environment Variables**.
5. Click **Deploy**.

### 3. Connect Your Custom Domain & SSL
1. Go to **Project Settings → Domains** in Vercel.
2. Add your domain (e.g., `saivoratechnologies.com` and `www.saivoratechnologies.com`).
3. Update the DNS `A` / `CNAME` records at your domain registrar as instructed by Vercel.
4. Vercel automatically provisions and renews the HTTPS SSL certificate.
5. Set `NEXT_PUBLIC_SITE_URL` to your final `https://` domain and redeploy so canonical URLs, `sitemap.xml`, and `robots.txt` use the production domain.

---

## Phase 2 (Planned Future Expansion)

This codebase keeps Phase 1 free of fake admin logins or unnecessary databases while remaining structured for future additions:
- Database persistence (MongoDB / PostgreSQL) for inquiry logging
- Secure admin authentication for inquiry & portfolio management
- Google Analytics & Google Search Console verification tags when official IDs are ready
