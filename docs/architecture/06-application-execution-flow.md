# 06 — End-to-End Application Execution Flow

## 1. Initial Page-Load Lifecycle (`GET http://localhost:3000/`)

1. **Server Startup**: `npm run start` launches Next.js 16.4.6 (`next start`), serving prerendered static HTML and RSC payloads from `.next/`.
2. **Router Match**: Incoming `GET /` matches `src/app/layout.tsx` (`RootLayout`) wrapping `src/app/page.tsx` (`HomePage`).
3. **Server Rendering (`RootLayout` & `HomePage`)**:
   - `RootLayout` (`src/app/layout.tsx`, lines 37–65) injects self-hosted font CSS variables (`plusJakartaSans`, `inter`, `lora` from `src/styles/fonts.ts`), renders `<LanguageProvider>`, `<Header />`, `<main id="main-content">{children}</main>`, `<Footer />`, and `<WhatsAppButton />`.
   - `HomePage` (`src/app/page.tsx`, lines 12–48) builds the `MedicalBusiness` JSON-LD `<script>` tag and renders the 9 homepage section components.
   - During SSR (`getServerSnapshot()` in `language-provider.tsx`, lines 36–38), `lang` defaults to `"en"` so server HTML is deterministic.
4. **Client Hydration**:
   - React 19 hydrates client boundaries (`LanguageProvider`, `Header`, `Hero`, `Specializations`, `TestimonialsCarousel`, `ContactForm`, `WhatsAppButton`, etc.).
   - `LanguageProvider` (`useSyncExternalStore`, lines 41–45) reads `window.localStorage.getItem("sky-clinic-lang")` via `getSnapshot()`. If `"hi"`, bilingual components immediately re-render in Hindi.
   - `TestimonialsCarousel` (`src/components/home/testimonials-carousel.tsx`, lines 25–41) fires `fetch("/api/reviews", { cache: "no-store" })` inside `useEffect`, replacing initial `TESTIMONIALS` with either live Google Reviews (`sourceMode: "online-live"`) or Fisher–Yates shuffled offline records (`sourceMode: "offline-shuffled"`).

---

## 2. User Journey Sequence Diagram: Bilingual Appointment Submission

```mermaid
sequenceDiagram
  autonumber
  actor Patient
  participant UI as ContactForm (contact-form.tsx)
  participant Lang as LanguageProvider
  participant Schemas as src/lib/schemas.ts
  participant API as POST /api/contact (route.ts)

  Patient->>UI: Clicks "हिन्दी" in Header LanguageToggle
  UI->>Lang: setLang("hi") -> localStorage + dispatchEvent("sky-lang-change")
  Lang-->>UI: lang = "hi" -> Zod resolver rebuilt via createAppointmentSchema("hi")
  UI-->>Patient: All labels, options, hints & errors switch to Hindi

  Patient->>UI: Types "123" in Full Name input
  UI->>Schemas: filterNameDigits("123")
  Schemas-->>UI: { sanitized: "", hadDigits: true }
  UI-->>Patient: Input cleared & shows NAME_DIGIT_BLOCKED_MESSAGES["hi"]

  Patient->>UI: Types "98ab" in Phone input
  UI->>Schemas: filterPhoneInput("98ab")
  Schemas-->>UI: { sanitized: "98", hadInvalidChars: true }
  UI-->>Patient: Letters stripped & shows PHONE_CHAR_BLOCKED_MESSAGES["hi"]

  Patient->>UI: Fills valid Name, Phone, Date, Message & clicks Submit
  UI->>Schemas: zodResolver(createAppointmentSchema("hi"))
  Schemas-->>UI: Validation passes
  UI->>API: fetch("/api/contact", { method: "POST", body: JSON })
  API->>Schemas: appointmentSchema.safeParse(body)
  alt Invalid Payload
    API-->>UI: 400 { error, issues }
    UI-->>Patient: Shows red serverError banner
  else Valid Payload
    API-->>UI: 200 { success: true, referenceId: "SKY-..." }
    UI-->>Patient: reset() + renders Hindi confirmation card
  end
```

---

## 3. Event Handling & Client Navigation Flow

- **Route Navigation**: `<Link>` components in `Header` (`src/components/layout/header.tsx`) and cards use Next.js App Router soft navigation (with `partialPrefetching: true` enabled in `next.config.ts`, line 6).
- **WhatsApp Pre-Connect Flow**: Clicking the floating green button (`whatsapp-button.tsx`, lines 143–155) resets notices/form state and opens a `role="dialog"` modal; on valid submit (`onWhatsAppSubmit`, lines 100–110), `buildWhatsAppUrl()` formats a pre-filled `https://wa.me/918127095090?text=...` URL and opens it in a new tab (`noopener,noreferrer`).
