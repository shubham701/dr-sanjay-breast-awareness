# 14 — Developer Onboarding Guide

Welcome to `dr-sanjay-breast-awareness`. Follow this path to understand, run, debug, and extend the codebase in under 30 minutes.

## 1. Local Development & Verification Commands

```bash
npm install          # Install dependencies
npm run dev          # Start Turbopack dev server on http://localhost:3000
npm run lint         # Run ESLint 9 (expect 0 errors, 2 RHF watch() warnings)
npm run build        # Type-check & generate production build in .next/
npm run start        # Serve production build on :3000 (localhost + LAN IP)
npx playwright test --workers=2  # Run 55 E2E tests against http://localhost:3000
```

> **Windows Build Tip**: Stop any running server on port `3000` and remove `.next/` before rebuilding if you encounter `EPERM` file-lock errors.

---

## 2. Recommended File Reading Order

1. `package.json` & `next.config.ts` — Stack versions, scripts, Turbopack, and image settings.
2. `src/app/layout.tsx` & `src/components/providers/language-provider.tsx` — Global shell, fonts, and how `EN | हिन्दी` state works via `useSyncExternalStore`.
3. `src/lib/constants.ts` & `src/types/index.ts` — Single source of clinic metadata (`SITE_CONFIG`) and domain types.
4. `src/lib/schemas.ts` — Centralized Zod validation, digit/letter sanitizers (`filterNameDigits`, `filterPhoneInput`), and bilingual error messages.
5. `src/components/forms/contact-form.tsx` & `src/components/shared/whatsapp-button.tsx` — Form wiring, WhatsApp handoff, and Quick Connect dock.
6. `src/app/api/contact/route.ts` & `src/app/api/reviews/route.ts` — Backend Route Handlers and Google Places fallback pattern.
7. `src/data/*.ts` & `src/app/page.tsx` — Clinical datasets and homepage composition.
8. `tests/e2e.spec.ts` — Living specification of all routes, validations, and responsive checks.

---

## 3. Common Extension Tasks

- **Add a new Service or Awareness Article**: Append to `SERVICES` (`src/data/services.ts`) or `AWARENESS_ARTICLES` (`src/data/awareness.ts`). `generateStaticParams` and `sitemap.ts` pick it up automatically.
- **Update Validation Rules**: Edit `src/lib/schemas.ts` once — `ContactForm`, `WhatsAppButton`, and `/api/contact` all inherit changes automatically.
- **Wire Real Appointment Emails**: Implement Resend SDK inside `src/app/api/contact/route.ts` using `process.env.RESEND_API_KEY` and `process.env.CONTACT_EMAIL_TO` (already documented in `.env.example`).
