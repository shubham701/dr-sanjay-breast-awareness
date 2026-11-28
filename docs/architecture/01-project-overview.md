# 01 — Project Overview & Audit Plan

## 1. Executive Summary

This repository (`dr-sanjay-breast-awareness`, `package.json` v`0.1.0`) is a **bilingual (English / हिन्दी) healthcare information, breast cancer awareness, and surgical oncology clinic web application** for **Dr. Sanjay K. Yadav** (*Breast Cancer, Thyroid & Endocrine Cancer Clinic*, Hathital, Jabalpur, Madhya Pradesh, India).

The application is built as a **Next.js 16.4.6 App Router** full-stack web application using **React 19.3.0**, **TypeScript 5**, **Tailwind CSS 4**, **React Hook Form + Zod**, and **Playwright** for cross-device end-to-end verification.

### Key Architectural Characteristics (Evidence-Based)
- **Primary Pattern**: Hybrid **SSR/SSG-first Component-Based Modular Monolith** powered by Next.js App Router (`src/app/`) with two lightweight serverless-style Route Handlers (`/api/contact`, `/api/reviews`).
- **Database / Persistence**: **NOT IMPLEMENTED.** Clinical services, awareness articles, research publications, credentials, FAQs, podcast episodes, and fallback testimonials are stored as static TypeScript modules in `src/data/`. Language preference (`en` / `hi`) is persisted client-side in `window.localStorage` (`sky-clinic-lang`).
- **Authentication / Patient Portal**: **NOT IMPLEMENTED.** All routes are public.
- **AI / LLM Chatbot**: **NOT IMPLEMENTED.** Patient quick-connect is handled via client-side WhatsApp URL generation (`buildWhatsAppUrl` in `src/lib/schemas.ts`), smart Gmail compose, and the appointment request form.
- **Form Submission Delivery**: `/api/contact` (`src/app/api/contact/route.ts`) currently validates incoming payloads with `appointmentSchema` and returns a generated reference ID (`SKY-<timestamp>`); although `.env.example` declares `RESEND_API_KEY` and `CONTACT_EMAIL_TO`, email dispatch via Resend is **NOT IMPLEMENTED** in `src/app/api/contact/route.ts` yet.
- **Live External Integrations**:
  1. **Google Places Details API** (optional, server-side in `src/app/api/reviews/route.ts`, lines 31–91) with automatic fallback to shuffled offline clinic reviews (`TESTIMONIALS`).
  2. **Google Maps Embed & Directions** (`SITE_CONFIG.location.mapEmbedUrl`, `directionsUrl`).
  3. **YouTube Embed** (`src/components/shared/youtube-embed.tsx`, video ID `LyIqD9mzVDo`).
  4. **WhatsApp (`wa.me`)**, **Gmail Web / `mailto:` / `googlegmail://`**, and **LinkedIn** external handoffs.

---

## 2. Audit Scope & Methodology

This audit was performed strictly as a **read-only reverse-engineering review** of the entire repository:
- All configuration files (`package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `playwright.config.ts`, `.env.example`) were inspected.
- All App Router pages, API routes, providers, layout components, UI primitives, form components, data modules, and E2E tests were analyzed directly from source.
- Production build (`npm run build`), linter (`npm run lint`), and multi-device E2E verification (`npx playwright test --workers=2` across 5 simulated devices, 55 tests) were verified against the running server at `http://localhost:3000/`.
- **No source code, UI, dependencies, or runtime behavior was modified during this documentation pass.**

---

## 3. Documentation Index (`docs/architecture/`)

| File | Scope |
|---|---|
| `01-project-overview.md` | Executive summary, audit scope, and documentation index |
| `02-technology-stack.md` | Verified technology stack inventory, versions, config, and replaceability |
| `03-folder-structure.md` | Complete repository hierarchy, architectural classification, and coupling notes |
| `04-system-architecture.md` | Actual vs. non-implemented patterns, Mermaid architecture diagram, layer rules |
| `05-module-wise-breakdown.md` | Every functional module, missing modules, and module dependency graph |
| `06-application-execution-flow.md` | Exact boot, SSR, hydration, and user-journey sequence diagrams |
| `07-function-and-class-reference.md` | Line-referenced analysis of core functions, hooks, handlers, and types |
| `08-api-and-data-flow.md` | API contracts, storage, validation schemas, and static vs. live data flows |
| `09-code-quality-audit.md` | SOLID, DRY, KISS, React/Next.js standards audit with severity-rated findings |
| `10-scalability-and-maintainability.md` | Code, app, infra, and DB scalability; i18n & AI chatbot readiness |
| `11-security-audit.md` | XSS, CSRF, honeypot, env vars, dependency & healthcare disclaimer audit |
| `12-performance-and-testing.md` | Next.js build output, caching, SEO, Playwright 5-device suite & results |
| `13-complete-mind-map.md` | Full project mind map + all 8 required architectural Mermaid diagrams |
| `14-developer-onboarding-guide.md` | Practical walkthrough for new engineers joining the codebase |
| `15-architecture-review-and-recommendations.md` | 1–10 Scorecard and answers to all 13 principal architectural questions |
