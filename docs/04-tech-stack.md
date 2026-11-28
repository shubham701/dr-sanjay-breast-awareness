# Technology Stack Justification
## Dr. Sanjay K. Yadav — Premium Healthcare Website

> **Document Version:** 1.0  
> **Date:** November 28, 2026

---

## 1. Stack Overview

| Layer | Technology | Version |
|-------|-----------|---------|
| **Framework** | Next.js (App Router) | 15.x |
| **Language** | TypeScript | 5.x |
| **UI Library** | React | 19.x |
| **Styling** | Tailwind CSS | 4.x |
| **Component Library** | shadcn/ui | Latest |
| **Animations** | Framer Motion | 11.x |
| **Icons** | Lucide React | Latest |
| **Forms** | React Hook Form + Zod | Latest |
| **CMS** | Sanity (headless) | v3 |
| **Email** | Resend or Nodemailer | Latest |
| **Analytics** | Google Analytics 4 | - |
| **Maps** | Google Maps Embed API | - |
| **Hosting** | Vercel | - |
| **Domain/DNS** | Existing domain | breastendocrinecancer.com |

---

## 2. Technology Justifications

### 2.1 Next.js 15 (App Router)

**Why Next.js over alternatives (Gatsby, Remix, Astro, plain React)?**

| Criterion | Next.js 15 | Gatsby | Astro | Plain React |
|-----------|-----------|--------|-------|-------------|
| **SSR + SSG hybrid** | ✅ Native | ❌ SSG only | ✅ Partial | ❌ CSR only |
| **SEO capability** | ✅ Excellent | ✅ Good | ✅ Good | ❌ Poor |
| **Image optimization** | ✅ Built-in | ⚠️ Plugin | ✅ Built-in | ❌ Manual |
| **React Server Components** | ✅ Native | ❌ | ❌ | ❌ |
| **Incremental Static Regeneration** | ✅ | ❌ | ❌ | ❌ |
| **API Routes** | ✅ Built-in | ⚠️ Limited | ⚠️ Limited | ❌ |
| **Vercel optimization** | ✅ First-class | ⚠️ | ⚠️ | ⚠️ |
| **Community & ecosystem** | ✅ Largest | ⚠️ Declining | 🔄 Growing | ✅ Largest |
| **Sanity CMS integration** | ✅ Excellent | ✅ Good | ✅ Good | ⚠️ Manual |

**Decision:** Next.js 15 with App Router provides the best combination of SEO performance (critical for a medical practice website), server-side rendering, image optimization, and seamless Vercel deployment.

**Key Next.js Features Used:**
- **App Router** — File-based routing with layouts and loading states
- **Server Components** — Reduce client JS bundle for content pages
- **Metadata API** — Dynamic SEO meta tags per page
- **Image Component** — Automatic optimization, lazy loading, AVIF/WebP
- **Font Optimization** — `next/font` for zero-CLS font loading
- **API Routes** — Contact form submission, appointment requests
- **ISR** — Revalidate CMS content without full rebuild
- **generateStaticParams** — Pre-render service and awareness pages

### 2.2 TypeScript

**Justification:**
- **Type safety** for medical content models — prevents incorrect data rendering
- **Self-documenting code** — critical for handoff and future maintenance
- **IDE support** — Better developer experience with autocompletion
- **Build-time error catching** — Reduces bugs in production

### 2.3 Tailwind CSS 4

**Why Tailwind over CSS Modules, styled-components, or vanilla CSS?**

| Criterion | Tailwind | CSS Modules | styled-components |
|-----------|----------|-------------|-------------------|
| **Development speed** | ✅ Fastest | ⚠️ Medium | ⚠️ Medium |
| **Bundle size** | ✅ Smallest (purged) | ✅ Small | ❌ Runtime CSS |
| **Design system enforcement** | ✅ Config-driven | ⚠️ Manual | ⚠️ Manual |
| **Responsive utilities** | ✅ Built-in | ⚠️ Manual | ⚠️ Manual |
| **shadcn/ui compatibility** | ✅ Required | ❌ | ❌ |
| **Maintainability** | ✅ Utility classes | ✅ Scoped | ⚠️ Scattered |

**Decision:** Tailwind CSS is the natural choice — it's required by shadcn/ui, provides consistent design tokens, and enables rapid responsive development.

### 2.4 shadcn/ui

**Why shadcn/ui over Material UI, Chakra UI, or Ant Design?**

- **Copy-paste architecture** — Components live in your codebase, fully customizable
- **Tailwind-native** — No conflicting style systems
- **Radix primitives** — Accessible by default (ARIA, keyboard nav)
- **Minimal bundle** — Only include what you use
- **Customizable** — Easy to match the medical teal/rose design system
- **No vendor lock-in** — Components are yours to modify

**Components We'll Use:**
- Button, Card, Dialog, Sheet (mobile menu)
- Accordion (FAQ), Tabs (services)
- Form, Input, Textarea, Select (appointment form)
- Carousel (testimonials)
- Navigation Menu (desktop nav with mega menu)
- Badge (credential tags)
- Toast (form submissions)
- Separator, Skeleton (loading states)

### 2.5 Sanity CMS (v3)

**When to use CMS vs. static content:**

| Content Type | CMS? | Reasoning |
|-------------|------|-----------|
| Homepage hero, trust metrics | ❌ Static | Rarely changes, needs code review |
| Service page content | ❌ Static | Medical accuracy critical, versioned in git |
| Awareness articles | ✅ Sanity | Doctor may want to add/edit awareness content |
| Blog posts | ✅ Sanity | Regular content additions |
| Podcast episodes | ✅ Sanity | New episodes added regularly |
| Testimonials | ✅ Sanity | New testimonials added periodically |
| Publications list | ✅ Sanity | New papers published regularly |
| Gallery photos | ✅ Sanity | Conference/workshop photos added |
| FAQ entries | ✅ Sanity | May evolve based on patient questions |

**Why Sanity over Contentful, Strapi, or WordPress?**

| Criterion | Sanity | Contentful | Strapi | WordPress |
|-----------|--------|------------|--------|-----------|
| **Free tier** | ✅ Generous | ⚠️ Limited | ✅ Self-host | ❌ Hosting cost |
| **React Studio** | ✅ Built-in | ❌ | ❌ | ❌ |
| **TypeScript schemas** | ✅ Native | ⚠️ Codegen | ✅ | ❌ |
| **Real-time preview** | ✅ Excellent | ⚠️ | ⚠️ | ✅ |
| **Image CDN** | ✅ Built-in | ✅ | ❌ | ⚠️ Plugin |
| **GROQ queries** | ✅ Powerful | ❌ GraphQL | ❌ REST | ❌ |
| **Developer experience** | ✅ | ✅ | ⚠️ | ❌ |

**Sanity Free Tier Includes:**
- 3 users, 500K API requests/month, 20GB bandwidth, 10GB assets
- More than sufficient for a medical practice website

### 2.6 Framer Motion

**Justification:**
- Declarative React animations
- Server-compatible (works with Next.js App Router)
- Scroll-triggered animations (intersection observer)
- Layout animations for smooth page transitions
- Respects `prefers-reduced-motion`
- Used for: section reveals, counter animations, card hovers, carousel

### 2.7 React Hook Form + Zod

**For appointment/contact forms:**
- **React Hook Form** — Minimal re-renders, great performance
- **Zod** — Type-safe validation shared between client and server
- **Together:** Form validation that works on both client and server API routes

### 2.8 Vercel Deployment

**Why Vercel?**

- **Zero-config Next.js deployment** — optimized by the framework creators
- **Edge network** — Global CDN with India PoPs (Mumbai, Chennai)
- **Automatic HTTPS** — Free SSL
- **Preview deployments** — PR-based preview URLs for doctor review
- **Analytics** — Web Vitals monitoring
- **Serverless functions** — For form handling API routes
- **Free tier** — Sufficient for this project's traffic

---

## 3. What We're NOT Using (and Why)

| Technology | Why Not |
|-----------|---------|
| **PostgreSQL/Supabase** | No user auth, no patient data storage, no complex relational data needed in Phase 1. Sanity handles all content. Can be added in Phase 2 for patient portal. |
| **Redux/Zustand** | No complex client-side state management needed. React Server Components + URL state is sufficient. |
| **GraphQL** | GROQ (Sanity) is simpler for this use case. No need for a GraphQL layer. |
| **Docker** | Vercel handles all deployment. No need for containerization. |
| **Tailwind UI (paid)** | shadcn/ui provides equivalent components for free. |
| **Authentication** | No user login required in Phase 1. Add NextAuth.js in Phase 2 if needed. |
| **Testing library** | Will add Vitest + Testing Library in Phase 2. Focus on building first. |

---

## 4. Performance Budget

| Metric | Target | Strategy |
|--------|--------|----------|
| **LCP** | < 2.5s | Server-rendered hero, optimized images, font preloading |
| **FID/INP** | < 200ms | Server Components reduce client JS, minimal hydration |
| **CLS** | < 0.1 | Reserved image dimensions, `next/font` swap |
| **Total JS Bundle** | < 150KB (gzipped) | Tree shaking, Server Components, dynamic imports |
| **First Load** | < 500KB | Only critical CSS + minimal JS on first paint |
| **Image Sizes** | WebP/AVIF, responsive | next/image with blur placeholders |

---

## 5. Third-Party Services

| Service | Purpose | Cost |
|---------|---------|------|
| **Vercel** | Hosting + CDN | Free tier (Hobby) |
| **Sanity** | CMS | Free tier |
| **Google Analytics 4** | Traffic analytics | Free |
| **Google Maps Embed** | Clinic map | Free (embed only) |
| **Resend** | Transactional email (form submissions) | Free tier (100 emails/day) |
| **Google Search Console** | SEO monitoring | Free |
| **Cloudflare** (optional) | DNS + additional CDN | Free tier |

**Estimated Monthly Cost: \$0** (within free tiers for expected traffic)
