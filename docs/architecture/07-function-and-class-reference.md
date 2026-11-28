# 07 — Function, Hook, Component & Type Reference

## 1. Core Functions & Utilities

### `LanguageProvider` & `useLanguage` (`src/components/providers/language-provider.tsx`)
- **Lines**: `40–66`
- **Inputs/Return**: `LanguageProvider({ children })` -> JSX; `useLanguage()` -> `{ lang: "en" | "hi", setLang, toggleLang }`.
- **Internal Logic**: Uses `React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)` (lines 41–45) to stay SSR-safe (`"en"`) while syncing browser `localStorage["sky-clinic-lang"]` across tabs (`storage` event) and same-tab updates (`sky-lang-change` custom event).
- **Assessment**: Idiomatic React 19 pattern; avoids hydration mismatch and `useEffect` `setState` lint errors.

### `isValidRealPhone(raw: string): boolean` (`src/lib/schemas.ts`, lines 66–92)
- **Inputs/Return**: `raw: string` -> `boolean`.
- **Internal Logic**:
  1. Rejects empty strings or strings containing characters outside `[0-9+\s()-]` (line 69).
  2. Extracts digits (`raw.replace(/\D/g, "")`); enforces length `10–15` (line 73).
  3. Rejects all-identical digits (`/^(\d)\1+$/`) or 7+ consecutive identical digits (`/(\d)\1{6,}/`) (line 76).
  4. Rejects known dummy sequences in `DUMMY_PHONES` (`0123456789`, `1234567890`, `9876543210`, etc.) (line 79).
  5. Enforces `[6-9]\d{9}` for 10-digit Indian mobile numbers, `91[6-9]\d{9}` for 12-digit India numbers, and E.164 `^\+[1-9]\d{7,14}$` for international numbers.

### `filterNameDigits(raw: string)` & `filterPhoneInput(raw: string)` (`src/lib/schemas.ts`, lines 113–142)
- **Purpose**: Real-time input sanitization paired with instant user notices.
- `filterNameDigits`: Strips `[\d\p{N}]+` (both ASCII `0–9` and Unicode/Devanagari numerals) and returns `{ sanitized, hadDigits }`.
- `filterPhoneInput`: Strips `[^0-9+\s()-]` and ensures `+` can only appear at index `0`, returning `{ sanitized, hadInvalidChars }`.

### `createAppointmentSchema(lang)` & `createWhatsappQuickSchema(lang)` (`src/lib/schemas.ts`, lines 253–275)
- **Purpose**: Composes localized Zod schemas (`name`, `phone`, `email`, `concern`, `preferredDate`, `message`, `website` honeypot) from `VALIDATION_MESSAGES[lang]`.
- **Used By**: `ContactForm` (`contact-form.tsx`), `WhatsAppButton` (`whatsapp-button.tsx`), and `/api/contact` (`route.ts` via default English `appointmentSchema`).

### `POST(request: Request)` (`src/app/api/contact/route.ts`, lines 4–33)
- **Purpose**: Parses JSON body, validates with `appointmentSchema.safeParse(body)`, returns `400` with flattened field errors on invalid input, or `200` with `{ success: true, message, referenceId: "SKY-..." }`.

### `GET()` & `fetchGooglePositiveReviews()` (`src/app/api/reviews/route.ts`, lines 31–127)
- **Purpose**: Checks `process.env.GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID`. If set, fetches Google Place Details with a `4000ms` `AbortController` timeout, filters `rating >= 4` with non-empty text, and returns `"online-live"`. Otherwise shuffles `TESTIMONIALS.filter(t => t.rating >= 3)` using Fisher–Yates (`shuffleArray`, lines 14–21) and returns `"offline-shuffled"` with `Cache-Control: no-store`.

### `openSmartGmailCompose()` (`src/components/shared/whatsapp-button.tsx`, lines 42–72)
- **Purpose**: Detects iOS (`/iPhone|iPad|iPod/i`) -> `googlegmail:///co?...` with `500ms` `mailto:` fallback; Android -> `mailto:`; Desktop -> `https://mail.google.com/mail/?view=cm...` in a new tab.

---

## 2. TypeScript Interfaces & Component Design (`src/types/index.ts`)

- **No ES6 Classes**: The entire codebase uses functional React components, TypeScript `interface` definitions (`NavItem`, `Credential`, `Procedure`, `ServiceCategory`, `AwarenessArticle`, `Publication`, `Testimonial`, `FAQItem`, `PodcastEpisode`), and pure functions — **no inheritance**, strictly **composition** (`children`, `Button` + `cva` variants, `SectionContainer`, `Reveal`).
- **Controlled vs. Hook-Managed Inputs**:
  - `ResearchPage` (`query`, `selectedCategory`) and `FAQPage` (`category`, `openId`) use `React.useState` controlled inputs/accordions.
  - `ContactForm` and `WhatsAppButton` use `react-hook-form` (`register`, `watch`, `setValue`, `trigger`, `reset`) with `zodResolver` memoized via `React.useMemo`.

---

## 3. Function Call-Flow Graph (Validation & Submission)

```mermaid
flowchart TD
  OnChange["Input onChange (ContactForm / WhatsAppButton)"] --> FilterName["filterNameDigits(val)"]
  OnChange --> FilterPhone["filterPhoneInput(val)"]
  FilterName -->|hadDigits| SetVal["setValue(..., { shouldValidate: true })"]
  FilterPhone -->|hadInvalidChars| SetVal
  SetVal --> Zod["zodResolver(createAppointmentSchema(lang))"]
  Submit["onSubmit / handleWhatsAppConnect"] --> Zod
  Zod -->|valid| PostAPI["POST /api/contact"]
  Zod -->|valid WA| BuildWA["buildWhatsAppUrl() -> window.open"]
  PostAPI --> SafeParse["appointmentSchema.safeParse(body)"]
  SafeParse -->|200| ConfirmUI["setSubmitted(true) + reset()"]
```
