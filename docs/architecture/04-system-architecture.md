# 04 — System Architecture Identification

## 1. Architectural Pattern Assessment

| Pattern | Actually Implemented? | Source Code Evidence & Explanation |
|---|---|---|
| **Component-Based Architecture** | **YES (Primary)** | All UI is decomposed into small functional React components (`ui/`, `shared/`, `layout/`, `home/`, `awareness/`, `forms/`, `contact/`) composed by App Router pages. |
| **Modular Monolith (Next.js App Router)** | **YES (Primary)** | Single deployable repository containing pages, client state, static domain data, validation library, and two API Route Handlers (`/api/contact`, `/api/reviews`) sharing `src/lib/schemas.ts` and `src/data/`. |
| **Layered Separation (Lightweight)** | **PARTIAL** | Presentation (`components/`) and Static Data (`src/data/`) + Shared Validation (`src/lib/schemas.ts`) are separated, **but** there is no dedicated Service Layer or Repository/DAL; components call `fetch("/api/...")` directly. |
| **Feature-Based Architecture** | **PARTIAL** | `components/home/`, `components/awareness/`, and `components/contact/` group UI by domain feature, while `src/data/`, `src/types/`, and `src/lib/` are grouped by technical role. |
| **Serverless Route Handlers** | **PARTIAL** | `src/app/api/contact/route.ts` and `src/app/api/reviews/route.ts` are stateless HTTP route handlers suitable for serverless deployment. |
| **MVC / MVVM** | **NO** | No Controllers, Models with persistence, or ViewModels exist. |
| **Clean / Hexagonal Architecture** | **NO** | No domain entities with use-cases, ports, or dependency-inverted repository adapters exist. |
| **Microservices** | **NO** | Single Next.js process (`next start`) serves everything. |

---

## 2. Actual System Architecture Diagram

```mermaid
flowchart TB
  User["Patient / Visitor Browser (Desktop, Tablet, Mobile)"]

  subgraph NextApp["Next.js 16.4.6 Modular Monolith (App Router)"]
    direction TB

    subgraph Presentation["Presentation Layer (React 19 + Tailwind CSS 4)"]
      RootLayout["RootLayout (src/app/layout.tsx)\nHeader + Footer + WhatsAppButton"]
      Pages["App Router Pages (src/app/*/page.tsx)\nStatic SSG + Dynamic [slug] + Client Pages"]
      ClientWidgets["Interactive Client Components\nContactForm, Hero, Specializations,\nTestimonialsCarousel, InteractiveAwareness"]
      LangCtx["LanguageProvider + useLanguage()\n(localStorage: sky-clinic-lang)"]
    end

    subgraph SharedLib["Shared Validation & Domain Layer"]
      Schemas["src/lib/schemas.ts\n(Zod schemas, sanitizers, i18n errors, WhatsApp URL)"]
      Constants["src/lib/constants.ts\n(SITE_CONFIG)"]
      StaticData["src/data/*.ts\n(services, awareness, credentials,\npublications, testimonials, navigation)"]
      Types["src/types/index.ts"]
    end

    subgraph APILayer["API Route Handlers (src/app/api/)"]
      ContactAPI["POST /api/contact\n(Zod validation + SKY-* ref ID)"]
      ReviewsAPI["GET /api/reviews\n(Google Places fetch + offline fallback)"]
    end
  end

  subgraph External["External Services & Outbound Channels"]
    GooglePlaces["Google Places Details API\n(Optional: GOOGLE_PLACES_API_KEY)"]
    GoogleMaps["Google Maps Embed & Directions"]
    YouTube["YouTube Embed (LyIqD9mzVDo)"]
    Outreach["WhatsApp (wa.me), Gmail/mailto, LinkedIn"]
  end

  subgraph MissingLayers["Not Implemented Layers"]
    DB["Database / ORM (NONE)"]
    Auth["Auth / Patient Portal (NONE)"]
    EmailSvc["Resend Email Dispatch (Env vars unused)"]
    AIChat["AI / LLM Chatbot (NONE)"]
  end

  User -->|HTTP/SSR/RSC| RootLayout
  RootLayout --> Pages
  Pages --> ClientWidgets
  RootLayout --> LangCtx
  ClientWidgets --> LangCtx
  ClientWidgets --> Schemas
  ClientWidgets --> StaticData
  Pages --> StaticData
  Pages --> Constants
  ClientWidgets -->|fetch POST /api/contact| ContactAPI
  ClientWidgets -->|fetch GET /api/reviews| ReviewsAPI
  ContactAPI --> Schemas
  ReviewsAPI --> StaticData
  ReviewsAPI -->|HTTPS when configured| GooglePlaces
  ClientWidgets -->|iframe / links| GoogleMaps
  ClientWidgets -->|iframe| YouTube
  ClientWidgets -->|window.open / href| Outreach
```

---

## 3. Architectural Strengths & Limitations

### Benefits
- **Zero-Database Simplicity & High Reliability**: Static clinical content compiles into optimized server/static HTML (`26/26` routes generated in `next build`), eliminating database latency and downtime for patient education pages.
- **Single Source of Truth for Validation**: Both client forms and `/api/contact` validate against `src/lib/schemas.ts`.
- **Resilient External Integration**: `/api/reviews` gracefully degrades from live Google Places reviews to Fisher–Yates shuffled offline clinic reviews with a 4-second `AbortController` timeout.

### Limitations & Architectural Violations
- **Missing Email Delivery Implementation**: `.env.example` documents `RESEND_API_KEY` and `CONTACT_EMAIL_TO`, but `src/app/api/contact/route.ts` does not send emails or persist submissions anywhere.
- **Component-to-API Type Coupling**: `src/components/home/testimonials-carousel.tsx` imports `PublicReview` from `src/app/api/reviews/route.ts` instead of `src/types/index.ts`.
- **Partial Bilingual Coverage**: Homepage, Header, Contact page/form, Interactive Awareness, and WhatsApp modal support `en`/`hi`, whereas `Footer`, `/about`, `/services`, `/awareness/[slug]`, `/research`, `/podcast`, and `/faq` remain English-only.
