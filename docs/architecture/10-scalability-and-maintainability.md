# 10 — Loose Coupling, Scalability & Maintainability Assessment

## 1. Architectural Coupling & Cohesion
- **Coupling**: **Moderate-to-Low**. UI components are cleanly decoupled from each other, sharing only `LanguageProvider`, `SITE_CONFIG`, `src/lib/schemas.ts`, and `src/components/ui/*`. The main coupling exception is `testimonials-carousel.tsx` importing `PublicReview` from `src/app/api/reviews/route.ts`.
- **Cohesion**: High in `src/lib/schemas.ts`, `src/components/home/*`, and `src/app/services/[slug]`. Lower in `src/data/testimonials.ts` (3 unrelated domains) and `whatsapp-button.tsx` (dock + Gmail + modal).
- **Business Logic vs. UI Separation**: Validation/sanitization logic is cleanly extracted to `src/lib/schemas.ts`, while `ContactForm` and `WhatsAppButton` retain only UI event wiring.

---

## 2. Multi-Dimensional Scalability Analysis

| Dimension | Current Capability | Bottlenecks & What Is Required to Scale |
|---|---|---|
| **Code-Level Scalability** | Adding a new service or awareness article only requires appending an object to `src/data/services.ts` or `src/data/awareness.ts`; `generateStaticParams` and `sitemap.ts` auto-generate routes. | `Header` (`HI_NAV_LABELS`) and `Specializations` (`HI_SERVICE_SHORT`) use inline lookup maps instead of a centralized i18n dictionary. |
| **Application-Level Scalability** | Supports 16 routes and 2 stateless API routes cleanly. Multiple developers can work independently on `home/`, `awareness/`, `services/`, and `research/` modules. | Adding **more languages** cleanly requires migrating inline `isHi ? ... : ...` ternaries into structured locale dictionaries (`src/locales/en.ts`, `hi.ts`, etc.). |
| **Infrastructure-Level Scalability** | Static pages (`26/26` built) can scale horizontally behind a CDN (Vercel / Cloudflare / Nginx) with near-zero origin load. | Local `next start` runs as a single Node.js process; `/api/reviews` calls Google Places on every request (`cache: "no-store"`) without server-side TTL caching, which would hit Google Places rate/billing limits under high traffic. |
| **Database-Level Scalability** | **Not Applicable (No DB).** | Adding multi-doctor schedules, patient portals, authentication, or appointment history requires introducing PostgreSQL/Supabase + ORM (Prisma/Drizzle), Auth (NextAuth/Clerk), and a Service/Repository layer. |

---

## 3. Feature Extensibility Check
- **Can a real backend & database be integrated?** Yes — `src/app/api/contact/route.ts` already parses and validates via `appointmentSchema`; a DB repository call and email service can be plugged directly into `POST /api/contact` without changing frontend contracts.
- **Can an AI-powered multilingual chatbot be integrated cleanly?** Yes — a dedicated `ChatWidget` client component can mount beside `WhatsAppButton` in `RootLayout`, consuming `useLanguage()` and calling a new `POST /api/chat` Route Handler (with strict medical disclaimers, rate limiting, and non-diagnostic guardrails).
- **Can more doctors/clinics be added?** Moderately — currently `SITE_CONFIG` (`src/lib/constants.ts`) hardcodes a single doctor and single clinic; multi-doctor support would require refactoring `SITE_CONFIG` into a `DOCTORS[]` and `CLINICS[]` array.
