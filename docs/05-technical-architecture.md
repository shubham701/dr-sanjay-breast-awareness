# Technical Architecture
## Dr. Sanjay K. Yadav — Premium Healthcare Website

> **Document Version:** 1.0  
> **Date:** November 28, 2026

---

## 1. Architecture Overview

```mermaid
flowchart TD
    subgraph Client["Client Layer"]
        Browser["Browser (Desktop/Mobile)"]
    end

    subgraph Edge["Edge Layer (Vercel)"]
        CDN["Vercel CDN / Edge Network"]
        MW["Middleware (redirects, headers)"]
    end

    subgraph App["Application Layer (Next.js 15)"]
        RSC["React Server Components"]
        RCC["React Client Components"]
        API["API Routes (Serverless)"]
        ISR["ISR / Static Pages"]
    end

    subgraph CMS["Content Layer"]
        Sanity["Sanity CMS"]
        SanityAPI["Sanity Content Lake API"]
        SanityCDN["Sanity Image CDN"]
    end

    subgraph Services["External Services"]
        Email["Resend (Email)"]
        GA["Google Analytics 4"]
        Maps["Google Maps Embed"]
    end

    Browser --> CDN
    CDN --> MW
    MW --> RSC
    MW --> RCC
    MW --> ISR
    RSC --> SanityAPI
    ISR --> SanityAPI
    API --> Email
    Browser --> GA
    Browser --> Maps
    SanityAPI --> SanityCDN
    Sanity --> SanityAPI
```

---

## 2. Rendering Strategy

Each page type uses the optimal rendering approach:

| Page | Strategy | Revalidation | Reasoning |
|------|----------|-------------|-----------|
| **Homepage** | **SSG + ISR** | 3600s (1hr) | Content changes infrequently; ISR for CMS sections |
| **About** | **SSG** | On deploy | Static profile, rarely changes |
| **Services (each)** | **SSG** | On deploy | Medical content, requires code review |
| **Awareness (each)** | **SSG + ISR** | 86400s (24hr) | CMS-managed, educational content |
| **Research** | **SSG + ISR** | 3600s (1hr) | Publications added periodically |
| **Podcast** | **SSG + ISR** | 3600s (1hr) | New episodes added regularly |
| **Testimonials** | **SSG + ISR** | 3600s (1hr) | New testimonials from CMS |
| **Gallery** | **SSG + ISR** | 3600s (1hr) | Photos added from CMS |
| **Blog** | **SSG + ISR** | 1800s (30min) | Frequently updated via CMS |
| **Contact** | **SSG** | On deploy | Static form, server action for submission |
| **FAQ** | **SSG + ISR** | 86400s (24hr) | Occasionally updated |

---

## 3. Data Flow Architecture

### 3.1 Content Data Flow

```mermaid
sequenceDiagram
    participant Editor as Dr. Yadav / Admin
    participant Studio as Sanity Studio
    participant Lake as Content Lake
    participant Next as Next.js (Build/ISR)
    participant CDN as Vercel CDN
    participant User as Website Visitor

    Editor->>Studio: Create/Edit content
    Studio->>Lake: Save to Content Lake
    Lake-->>Next: Webhook triggers revalidation
    Next->>Lake: GROQ query for content
    Lake-->>Next: Return structured data
    Next->>CDN: Generate/update static page
    User->>CDN: Request page
    CDN-->>User: Serve cached page
```

### 3.2 Form Submission Flow

```mermaid
sequenceDiagram
    participant User as Patient
    participant Form as Contact Form (Client)
    participant API as API Route (Server)
    participant Val as Zod Validation
    participant Email as Resend
    participant Doctor as Dr. Yadav Email

    User->>Form: Fill form & submit
    Form->>Form: Client-side Zod validation
    Form->>API: POST /api/contact
    API->>Val: Server-side Zod validation
    Val-->>API: Validation result
    alt Valid
        API->>Email: Send notification email
        Email->>Doctor: Appointment request email
        API-->>Form: 200 Success
        Form-->>User: "Thank you" toast
    else Invalid
        API-->>Form: 400 Validation errors
        Form-->>User: Show field errors
    end
```

---

## 4. Component Architecture

### 4.1 Component Hierarchy

```
App Layout
├── Header (Client Component)
│   ├── Logo
│   ├── DesktopNav
│   │   ├── NavLink
│   │   └── MegaMenu (Services)
│   ├── MobileMenu (Sheet)
│   └── CTAButton
│
├── Page Content (Server Component)
│   ├── Hero
│   ├── SectionContainer
│   │   ├── SectionHeader
│   │   └── SectionContent
│   ├── ServiceCard
│   ├── TestimonialCarousel (Client)
│   ├── StatsCounter (Client)
│   ├── AwarenessSpotlight
│   ├── PodcastPlayer (Client)
│   ├── PublicationCard
│   ├── ContactForm (Client)
│   └── GoogleMap
│
├── Footer (Server Component)
│   ├── FooterNav
│   ├── SocialLinks
│   └── Disclaimer
│
└── Floating Elements (Client)
    ├── WhatsAppButton
    ├── BackToTop
    └── MobileAppointmentCTA
```

### 4.2 Server vs. Client Components

| Component Type | Rendering | Reasoning |
|---------------|-----------|-----------|
| **Layout, Header (shell), Footer** | Server | Static, no interactivity needed in HTML |
| **Navigation interactions** | Client | Hover menus, mobile drawer require JS |
| **Hero section** | Server | Critical path content, SEO-important |
| **Service cards (static)** | Server | Content-only, no interactivity |
| **Stats counter** | Client | Animation requires client-side JS |
| **Testimonial carousel** | Client | Swipe/auto-play interaction |
| **Contact form** | Client | Form state management |
| **Podcast player** | Client | Audio playback |
| **WhatsApp button** | Client | Click handler |
| **Image gallery** | Client | Lightbox interaction |
| **FAQ accordion** | Client | Expand/collapse interaction |
| **Blog list** | Server | Static content listing |

---

## 5. Sanity CMS Schema Architecture

### 5.1 Document Types

```typescript
// Sanity Schema Overview

// === Singleton Documents ===
siteSettings: {
  title, description, logo, socialLinks, contactInfo, clinicHours
}

// === Content Documents ===
blogPost: {
  title, slug, excerpt, body (portable text), author, 
  category, tags, featuredImage, publishedAt, seo
}

testimonial: {
  patientName, patientInitials, quote, rating, 
  date, isVerified, consentObtained
}

publication: {
  title, journal, year, volume, pages, doi, 
  authors, abstract, category, pdfUrl
}

podcastEpisode: {
  title, episodeNumber, description, audioUrl,
  duration, publishedAt, coverImage, transcript
}

galleryImage: {
  image, caption, category, event, date
}

faqItem: {
  question, answer (portable text), category, order
}

awarenessArticle: {
  title, slug, body (portable text), category,
  featuredImage, seo, relatedArticles
}
```

### 5.2 Content Relationships

```mermaid
erDiagram
    BLOG_POST ||--o{ TAG : has
    BLOG_POST }o--|| CATEGORY : belongs_to
    BLOG_POST ||--o| SEO : has
    
    PUBLICATION }o--|| PUB_CATEGORY : belongs_to
    
    FAQ_ITEM }o--|| FAQ_CATEGORY : belongs_to
    
    GALLERY_IMAGE }o--|| GALLERY_CATEGORY : belongs_to
    
    AWARENESS_ARTICLE ||--o| SEO : has
    AWARENESS_ARTICLE }o--|| AWARENESS_CATEGORY : belongs_to
    
    PODCAST_EPISODE ||--o| TRANSCRIPT : has
```

---

## 6. SEO Architecture

### 6.1 Technical SEO

| Feature | Implementation |
|---------|----------------|
| **Meta tags** | Next.js Metadata API per page |
| **Open Graph** | Dynamic OG images per page |
| **Structured Data** | JSON-LD for: MedicalBusiness, Physician, FAQPage, Article, BreadcrumbList |
| **Sitemap** | Auto-generated `sitemap.xml` via Next.js |
| **Robots** | `robots.txt` with Vercel |
| **Canonical URLs** | Per-page canonical tags |
| **Breadcrumbs** | Visible + structured data |
| **Alt text** | Required on all images |
| **Heading hierarchy** | Enforced H1 → H6 structure |

### 6.2 Structured Data Examples

**MedicalBusiness (Homepage):**
```json
{
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "name": "Dr. Sanjay K. Yadav - Breast Cancer, Thyroid & Endocrine Cancer Clinic",
  "medicalSpecialty": ["Oncology", "Surgery"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Hathital",
    "addressLocality": "Jabalpur",
    "addressRegion": "Madhya Pradesh",
    "postalCode": "482002",
    "addressCountry": "IN"
  },
  "telephone": "+91-8127095090",
  "openingHoursSpecification": { ... }
}
```

**Physician (About):**
```json
{
  "@context": "https://schema.org",
  "@type": "Physician",
  "name": "Dr. Sanjay K. Yadav",
  "medicalSpecialty": "Surgical Oncology",
  "qualification": ["MBBS", "MS", "MCh", "FACS", "FRCS Glasgow"],
  "affiliation": {
    "@type": "Hospital",
    "name": "NSCB Government Medical College, Jabalpur"
  }
}
```

### 6.3 Target Keywords

| Priority | Keywords |
|----------|----------|
| **Primary** | breast cancer surgeon Jabalpur, breast cancer treatment Jabalpur, oncoplastic surgery Jabalpur |
| **Secondary** | thyroid surgeon Jabalpur, endocrine surgeon MP, scarless thyroid surgery |
| **Long-tail** | best breast cancer doctor in Jabalpur, breast conservation surgery central India |
| **Awareness** | breast cancer self-examination, breast cancer symptoms, breast cancer staging |
| **Academic** | Dr. Sanjay K. Yadav publications, MIBS consensus India |

---

## 7. Security Architecture

| Concern | Mitigation |
|---------|------------|
| **XSS** | React auto-escapes, CSP headers |
| **CSRF** | Server Actions with built-in CSRF protection |
| **Input Injection** | Zod validation on all form inputs |
| **Rate Limiting** | Vercel edge rate limiting on API routes |
| **Email Injection** | Sanitize email fields server-side |
| **Content Security** | CSP headers via `next.config.js` |
| **HTTPS** | Enforced by Vercel |
| **Headers** | X-Frame-Options, X-Content-Type-Options, Referrer-Policy |

### Security Headers Configuration
```typescript
// next.config.ts headers
{
  'X-DNS-Prefetch-Control': 'on',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'X-Frame-Options': 'SAMEORIGIN',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
}
```

---

## 8. Monitoring & Analytics

| Tool | Purpose |
|------|---------|
| **Vercel Analytics** | Core Web Vitals, page performance |
| **Google Analytics 4** | Traffic, user behavior, conversions |
| **Google Search Console** | Search visibility, indexing status |
| **Vercel Logs** | Serverless function errors |
| **Sentry** (Phase 2) | Error tracking and alerting |

### Key Events to Track (GA4)

| Event | Trigger |
|-------|---------|
| `appointment_request` | Form submission |
| `whatsapp_click` | WhatsApp button clicked |
| `phone_call_click` | Phone number clicked |
| `service_page_view` | Service page visited |
| `podcast_play` | Podcast episode played |
| `publication_view` | Publication link clicked |
| `awareness_article_read` | Awareness article scrolled > 75% |
