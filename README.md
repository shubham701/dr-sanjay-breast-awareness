# Dr. Sanjay K. Yadav — Breast Cancer Awareness & Surgical Oncology Platform

A modern, responsive, bilingual (**English / हिन्दी**) healthcare and breast cancer awareness web platform for **Dr. Sanjay K. Yadav** (MBBS, MS, MCh SGPGIMS, FACS, FSSO, FRCS Glasgow, STT Johns Hopkins) — *Breast Cancer, Thyroid & Endocrine Cancer Clinic*, Jabalpur, Madhya Pradesh.

---

## Key Features

- **Doctor Profile & Verified Credentials**: Dedicated `/about` page and Homepage **Meet Our Expert** section showcasing academic fellowships, NSCBMC Jabalpur faculty role, career timeline, and professional affiliations (ASI, ASCO, IAES, UICC).
- **Clinical Services & Procedures**: Detailed guides across 4 surgical oncology specialties (`/services/breast-cancer`, `/services/thyroid`, `/services/parathyroid`, `/services/endocrine`) with an interactive specialty explorer on the homepage.
- **Breast Cancer Awareness Hub (`/awareness`)**:
  - Interactive **3-Step Monthly Breast Self-Awareness Guide** (Mirror Check, Lying Down Exam, In-Shower Check).
  - Interactive **Common Myths vs. Medical Facts** reveal cards.
  - Patient-friendly educational articles (`/awareness/what-is-breast-cancer`, `/awareness/early-detection`, `/awareness/treatment-options`, `/awareness/myths-and-facts`).
- **P.I.N.K. Podcast (`/podcast`)**: Embedded YouTube video player (`LyIqD9mzVDo`) with direct YouTube fallback and `/prodcast` redirect support.
- **Research & Consensus Portfolio (`/research`)**: Searchable, filterable publications portfolio including India's **MIBS Consensus Statement** (*International Journal of Surgery*, IF 9.0) and **IAESCON 2026** highlights.
- **Live Positive Reviews + Shuffled Fallback (`/api/reviews`)**:
  - Integrates official Google Places API (`rating >= 4` positive-only filter) when `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` are configured.
  - Automatically falls back to Fisher–Yates shuffled verified clinic reviews on every reload when offline or unconfigured.
- **Appointment Form & Anti-Fake/Anti-Phishing Validation (`/contact`, `/api/contact`)**:
  - Shared client & server Zod validation rejecting repeated/dummy phone numbers (`0000000000`, `1234567890`), disposable email domains, URLs/HTML scripts, past dates, and Sundays (Mon–Sat Evening OPD).
  - Hidden anti-bot honeypot field and direct **Send via WhatsApp** handoff.
- **Right-Side Quick Connect Dock**:
  - Smart cross-platform **Gmail** compose (Gmail Web on Desktop, Gmail app on Android/iOS), **LinkedIn** profile connect, and **WhatsApp** modal capturing Name, Contact, and Purpose.
- **Exposed Bilingual Toggle (`EN | हिन्दी`)**: Live English/Hindi switching persisted in `localStorage` with zero-shift header layout.
- **Google Maps Clinic Location & Directions**: Embedded clinic map and direct Google Maps link for Hathital, Jabalpur.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack, Cache Components)
- **Language**: TypeScript 5
- **UI & Styling**: React 19, Tailwind CSS 4, Lucide Icons, `next/font` (`Plus Jakarta Sans`, `Inter`, `Lora`)
- **Validation**: React Hook Form + Zod
- **Testing**: Playwright (multi-device E2E suite across Desktop, Laptop, iPad, iPhone, Android)

---

## Project Structure

```text
├── docs/                  # Architecture, design system, sitemap & roadmap docs
├── public/images/clinic/  # Verified doctor, clinic exterior & medical visuals
├── src/
│   ├── app/               # App Router pages & API routes (/api/contact, /api/reviews)
│   ├── components/        # Modular UI, layout, home, awareness & form components
│   ├── data/              # Structured clinical, awareness, FAQ & publication data
│   ├── lib/               # Constants, shared Zod schemas & utilities
│   ├── styles/            # Font definitions
│   └── types/             # TypeScript interfaces
├── tests/                 # Playwright E2E test suite
└── playwright.config.ts   # 5-device simulator configuration
```

---

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables** (optional — copy `.env.example` to `.env.local`):
   ```bash
   cp .env.example .env.local
   ```
   - Set `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` to enable live Google Reviews on `/api/reviews`.
   - Set `RESEND_API_KEY` and `CONTACT_EMAIL_TO` for production email delivery on `/api/contact`.

3. **Run development or production server**:
   ```bash
   npm run dev
   # or
   npm run build && npm run start
   ```

4. **Run automated checks & multi-device Playwright tests**:
   ```bash
   npm run lint
   npx tsc --noEmit
   npx playwright test --workers=2
   ```

---

## Content Verification Note

Certain legacy metrics (`1K+ Happy Patients`, `100+ Successful Surgeries`, `25+ Awards & Achievements`, `150+` total publications) and verbatim testimonial consents are flagged in the UI via `VerificationNote` pending final sign-off from Dr. Sanjay K. Yadav.
