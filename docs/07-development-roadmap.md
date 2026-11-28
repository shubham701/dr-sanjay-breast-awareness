# Development Roadmap
## Dr. Sanjay K. Yadav — Premium Healthcare Website

> **Document Version:** 1.0  
> **Date:** November 28, 2026

---

## Phase Overview

```mermaid
flowchart LR
    P1["Phase 1\nFoundation\n~3-4 days"] --> P2["Phase 2\nCore Pages\n~4-5 days"]
    P2 --> P3["Phase 3\nContent & CMS\n~3-4 days"]
    P3 --> P4["Phase 4\nPolish & Launch\n~2-3 days"]
    P4 --> P5["Phase 5\nPost-Launch\nOngoing"]

    style P1 fill:#E6F5F5,stroke:#0D7C82
    style P2 fill:#E6F5F5,stroke:#0D7C82
    style P3 fill:#FDF0F5,stroke:#E8A0BF
    style P4 fill:#F5E6C4,stroke:#D4A843
    style P5 fill:#F3F4F6,stroke:#6B7280
```

---

## Phase 1: Foundation (Days 1–4)

### Objective
Set up the project scaffolding, design system, and core layout components.

| Task | Description | Priority |
|------|-------------|----------|
| **1.1** Project initialization | `create-next-app` with TypeScript, Tailwind, App Router | P0 |
| **1.2** Configure Tailwind | Custom colors, fonts, spacing from design system | P0 |
| **1.3** Install shadcn/ui | Initialize and add required components | P0 |
| **1.4** Setup fonts | Configure Plus Jakarta Sans, Inter, Lora via `next/font` | P0 |
| **1.5** Create root layout | `layout.tsx` with metadata, fonts, global providers | P0 |
| **1.6** Build Header | Desktop nav, mobile hamburger, mega menu, sticky behavior | P0 |
| **1.7** Build Footer | Nav grid, social links, disclaimer, copyright | P0 |
| **1.8** Create shared components | SectionContainer, SectionHeader, Breadcrumbs, CTAButton | P0 |
| **1.9** Setup static data files | Services, credentials, navigation structure | P0 |
| **1.10** Configure ESLint + Prettier | Code quality tooling | P1 |
| **1.11** Create global CSS | Custom properties, base styles, Tailwind layers | P0 |

### Deliverables
- ✅ Running Next.js app with header, footer, and navigation
- ✅ Design system tokens applied (colors, fonts, spacing)
- ✅ All shadcn/ui primitives installed
- ✅ Responsive layout working across all breakpoints

---

## Phase 2: Core Pages (Days 5–9)

### Objective
Build all primary pages with static content and full responsiveness.

| Task | Description | Priority |
|------|-------------|----------|
| **2.1** Homepage — Hero section | Professional photo area, headline, CTAs, credential badges | P0 |
| **2.2** Homepage — Trust indicators | Stats bar with animated counters | P0 |
| **2.3** Homepage — Specializations grid | Service cards with icons and descriptions | P0 |
| **2.4** Homepage — Awareness spotlight | Rose-themed breast cancer awareness section | P0 |
| **2.5** Homepage — About preview | Doctor bio summary with photo | P0 |
| **2.6** Homepage — Testimonials carousel | Swipeable patient testimonial cards | P1 |
| **2.7** Homepage — Podcast spotlight | P.I.N.K. Podcast feature section | P1 |
| **2.8** Homepage — Research highlights | Publication stats and MIBS feature | P1 |
| **2.9** Homepage — Contact CTA | Appointment form + clinic details | P0 |
| **2.10** About page | Full profile, timeline, philosophy, credentials | P0 |
| **2.11** Services overview page | All service categories with navigation | P0 |
| **2.12** Service detail pages (×4) | Breast, Thyroid, Parathyroid, Endocrine | P0 |
| **2.13** Contact page | Full form, map, clinic info, WhatsApp | P0 |
| **2.14** WhatsApp floating button | Persistent floating CTA | P1 |
| **2.15** Back-to-top button | Scroll position aware button | P2 |

### Deliverables
- ✅ Complete homepage with all 10 sections
- ✅ About page with professional timeline
- ✅ All 4 service detail pages
- ✅ Contact page with working form UI
- ✅ Fully responsive across all devices

---

## Phase 3: Content, CMS & Remaining Pages (Days 10–13)

### Objective
Integrate Sanity CMS, build remaining content pages, and implement form backend.

| Task | Description | Priority |
|------|-------------|----------|
| **3.1** Setup Sanity project | Create project, configure studio, deploy studio | P0 |
| **3.2** Define Sanity schemas | Blog, testimonial, publication, podcast, gallery, FAQ | P0 |
| **3.3** Seed sample content | Populate CMS with verified content from PDF | P0 |
| **3.4** Build GROQ queries | Query layer for all CMS content types | P0 |
| **3.5** Awareness hub page | Educational content index | P1 |
| **3.6** Awareness article pages | Dynamic CMS-driven awareness articles | P1 |
| **3.7** Research & publications page | Filterable publication list from CMS | P1 |
| **3.8** Academic initiatives page | IAESCON, workshops, collaborations | P1 |
| **3.9** Podcast page | Episode listing with audio player | P1 |
| **3.10** Testimonials page | Full testimonials from CMS | P1 |
| **3.11** Gallery page | Photo grid with lightbox | P2 |
| **3.12** FAQ page | Accordion FAQ from CMS | P1 |
| **3.13** Blog listing + detail | CMS-driven blog with ISR | P2 |
| **3.14** Contact form API route | Server-side validation + email sending | P0 |
| **3.15** Sanity webhook revalidation | On-demand ISR when CMS content changes | P1 |

### Deliverables
- ✅ Sanity CMS studio deployed and functional
- ✅ All remaining pages built and connected to CMS
- ✅ Contact form submitting emails
- ✅ Sample content populated

---

## Phase 4: Polish & Launch Prep (Days 14–16)

### Objective
SEO optimization, performance tuning, accessibility audit, and deployment.

| Task | Description | Priority |
|------|-------------|----------|
| **4.1** SEO metadata | Per-page metadata, OG images, structured data | P0 |
| **4.2** sitemap.xml + robots.txt | Auto-generated from Next.js | P0 |
| **4.3** Structured data (JSON-LD) | MedicalBusiness, Physician, FAQPage, BreadcrumbList | P0 |
| **4.4** Performance optimization | Image optimization, lazy loading, code splitting | P0 |
| **4.5** Accessibility audit | WCAG 2.1 AA compliance check and fixes | P0 |
| **4.6** Cross-browser testing | Chrome, Firefox, Safari, Edge | P0 |
| **4.7** Mobile testing | Various screen sizes, touch interactions | P0 |
| **4.8** Scroll animations | Framer Motion section reveals, counters | P1 |
| **4.9** Loading states | Skeleton screens for CMS content | P1 |
| **4.10** Error pages | Custom 404 and error pages | P1 |
| **4.11** Legal pages | Medical disclaimer, privacy policy | P0 |
| **4.12** Analytics setup | GA4 integration, event tracking | P1 |
| **4.13** Security headers | CSP, HSTS, X-Frame-Options | P0 |
| **4.14** Vercel deployment | Production deployment, domain setup | P0 |
| **4.15** Google Search Console | Submit sitemap, verify ownership | P1 |
| **4.16** Lighthouse audit | Achieve >90 on all categories | P0 |

### Deliverables
- ✅ Lighthouse score > 90 across all categories
- ✅ Full accessibility compliance
- ✅ All SEO elements in place
- ✅ Production deployment live on breastendocrinecancer.com
- ✅ Legal pages published

---

## Phase 5: Post-Launch Enhancements (Ongoing)

### Objective
Iterative improvements based on analytics data, doctor feedback, and feature requests.

| Task | Description | Timeline |
|------|-------------|----------|
| **5.1** Content population | Help doctor add blog posts, testimonials, gallery | Week 1-2 |
| **5.2** Hindi language support | i18n setup with next-intl | Month 1 |
| **5.3** Dark mode | Full dark theme implementation | Month 1 |
| **5.4** Patient portal | Appointment tracking (requires Supabase) | Month 2-3 |
| **5.5** Video integration | Surgery explainer videos, YouTube embeds | Month 1 |
| **5.6** Advanced analytics | Heatmaps, conversion tracking | Month 1 |
| **5.7** Blog content calendar | Regular awareness articles | Ongoing |
| **5.8** Newsletter signup | Email collection with Resend | Month 1 |
| **5.9** Online consultation booking | Calendar integration (Cal.com or similar) | Month 2 |
| **5.10** Automated testing | Vitest + React Testing Library | Month 1 |

---

## Risk Register

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Doctor delays content/photo delivery | Schedule slip | High | Use placeholder content, clearly mark for replacement |
| Unverified statistics published | Credibility damage | Medium | Flag all unverified claims (see Requirements doc) |
| CMS complexity for non-technical user | Poor content updates | Medium | Create tutorial documentation, simplified studio layout |
| Performance issues with animations | Poor UX on slow devices | Low | Use `prefers-reduced-motion`, progressive enhancement |
| Domain DNS migration issues | Temporary downtime | Low | Plan migration during low-traffic hours, keep low TTL |

---

## Definition of Done (Per Phase)

Each phase is complete when:

- [ ] All tasks marked P0 are implemented
- [ ] Responsive design verified on mobile, tablet, and desktop
- [ ] No TypeScript errors or ESLint warnings
- [ ] All links functional (no 404s)
- [ ] Images optimized and loading correctly
- [ ] Code committed with descriptive messages
- [ ] Review checkpoint with doctor/stakeholder

---

## Content Verification Checklist

> [!CAUTION]
> Before launching, every piece of published content must pass this checklist:

- [ ] All credentials verified against official records
- [ ] Patient testimonials have documented consent
- [ ] Publication count verified against actual CV/Google Scholar
- [ ] Statistics (patient count, surgery count) verified by doctor
- [ ] Medical descriptions reviewed for accuracy by doctor
- [ ] No unverified awards or achievements displayed
- [ ] Appropriate medical disclaimers on all health content
- [ ] Contact information confirmed as current
- [ ] Clinic hours confirmed as current
