# 12 — Performance, Testing & Deployment

## 1. Build, Optimization & SEO Configuration

- **Production Build (`npm run build`)**: Verified clean (`exit code 0`, Turbopack compile in `3.4s`, TypeScript check in `3.3s`, `26/26` static/partial pages generated).
- **Next.js Features (`next.config.ts`)**: `cacheComponents: true`, `partialPrefetching: true`, AVIF & WebP automatic image optimization (`formats: ["image/avif", "image/webp"]`).
- **Image & Font Optimization**: All clinic images use `next/image` with responsive `sizes`; Google Fonts (`Plus_Jakarta_Sans`, `Inter`, `Lora`) are self-hosted via `next/font/google` with `display: "swap"`.
- **Caching**:
  - Static routes (`/`, `/about`, `/services/*`, `/awareness/*`, `/podcast`, `/faq`, `/contact`) are prerendered at build time.
  - `/api/reviews` uses `Cache-Control: no-store` so shuffled offline rotation and live Google Reviews stay fresh on reload.
- **SEO**: `src/app/sitemap.ts` generates URLs for all 8 static routes + 4 service slugs + 4 awareness slugs; `src/app/robots.ts` allows `/` and links `sitemap.xml`; `src/app/page.tsx` embeds `MedicalBusiness` Schema.org JSON-LD.

---

## 2. Observed Verification Command Results

| Check | Command | Observed Result |
|---|---|---|
| **Lint** | `npm run lint` | **Passed** (`0` errors, `2` `react-hooks/incompatible-library` warnings on RHF `watch()` in `contact-form.tsx` and `whatsapp-button.tsx`). |
| **Typecheck & Build** | `npm run build` | **Passed** (`exit code 0`, `26/26` routes generated). |
| **E2E Suite** | `npx playwright test --workers=2` | **Passed** (`55/55` tests passed in `48.1s` across `desktop-1440`, `laptop-1280`, `tablet-ipad`, `mobile-iphone`, `mobile-android`). |

### What Is Tested vs. Not Tested
- **Covered by Playwright E2E (`tests/e2e.spec.ts`)**: All 16 routes HTTP `200`, zero runtime console/page errors, all `<img>` elements loaded (`naturalWidth > 0`), interactive widgets, `/prodcast` redirect, research search/filter, FAQ accordion, contact & WhatsApp form validation (digits in name, chars in phone, dummy numbers, past dates, Sundays, phishing URLs, Hindi translation, server `400` check), header spacing/no-overlap, and zero horizontal overflow across all 16 pages & viewports.
- **NOT Implemented**: Unit tests (Vitest/Jest) for `src/lib/schemas.ts` edge cases and CI/CD workflow files (`.github/workflows/`).

---

## 3. Deployment Architecture
- **Current Runtime**: Local Node.js production server (`npm run start`, listening on `http://localhost:3000` and LAN `http://192.168.29.2:3000`).
- **Repository**: Pushed to `https://github.com/shubham701/dr-sanjay-breast-awareness.git` (`main` branch, commit `1444b20`).
- **Deployment Config**: Standard Next.js app (compatible with Vercel, Netlify, Docker, or Node.js VPS). No `Dockerfile`, `vercel.json`, or GitHub Actions CI/CD pipeline is committed yet.
