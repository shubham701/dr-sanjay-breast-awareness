# Folder Structure
## Dr. Sanjay K. Yadav — Premium Healthcare Website

> **Document Version:** 1.0  
> **Date:** November 28, 2026

---

## Project Root Structure

```
dr-sanjay-breast-awareness/
│
├── docs/                              # 📖 Project documentation (this directory)
│   ├── 01-project-requirements.md
│   ├── 02-sitemap-and-homepage.md
│   ├── 03-design-system.md
│   ├── 04-tech-stack.md
│   ├── 05-technical-architecture.md
│   ├── 06-folder-structure.md
│   └── 07-development-roadmap.md
│
├── src/                               # 🏗️ Application source code
│   ├── app/                           # Next.js App Router pages
│   │   ├── layout.tsx                 # Root layout (fonts, metadata, global providers)
│   │   ├── page.tsx                   # Homepage
│   │   ├── not-found.tsx              # Custom 404 page
│   │   ├── error.tsx                  # Global error boundary
│   │   ├── loading.tsx                # Global loading skeleton
│   │   ├── globals.css                # Tailwind imports + CSS custom properties
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx               # About Dr. Yadav
│   │   │
│   │   ├── services/
│   │   │   ├── page.tsx               # Services overview
│   │   │   ├── layout.tsx             # Services layout (optional sidebar)
│   │   │   ├── breast-cancer/
│   │   │   │   └── page.tsx
│   │   │   ├── thyroid/
│   │   │   │   └── page.tsx
│   │   │   ├── parathyroid/
│   │   │   │   └── page.tsx
│   │   │   └── endocrine/
│   │   │       └── page.tsx
│   │   │
│   │   ├── awareness/
│   │   │   ├── page.tsx               # Awareness hub
│   │   │   ├── [slug]/
│   │   │   │   └── page.tsx           # Dynamic awareness article pages
│   │   │   └── layout.tsx
│   │   │
│   │   ├── research/
│   │   │   └── page.tsx               # Research & publications
│   │   │
│   │   ├── academic/
│   │   │   └── page.tsx               # Academic initiatives
│   │   │
│   │   ├── podcast/
│   │   │   └── page.tsx               # P.I.N.K. Podcast
│   │   │
│   │   ├── testimonials/
│   │   │   └── page.tsx               # Patient testimonials
│   │   │
│   │   ├── gallery/
│   │   │   └── page.tsx               # Photo gallery
│   │   │
│   │   ├── blog/
│   │   │   ├── page.tsx               # Blog listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx           # Individual blog post
│   │   │
│   │   ├── contact/
│   │   │   └── page.tsx               # Contact & appointment
│   │   │
│   │   ├── faq/
│   │   │   └── page.tsx               # FAQ page
│   │   │
│   │   ├── legal/
│   │   │   ├── disclaimer/
│   │   │   │   └── page.tsx
│   │   │   └── privacy/
│   │   │       └── page.tsx
│   │   │
│   │   ├── api/                       # API routes (serverless)
│   │   │   ├── contact/
│   │   │   │   └── route.ts           # Contact form handler
│   │   │   ├── revalidate/
│   │   │   │   └── route.ts           # Sanity webhook revalidation
│   │   │   └── og/
│   │   │       └── route.tsx          # Dynamic Open Graph image generation
│   │   │
│   │   ├── sitemap.ts                 # Auto-generated sitemap.xml
│   │   └── robots.ts                  # robots.txt generation
│   │
│   ├── components/                    # 🧩 Reusable React components
│   │   ├── ui/                        # shadcn/ui components (auto-generated)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── sheet.tsx
│   │   │   ├── accordion.tsx
│   │   │   ├── carousel.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── input.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── select.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── toaster.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── tabs.tsx
│   │   │   └── navigation-menu.tsx
│   │   │
│   │   ├── layout/                    # Layout components
│   │   │   ├── header.tsx             # Site header with navigation
│   │   │   ├── footer.tsx             # Site footer
│   │   │   ├── mobile-menu.tsx        # Mobile navigation drawer
│   │   │   ├── mega-menu.tsx          # Desktop services mega menu
│   │   │   ├── section-container.tsx  # Reusable section wrapper
│   │   │   ├── page-header.tsx        # Page title + breadcrumbs
│   │   │   └── breadcrumbs.tsx        # Breadcrumb navigation
│   │   │
│   │   ├── home/                      # Homepage-specific sections
│   │   │   ├── hero.tsx               # Hero section
│   │   │   ├── trust-indicators.tsx   # Stats/metrics bar
│   │   │   ├── specializations.tsx    # Services grid
│   │   │   ├── awareness-spotlight.tsx # Awareness CTA section
│   │   │   ├── about-preview.tsx      # Condensed about section
│   │   │   ├── testimonials-carousel.tsx # Testimonial slider
│   │   │   ├── podcast-spotlight.tsx  # Podcast feature section
│   │   │   ├── research-highlights.tsx # Research stats section
│   │   │   └── contact-cta.tsx        # Bottom CTA with mini form
│   │   │
│   │   ├── services/                  # Service page components
│   │   │   ├── service-card.tsx       # Service overview card
│   │   │   ├── treatment-detail.tsx   # Detailed treatment info
│   │   │   └── service-sidebar.tsx    # Service navigation sidebar
│   │   │
│   │   ├── awareness/                 # Awareness section components
│   │   │   ├── awareness-card.tsx     # Awareness topic card
│   │   │   ├── self-exam-guide.tsx    # Interactive self-exam guide
│   │   │   └── myth-fact-card.tsx     # Myth vs fact component
│   │   │
│   │   ├── research/                  # Research page components
│   │   │   ├── publication-card.tsx   # Publication entry
│   │   │   ├── publication-filter.tsx # Filter/search publications
│   │   │   └── conference-card.tsx    # Conference/event card
│   │   │
│   │   ├── forms/                     # Form components
│   │   │   ├── contact-form.tsx       # Contact/appointment form
│   │   │   └── form-success.tsx       # Success state
│   │   │
│   │   └── shared/                    # Shared/utility components
│   │       ├── animated-counter.tsx   # Count-up animation
│   │       ├── section-header.tsx     # Section title + subtitle
│   │       ├── credential-badge.tsx   # Credential/fellowship badge
│   │       ├── whatsapp-button.tsx    # Floating WhatsApp CTA
│   │       ├── back-to-top.tsx        # Scroll to top button
│   │       ├── medical-disclaimer.tsx # Disclaimer banner
│   │       ├── google-map.tsx         # Google Maps embed
│   │       ├── social-links.tsx       # Social media links
│   │       ├── awareness-ribbon.tsx   # Animated pink ribbon
│   │       ├── image-lightbox.tsx     # Image gallery lightbox
│   │       └── podcast-player.tsx     # Audio player component
│   │
│   ├── lib/                           # 🔧 Utilities and configuration
│   │   ├── utils.ts                   # General utility functions (cn, etc.)
│   │   ├── constants.ts              # Site-wide constants (links, contacts, etc.)
│   │   ├── metadata.ts               # SEO metadata helper functions
│   │   ├── schemas.ts                # Zod validation schemas
│   │   └── sanity/                    # Sanity CMS integration
│   │       ├── client.ts             # Sanity client configuration
│   │       ├── queries.ts            # GROQ queries
│   │       ├── types.ts              # TypeScript types for Sanity documents
│   │       └── image.ts              # Sanity image URL builder
│   │
│   ├── data/                          # 📊 Static data (non-CMS content)
│   │   ├── services.ts               # Service definitions
│   │   ├── credentials.ts            # Doctor credentials
│   │   ├── navigation.ts             # Navigation structure
│   │   ├── awareness-topics.ts       # Static awareness content
│   │   └── seo.ts                    # Default SEO configuration
│   │
│   ├── hooks/                         # 🪝 Custom React hooks
│   │   ├── use-scroll-animation.ts   # Intersection observer hook
│   │   ├── use-media-query.ts        # Responsive breakpoint hook
│   │   └── use-scroll-top.ts         # Scroll position hook
│   │
│   ├── types/                         # 📝 TypeScript type definitions
│   │   └── index.ts                  # Shared types (Service, Testimonial, etc.)
│   │
│   └── styles/                        # 🎨 Additional styles
│       └── fonts.ts                   # next/font configuration
│
├── sanity/                            # 🏢 Sanity CMS Studio
│   ├── sanity.config.ts              # Sanity studio configuration
│   ├── sanity.cli.ts                 # Sanity CLI configuration
│   ├── schemas/                       # Content schemas
│   │   ├── index.ts                  # Schema registry
│   │   ├── blog-post.ts
│   │   ├── testimonial.ts
│   │   ├── publication.ts
│   │   ├── podcast-episode.ts
│   │   ├── gallery-image.ts
│   │   ├── faq-item.ts
│   │   ├── awareness-article.ts
│   │   └── site-settings.ts
│   └── lib/                          # Sanity utilities
│       └── desk-structure.ts         # Custom studio desk structure
│
├── public/                            # 📁 Static assets
│   ├── images/
│   │   ├── logo.svg                  # Site logo
│   │   ├── logo-dark.svg            # Dark mode logo
│   │   ├── og-default.jpg           # Default Open Graph image
│   │   ├── hero/                    # Hero section images
│   │   ├── services/                # Service illustrations
│   │   ├── awareness/               # Awareness illustrations
│   │   ├── credentials/             # Fellowship/credential logos
│   │   └── icons/                   # Favicon, app icons
│   ├── fonts/                        # Self-hosted fonts (if any)
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   └── manifest.json                # PWA manifest (optional)
│
├── .env.local                        # 🔐 Environment variables (git-ignored)
├── .env.example                      # 📋 Env template
├── .eslintrc.json                    # ESLint configuration
├── .prettierrc                       # Prettier configuration
├── .gitignore                        # Git ignore rules
├── next.config.ts                    # Next.js configuration
├── tailwind.config.ts                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
├── postcss.config.js                 # PostCSS configuration
├── components.json                   # shadcn/ui configuration
├── package.json                      # Dependencies
└── README.md                         # Project documentation
```

---

## Architecture Decision Notes

### Why This Structure?

1. **Feature-based component organization** (`components/home/`, `components/services/`, etc.) — Makes it easy to find and modify components for specific pages.

2. **Separation of static data from CMS data** — `src/data/` holds content that's versioned with code (services, credentials), while `src/lib/sanity/` handles dynamic CMS content.

3. **Shared components in `components/shared/`** — Common UI pieces reused across pages (WhatsApp button, disclaimer, counters).

4. **shadcn/ui in `components/ui/`** — Standard shadcn/ui placement; these are base primitives customized via `components.json`.

5. **Sanity studio at root level** — Can be deployed separately or embedded as a route. Keeping schemas in `sanity/schemas/` maintains clear separation from the main app.

6. **Hooks directory** — Custom hooks for animations and responsive behavior, keeping component files clean.

7. **Types centralized** — `src/types/index.ts` for shared interfaces; Sanity types in `src/lib/sanity/types.ts`.

---

## Environment Variables

```bash
# .env.example

# === Sanity CMS ===
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_read_token
SANITY_REVALIDATE_SECRET=your_webhook_secret

# === Email (Resend) ===
RESEND_API_KEY=your_resend_key
CONTACT_EMAIL_TO=drskyind@gmail.com

# === Analytics ===
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# === Site ===
NEXT_PUBLIC_SITE_URL=https://breastendocrinecancer.com
```
