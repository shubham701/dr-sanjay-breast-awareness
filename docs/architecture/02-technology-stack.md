# 02 — Technology Stack Inventory

All versions and usages below are verified directly from `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `playwright.config.ts`, `.env.example`, and `src/`.

## 1. Complete Technology Stack Inventory

| Category | Technology | Exact Version | Why Used | Where Configured | Used In (Key Files) | Essential / Replaceable |
|---|---|---|---|---|---|---|
| **Frontend & Full-Stack Framework** | Next.js (App Router) | `16.4.6` | File-system routing, SSR/SSG, `next/image`, `next/font`, Route Handlers (`/api/*`), SEO (`sitemap.ts`, `robots.ts`) | `next.config.ts`, `package.json` | `src/app/**`, `src/components/**` | **Essential** (core framework) |
| **UI Library** | React / React DOM | `19.3.0` | Component rendering, hooks (`useState`, `useEffect`, `useMemo`, `useCallback`, `useSyncExternalStore`, `useContext`) | `package.json` | All `.tsx` files in `src/` | **Essential** |
| **Language** | TypeScript | `^5` (`strict: true`) | Static type safety, interfaces, Zod type inference (`z.infer`) | `tsconfig.json` | All `.ts` / `.tsx` files | **Essential** |
| **Runtime Environment** | Node.js | Node v20+ (`@types/node: ^20`) | Executes Next.js server, Turbopack build, API route handlers, Playwright runner | `package.json` | Build & server runtime | **Essential** |
| **Package Manager** | npm | `package-lock.json` | Dependency installation & npm scripts (`dev`, `build`, `start`, `lint`, `test:e2e`) | `package.json`, `package-lock.json` | Project root | Replaceable (`pnpm`/`yarn`) |
| **Bundler / Compiler** | Turbopack + `@next/swc-wasm-nodejs` | Built-in (`16.4.6`) | Fast dev/prod compilation & CSS bundling (`@tailwindcss/turbopack`) | `next.config.ts` (lines 10–17) | Build pipeline | Essential to Next 16 setup |
| **CSS Framework** | Tailwind CSS + `@tailwindcss/turbopack` | `4.3.3` | Utility-first styling, `@theme inline` CSS variables, responsive breakpoints | `src/app/globals.css`, `next.config.ts` | All UI components & pages | Replaceable (deeply embedded) |
| **UI Primitives & Styling Helpers** | `class-variance-authority` (`0.7.1`), `clsx` (`2.1.1`), `tailwind-merge` (`3.7.1`) | Listed in `package.json` | Variant-driven button/badge components (`cva`) and conflict-free class merging (`cn`) | `src/lib/utils.ts` | `src/components/ui/*`, `header.tsx`, `specializations.tsx` | Replaceable |
| **Icons** | `lucide-react` | `^1.83.0` | Crisp medical & UI vector icons (`Phone`, `Calendar`, `MessageCircle`, `CheckCircle2`, etc.) | `package.json` | Most components & pages | Replaceable |
| **Animations** | `framer-motion` | `^14.14.0` | Scroll-triggered reveal animations (`motion.div` with `whileInView`) | `package.json` | `src/components/shared/reveal.tsx` | Replaceable (only used in `reveal.tsx`) |
| **Fonts** | `next/font/google` (`Plus_Jakarta_Sans`, `Inter`, `Lora`) | Built into `next@16.4.6` | Self-hosted, zero-CLS font loading exposed via CSS variables | `src/styles/fonts.ts`, `src/app/globals.css` | `src/app/layout.tsx` (line 45) | Replaceable |
| **Form Management** | `react-hook-form` + `@hookform/resolvers` | `^7.92.0` / `^7.0.9` | Controlled/uncontrolled form state, `mode: "onChange"` validation, `zodResolver` binding | `package.json` | `src/components/forms/contact-form.tsx`, `src/components/shared/whatsapp-button.tsx` | Replaceable |
| **Schema Validation** | `zod` | `^4.6.7` | Single source of truth for client & server validation + bilingual error messages | `src/lib/schemas.ts` | `contact-form.tsx`, `whatsapp-button.tsx`, `src/app/api/contact/route.ts` | **Essential** (shared contract) |
| **State Management** | React Context API + `useSyncExternalStore` + `localStorage` | Built into React 19 | Global `en`/`hi` language state synced across tabs & custom `sky-lang-change` event | `src/components/providers/language-provider.tsx` | 15+ bilingual components | Essential for i18n |
| **Backend Framework** | Next.js Route Handlers | `16.4.6` | HTTP `POST /api/contact` & `GET /api/reviews` endpoints | `src/app/api/*/route.ts` | `contact-form.tsx`, `testimonials-carousel.tsx` | Replaceable with external API |
| **Database / ORM** | **NONE** | — | No database or ORM is configured; content is static TS files | — | `src/data/*.ts` | Not implemented |
| **Authentication / Authorization** | **NONE** | — | Public informational & appointment-request site | — | — | Not implemented |
| **AI / LLM / Chatbot** | **NONE** | — | No LLM SDK or chatbot widget exists | — | — | Not implemented |
| **External Integrations** | Google Places API (optional), Google Maps, YouTube Embed, WhatsApp (`wa.me`), Gmail/mailto, LinkedIn | Web APIs / URLs | Live 4+ star reviews, clinic map/directions, P.I.N.K. podcast video, patient outreach | `.env.example`, `src/lib/constants.ts`, `src/app/api/reviews/route.ts` | `testimonials-carousel.tsx`, `youtube-embed.tsx`, `whatsapp-button.tsx`, `contact-page-content.tsx` | Replaceable |
| **Image Optimization** | `next/image` | Built into Next 16 | AVIF/WebP conversion (`formats: ["image/avif", "image/webp"]`), responsive `sizes`, lazy loading | `next.config.ts` (lines 7–9) | `hero.tsx`, `specializations.tsx`, `about-preview.tsx`, `contact-page-content.tsx`, etc. | Essential for perf |
| **E2E Testing** | `@playwright/test` | `^1.65.1` | Multi-device E2E verification across 5 Chromium viewports (Desktop, Laptop, iPad, iPhone 14, Pixel 7) | `playwright.config.ts` | `tests/e2e.spec.ts` | **Essential** for QA |
| **Linting & Code Quality** | `eslint` (`^9`) + `eslint-config-next` (`16.4.6`) | `package.json` | Core Web Vitals, React Hooks / React Compiler lint rules, TypeScript lint rules | `eslint.config.mjs` | Entire workspace (`npm run lint`) | **Essential** |

---

## 2. Environment Variables (`.env.example`)

| Variable Name | Purpose | Required? | Current Implementation Status |
|---|---|---|---|
| `GOOGLE_PLACES_API_KEY` | Google Places Details API authentication for live clinic reviews | Optional | **Used** in `src/app/api/reviews/route.ts` (line 36). Falls back to `TESTIMONIALS` when absent. |
| `GOOGLE_PLACE_ID` | Clinic Place ID for Google Places lookup | Optional | **Used** in `src/app/api/reviews/route.ts` (line 37). Falls back when absent. |
| `RESEND_API_KEY` | Intended for transactional email delivery on appointment requests | Optional | **Declared in `.env.example` (line 8) but NOT USED anywhere in `src/`.** |
| `CONTACT_EMAIL_TO` | Intended recipient clinic email (`drskyind@gmail.com`) | Optional | **Declared in `.env.example` (line 9) but NOT USED anywhere in `src/`.** |

> **Audit Note**: No `.env` or secret values are committed to the repository, and no secret values are exposed in client bundles.
