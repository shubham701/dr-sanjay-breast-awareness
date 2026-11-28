# 13 — Complete Mind Map & Architecture Diagrams

## 1. Project Mind Map

```text
DR-SANJAY-BREAST-AWARENESS (Next.js 16.4.6)
  |
  |-- Technology Stack: Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, RHF + Zod 4, Framer Motion, Lucide, Playwright
  |-- Architecture: Hybrid SSG/SSR Component-Based Modular Monolith (No DB, No Auth, No AI Chatbot)
  |-- Frontend
  |     |-- Pages: /, /about, /services, /services/[slug], /awareness, /awareness/[slug], /research, /podcast (/prodcast), /faq, /contact
  |     |-- Components: layout (Header, Footer), home (9 sections), forms (ContactForm), shared (10), ui (4), awareness, contact
  |     |-- Hook / State: useLanguage() + LanguageProvider (useSyncExternalStore + localStorage "sky-clinic-lang")
  |     |-- Logic / Data: src/lib/schemas.ts, src/lib/constants.ts, src/data/*.ts
  |-- Backend (Route Handlers): POST /api/contact (Zod), GET /api/reviews (Google Places + offline shuffle)
  |-- Integrations: Google Places API (opt), Google Maps, YouTube (LyIqD9mzVDo), WhatsApp (wa.me), Gmail, LinkedIn
  |-- Security: Client+Server Zod, phone/name sanitizers, honeypot, rel="noopener noreferrer", MedicalDisclaimer (No rate-limit/CSP)
  |-- Testing: Playwright 5-device E2E suite (55 tests passing), ESLint 9, Next TypeScript build (No unit tests / CI)
  |-- Deployment: Local `next start` (:3000), GitHub `main` (No Dockerfile / CI/CD yet)
```

---

## 2. Application Startup & Request-to-Response Flow

```mermaid
flowchart LR
  Build["next build (SSG 26 routes)"] --> Start["next start (:3000)"]
  Start --> Req["Browser GET /"]
  Req --> Layout["RootLayout + LanguageProvider"]
  Layout --> Page["HomePage (SSR HTML + JSON-LD)"]
  Page --> Hydrate["React 19 Hydration + localStorage sync"]
  Hydrate --> Reviews["useEffect -> GET /api/reviews"]
```

## 3. Component Dependency & Deployment Diagrams

```mermaid
flowchart TB
  subgraph Browser["Client Browser"]
    Header["Header + LanguageToggle"]
    Pages["Pages & Home Sections"]
    Forms["ContactForm & WhatsAppButton"]
  end
  subgraph Server["Next.js Node Server (:3000)"]
    SSR["Prerendered HTML / RSC"]
    API["/api/contact & /api/reviews"]
  end
  subgraph Ext["External Services"]
    GP["Google Places API"]
    WA["WhatsApp / Gmail / Maps / YouTube"]
  end
  Header & Pages --> SSR
  Forms -->|POST| API
  Pages -->|GET| API
  API --> GP
  Forms --> WA
```
