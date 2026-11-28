# 03 — Complete Project Folder Structure & File Classification

## 1. Repository Tree (Excluding `node_modules/`, `.next/`, `.git/`, `playwright-report/`, `test-results/`)

```text
dr-sanjay-breast-awareness/
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── package-lock.json
├── playwright.config.ts
├── README.md
├── tsconfig.json
├── docs/
│   ├── 01-project-requirements.md ... 07-development-roadmap.md
│   └── architecture/ (generated audit blueprint)
├── public/
│   ├── file.svg, globe.svg, next.svg, vercel.svg, window.svg
│   └── images/clinic/ (11 clinic/doctor visual assets)
├── src/
│   ├── app/
│   │   ├── favicon.ico, globals.css, layout.tsx, page.tsx, robots.ts, sitemap.ts
│   │   ├── about/page.tsx
│   │   ├── api/contact/route.ts
│   │   ├── api/reviews/route.ts
│   │   ├── awareness/page.tsx & [slug]/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── faq/page.tsx
│   │   ├── podcast/page.tsx
│   │   ├── prodcast/page.tsx (typo redirect to /podcast)
│   │   ├── research/page.tsx
│   │   └── services/page.tsx & [slug]/page.tsx
│   ├── components/
│   │   ├── awareness/interactive-awareness.tsx
│   │   ├── contact/contact-page-content.tsx
│   │   ├── forms/contact-form.tsx
│   │   ├── home/ (9 homepage section components)
│   │   ├── layout/ (header.tsx, footer.tsx)
│   │   ├── providers/language-provider.tsx
│   │   ├── shared/ (10 cross-page reusable components)
│   │   └── ui/ (badge.tsx, button.tsx, card.tsx, input.tsx)
│   ├── data/ (6 static TypeScript domain datasets)
│   ├── lib/ (constants.ts, schemas.ts, utils.ts)
│   ├── styles/fonts.ts
│   └── types/index.ts
└── tests/
    └── e2e.spec.ts
```

---

## 2. Architectural Classification of Existing Categories

> Categories **Services**, **API clients**, **Hooks** (dedicated folder), **Backend modules** (dedicated folder), and **Database modules** do **NOT** exist as standalone layers; where lightweight equivalents exist (e.g., `useLanguage` in `language-provider.tsx`, `fetch` calls inside components, Route Handlers in `src/app/api/`), they are noted accurately below.

### 1. Application Entry Points
- `src/app/layout.tsx`: Root HTML shell, Google font CSS variables, `LanguageProvider`, `Header`, `<main id="main-content">`, `Footer`, floating `WhatsAppButton`.
- `src/app/page.tsx`: Homepage Server Component composing 9 sections + JSON-LD `MedicalBusiness` structured data.
- `src/app/robots.ts` & `src/app/sitemap.ts`: Crawler rules and dynamic XML sitemap generation.

### 2. Core Application Configuration
- `next.config.ts`: Enables `cacheComponents: true`, `partialPrefetching: true`, AVIF/WebP image formats, and `@tailwindcss/turbopack`.
- `tsconfig.json`: Strict TypeScript (`strict: true`, `@/*` path alias to `./src/*`).
- `eslint.config.mjs`: ESLint 9 flat config extending `eslint-config-next/core-web-vitals` and `typescript`.
- `playwright.config.ts`: 5-device E2E matrix targeting `http://localhost:3000`.
- `.env.example`: Documents `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID`, `RESEND_API_KEY`, `CONTACT_EMAIL_TO`.

### 3. Pages and Routes (`src/app/`)
- **Static / SSG Pages**: `/` (`page.tsx`), `/about/page.tsx`, `/services/page.tsx`, `/awareness/page.tsx`, `/podcast/page.tsx`, `/contact/page.tsx` (renders client `ContactPageContent`).
- **Dynamic SSG Routes**: `/services/[slug]/page.tsx` (4 slugs via `generateStaticParams`), `/awareness/[slug]/page.tsx` (4 slugs via `generateStaticParams`).
- **Client Interactive Pages**: `/research/page.tsx` (search/filter state), `/faq/page.tsx` (category filter + accordion state).
- **Redirect Route**: `/prodcast/page.tsx` (`redirect("/podcast")` handles common typo).
- **API Route Handlers**: `/api/contact/route.ts` (`POST`), `/api/reviews/route.ts` (`GET`).

### 4. UI Components (`src/components/ui/`)
- `badge.tsx`, `button.tsx`, `card.tsx`, `input.tsx` (`Input` & `Textarea`): Design-system primitives with accessible focus rings and `cva` variants.

### 5. Reusable & Feature Components (`src/components/`)
- `shared/`: `awareness-ribbon.tsx`, `language-toggle.tsx`, `medical-disclaimer.tsx`, `reveal.tsx`, `section-container.tsx`, `section-header.tsx`, `verification-note.tsx`, `whatsapp-button.tsx`, `youtube-embed.tsx`.
- `forms/contact-form.tsx`: Bilingual appointment form with React Hook Form + Zod + digit/letter input sanitizers.
- `contact/contact-page-content.tsx`: Bilingual `/contact` view wrapper.
- `awareness/interactive-awareness.tsx`: Interactive 3-step self-exam guide + Myth vs. Fact cards.
- `home/`: `hero.tsx`, `trust-indicators.tsx`, `specializations.tsx`, `awareness-spotlight.tsx`, `about-preview.tsx`, `testimonials-carousel.tsx`, `podcast-spotlight.tsx`, `research-highlights.tsx`, `contact-cta.tsx`.

### 6. Layout Components (`src/components/layout/`)
- `header.tsx` (303 lines): Sticky utility bar, primary nav with hover/click dropdowns, `LanguageToggle`, appointment CTA, mobile drawer.
- `footer.tsx` (197 lines): 4-column clinic footer + `MedicalDisclaimer`.

### 7. Business Logic & Validation (`src/lib/`)
- `schemas.ts` (322 lines): Centralized Zod schema builders (`createAppointmentSchema`, `createWhatsappQuickSchema`), custom real-phone & phishing/HTML checks, input sanitizers (`filterNameDigits`, `filterPhoneInput`), bilingual validation messages, and `buildWhatsAppUrl`.
- `utils.ts` (6 lines): `cn()` Tailwind class-merging helper.

### 8. State Management & Custom Hook (`src/components/providers/`)
- `language-provider.tsx` (66 lines): `LanguageProvider` + `useLanguage()` hook backed by `React.useSyncExternalStore`, `localStorage` (`sky-clinic-lang`), and `sky-lang-change` DOM custom event.

### 9. Constants & Static Data (`src/lib/constants.ts`, `src/data/`)
- `src/lib/constants.ts`: `SITE_CONFIG` (clinic address, phone, WhatsApp URL, emails, Maps URLs, social links, verified quotes).
- `src/data/`: `awareness.ts`, `credentials.ts`, `navigation.ts`, `publications.ts`, `services.ts`, `testimonials.ts` (testimonials, podcast episodes, FAQs).

### 10. Data Models & Types (`src/types/index.ts`, `src/app/api/reviews/route.ts`)
- `src/types/index.ts`: Domain interfaces (`NavItem`, `Credential`, `Procedure`, `ServiceCategory`, `AwarenessArticle`, `Publication`, `Testimonial`, `FAQItem`, `PodcastEpisode`).
- `src/app/api/reviews/route.ts`: Exports `PublicReview` interface (note: `testimonials-carousel.tsx` imports this type from the API route file!).

### 11. Styles, Assets, and Tests
- `src/styles/fonts.ts` & `src/app/globals.css`: Font definitions and Tailwind v4 `@theme inline` tokens + reduced-motion accessibility rules.
- `public/images/clinic/`: 11 verified doctor/clinic/specialty images (plus 5 unused default Next.js starter SVGs in `public/*.svg`).
- `tests/e2e.spec.ts`: 11 E2E test cases run across 5 device profiles (55 total test executions).

---

## 3. Coupling, Duplication & File Size Observations
- **Clean Separation**: Validation logic is well-centralized in `src/lib/schemas.ts`, and domain content is cleanly separated from presentation in `src/data/`.
- **Minor Coupling Leak**: `src/components/home/testimonials-carousel.tsx` (line 6) imports `type { PublicReview }` directly from `@/app/api/reviews/route`, coupling a UI component to an API Route file. Moving `PublicReview` to `src/types/index.ts` would decouple this cleanly.
- **Minor Duplication**: `ContactForm` (`src/components/forms/contact-form.tsx`) and `WhatsAppButton` (`src/components/shared/whatsapp-button.tsx`) duplicate the `onChange` digit/char-blocking state pattern (`nameDigitNotice` + `phoneCharNotice` + `useEffect` re-trigger).
- **Oversized Files**: None are critically oversized, though `header.tsx` (303 lines), `contact-form.tsx` (395 lines), and `schemas.ts` (322 lines) are the largest modules.
