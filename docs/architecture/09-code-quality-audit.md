# 09 — Code Quality & Engineering Standards Audit

## 1. Engineering Principles Assessment

- **SOLID**:
  - **SRP**: Good overall (`schemas.ts` owns validation, `constants.ts` owns clinic metadata, `data/*` owns content). Minor violations: `testimonials.ts` mixes testimonials, podcast episodes, and FAQs in one file; `whatsapp-button.tsx` handles dock UI, Gmail platform routing, AND WhatsApp form modal.
  - **OCP / Composition**: `Button` and `Badge` use `cva` variants cleanly for extension without modification.
  - **DIP**: Weak in data fetching — `TestimonialsCarousel` and `ContactForm` directly call `fetch("/api/...")` without an abstract client/service interface.
- **DRY**: Centralized validation in `src/lib/schemas.ts` is strong. However, `nameDigitNotice` + `phoneCharNotice` + `useEffect` validation logic is duplicated between `contact-form.tsx` and `whatsapp-button.tsx`.
- **Defensive Programming**: Strong phone/name sanitizers, `AbortController` 4s timeout in `/api/reviews`, `prefers-reduced-motion` support in `globals.css` (lines 74–83), and skip-to-content link in `layout.tsx` (lines 49–54).

---

## 2. Specific Code Quality Findings (Evidence-Based)

| Severity | File & Line | Actual Issue | Why It Matters | Recommended Improvement |
|---|---|---|---|---|
| **High** | `src/app/api/contact/route.ts` (lines 19–26) & `.env.example` (lines 8–9) | `POST /api/contact` validates and returns `{ success: true, referenceId }`, but never dispatches email via `RESEND_API_KEY` or stores the request. | Patient appointment submissions via the web form are not delivered to the clinic unless the user clicks "Send via WhatsApp". | Integrate Resend/SMTP dispatch or database persistence in `/api/contact` before production launch. |
| **Medium** | `src/components/home/testimonials-carousel.tsx` (line 6) | Imports `type { PublicReview }` from `@/app/api/reviews/route` (an API route file). | Couples a frontend presentation component to a server route module. | Move `PublicReview` to `src/types/index.ts` and import it from `@/types` in both files. |
| **Medium** | `src/components/forms/contact-form.tsx` (lines 64–114) & `whatsapp-button.tsx` (lines 102–135) | React Compiler ESLint warning (`react-hooks/incompatible-library` for RHF `watch()`) and duplicated digit/char notice state logic. | Emits 2 lint warnings on every `npm run lint` and duplicates ~30 lines of form error-suppression logic. | Extract a shared `useFilteredFormFields` helper hook or `useWatch` from `react-hook-form`. |
| **Medium** | `src/components/layout/footer.tsx`, `src/app/about/page.tsx`, `services/`, `awareness/[slug]/`, `research/`, `podcast/`, `faq/` | Bilingual `en`/`hi` support is implemented on Header, Homepage, Interactive Awareness, Contact, and WhatsApp modal, but not on Footer or inner detail pages. | Hindi-speaking users switching to `हिन्दी` see mixed English/Hindi when navigating to `/about`, `/services`, `/faq`, or `/research`. | Extend `useLanguage()` / i18n dictionaries to Footer and inner pages. |
| **Low** | `src/app/api/reviews/route.ts` (line 113) | Offline fallback filters `t.rating >= 3`, while Google Places filter (line 65) and E2E test check `rating >= 4`. | Minor inconsistency with the 4+ star positive-only policy if a 3-star offline record were ever added. | Align line 113 to `t.rating >= 4`. |
| **Low** | `src/lib/constants.ts` (lines 31–32) | `SITE_CONFIG.social.facebook` and `instagram` point to generic root URLs (`https://www.facebook.com/`, `https://www.instagram.com/`). | Placeholder social links (currently unused in UI, but present in `SITE_CONFIG`). | Remove unused keys or replace with verified clinic profile URLs. |
| **Low** | `public/*.svg` (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) | Default `create-next-app` starter SVGs remain in `public/`. | Dead template assets cluttering `public/`. | Remove unused starter SVGs. |
| **Low** | `src/data/testimonials.ts` | Single file holds `TESTIMONIALS`, `PODCAST_EPISODES`, and `FAQ_ITEMS`. | Reduces cohesion; file name does not reflect FAQs or podcast data. | Split into `testimonials.ts`, `podcast.ts`, and `faqs.ts`. |
