# 05 — Complete Module-Wise Breakdown

## 1. Module Inventory (Discovered vs. Missing)

| Module | Status | UI Entry Point / Routes | Primary Files |
|---|---|---|---|
| **Home** | **Implemented** | `/` (`src/app/page.tsx`) | `src/components/home/*` (9 section components) |
| **Doctor Profile & About Surgeon** | **Implemented** | `/about`, Home `AboutPreview` | `src/app/about/page.tsx`, `src/data/credentials.ts` |
| **Breast Cancer Awareness (Signs, Screening, Myths)** | **Implemented** | `/awareness`, `/awareness/[slug]`, Home `AwarenessSpotlight` | `src/app/awareness/**`, `src/components/awareness/interactive-awareness.tsx`, `src/data/awareness.ts` |
| **Breast, Thyroid & Endocrine Surgery Services** | **Implemented** | `/services`, `/services/[slug]`, Home `Specializations` | `src/app/services/**`, `src/components/home/specializations.tsx`, `src/data/services.ts` |
| **Publications, MIBS Consensus & IAESCON 2026** | **Implemented** | `/research`, Home `ResearchHighlights` | `src/app/research/page.tsx`, `src/data/publications.ts` |
| **P.I.N.K. Podcast** | **Implemented** | `/podcast`, `/prodcast` redirect, Home `PodcastSpotlight` | `src/app/podcast/page.tsx`, `src/components/shared/youtube-embed.tsx`, `src/data/testimonials.ts` |
| **Patient Testimonials & Live Reviews** | **Implemented** | Home `TestimonialsCarousel`, `/api/reviews` | `src/components/home/testimonials-carousel.tsx`, `src/app/api/reviews/route.ts` |
| **Patient FAQs** | **Implemented** | `/faq` | `src/app/faq/page.tsx`, `src/data/testimonials.ts` |
| **Contact, Appointment & Clinic Location** | **Implemented** (Email dispatch missing) | `/contact`, Home `ContactCTA`, `/api/contact` | `src/components/contact/contact-page-content.tsx`, `src/components/forms/contact-form.tsx`, `src/app/api/contact/route.ts` |
| **Quick Connect Dock (Gmail, LinkedIn, WhatsApp)** | **Implemented** | Global layout (`RootLayout`) | `src/components/shared/whatsapp-button.tsx`, `src/lib/schemas.ts` |
| **Hindi / English Bilingual Support** | **Partially Implemented** | Header `LanguageToggle` | `src/components/providers/language-provider.tsx`, `header.tsx`, `home/*`, `contact/*`, `whatsapp-button.tsx` |
| **AI Chatbot** | **NOT IMPLEMENTED** | — | — |
| **Authentication / Patient Portal** | **NOT IMPLEMENTED** | — | — |
| **Database / Appointment Persistence** | **NOT IMPLEMENTED** | — | — |

---

## 2. Detailed Breakdown of Core Modules

### A. Language / Localization Module
- **Purpose**: Provide instant, persisted English (`en`) / Hindi (`hi`) switching without route reloads.
- **Files**: `src/components/providers/language-provider.tsx`, `src/components/shared/language-toggle.tsx`.
- **Hook & State**: `useLanguage()` returns `{ lang, setLang, toggleLang }` backed by `React.useSyncExternalStore` listening to `storage` and custom `sky-lang-change` events on `window.localStorage["sky-clinic-lang"]`.
- **Dependents**: `Header`, `Hero`, `TrustIndicators`, `Specializations`, `AwarenessSpotlight`, `AboutPreview`, `TestimonialsCarousel`, `PodcastSpotlight`, `ResearchHighlights`, `ContactCTA`, `InteractiveAwareness`, `ContactForm`, `ContactPageContent`, `WhatsAppButton`.

### B. Contact, Appointment & Validation Module
- **Purpose**: Capture validated appointment requests, enforce anti-fake/anti-phishing rules, and offer one-click WhatsApp handoff.
- **UI Entry**: `/contact` (`ContactPageContent` -> `ContactForm`) and Home `ContactCTA` (`<ContactForm compact />`).
- **Validation & Business Logic**: `src/lib/schemas.ts` (`createAppointmentSchema`, `filterNameDigits`, `filterPhoneInput`, `isValidRealPhone`, `hasSuspiciousLinkOrHtml`, `buildWhatsAppUrl`).
- **API Dependency**: `POST /api/contact` (`src/app/api/contact/route.ts`) re-validates via `appointmentSchema.safeParse(body)`.
- **Error Handling**: Inline RHF `onChange` errors (suppressed when field is empty before submit), blocked-character notices, `serverError` banner on non-2xx/network failure.
- **Tests**: Covered in `tests/e2e.spec.ts` (client validation, Hindi localization, submission, and server `400` check).

### C. Quick Connect Dock & WhatsApp Pre-Connect Module
- **Purpose**: Persistent right-side floating access to Gmail (platform-aware iOS `googlegmail://`, Android `mailto:`, Desktop Gmail Web), LinkedIn, and validated WhatsApp modal.
- **Files**: `src/components/shared/whatsapp-button.tsx` (rendered globally in `RootLayout`).
- **Dependencies**: `createWhatsappQuickSchema(lang)`, `filterNameDigits`, `filterPhoneInput`, `buildWhatsAppUrl`, `useLanguage()`.

### D. Reviews & Testimonials Module
- **Purpose**: Display verified patient/fellow feedback, prioritizing live 4+ star Google Reviews when configured, with automatic shuffled offline fallback.
- **Files**: `src/components/home/testimonials-carousel.tsx`, `src/app/api/reviews/route.ts`, `src/data/testimonials.ts`.
- **State**: `reviews`, `sourceMode` (`"online-live" | "offline-shuffled"`), `index`.
- **Error Handling**: 4-second `AbortController` timeout on Google Places API; silent fallback to `TESTIMONIALS` if fetch fails.

### E. Clinical Services, Awareness, Research, Podcast & FAQ Modules
- **Services**: Static SSG catalog (`src/data/services.ts` -> `/services`, `/services/[slug]`) + interactive homepage `Specializations` tab widget.
- **Awareness**: Static SSG articles (`src/data/awareness.ts` -> `/awareness`, `/awareness/[slug]`) + interactive 3-step self-exam & Myth vs. Fact widget (`interactive-awareness.tsx`).
- **Research**: Client-side search & category filter over `PUBLICATIONS` and `ACADEMIC_INITIATIVES` (MIBS Consensus, IAESCON 2026, Global Surgery) in `src/app/research/page.tsx`.
- **Podcast**: Featured YouTube embed (`LyIqD9mzVDo`) + episode topics (`PODCAST_EPISODES`), with `/prodcast` typo redirect.
- **FAQ**: Client-side category filter & accordion over `FAQ_ITEMS` in `src/app/faq/page.tsx`.

---

## 3. Module Dependency Diagram

```mermaid
flowchart LR
  Layout["RootLayout"] --> Header["Header + LanguageToggle"]
  Layout --> Footer["Footer + MedicalDisclaimer"]
  Layout --> QuickDock["WhatsAppButton (Quick Dock)"]
  Layout --> Lang["LanguageProvider"]

  Home["HomePage"] --> HomeMods["Home Sections (9 modules)"]
  HomeMods --> Lang
  HomeMods --> Data["src/data/*"]
  HomeMods --> ReviewsAPI["/api/reviews"]
  HomeMods --> ContactForm["ContactForm"]

  ContactPage["ContactPage"] --> ContactForm
  ContactForm --> Schemas["src/lib/schemas.ts"]
  ContactForm --> ContactAPI["/api/contact"]
  QuickDock --> Schemas
  ContactAPI --> Schemas
  ReviewsAPI --> Data

  Services["Services Pages"] --> Data
  Awareness["Awareness Pages"] --> Data
  Research["ResearchPage"] --> Data
  FAQ["FAQPage"] --> Data
  Podcast["PodcastPage"] --> Data
```

- **Independent Modules**: `Services`, `Awareness` articles, `About`, `Podcast`, `Research`, and `FAQ` are highly independent and read only from `src/data/`, `src/lib/constants.ts`, and `shared/` UI helpers.
- **Shared Core Dependencies**: `LanguageProvider` (`useLanguage`), `src/lib/schemas.ts`, and `src/lib/constants.ts` (`SITE_CONFIG`) are the three central hubs depended upon across modules.
