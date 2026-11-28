# 08 — Complete Data Flow & API Flow

## 1. Backend & Storage Inventory

- **Database**: **None.** No SQL/NoSQL database, Prisma/Drizzle ORM, or file-based storage exists.
- **Static Domain Datasets (`src/data/`)**: All clinical services (`services.ts`), awareness guides (`awareness.ts`), credentials (`credentials.ts`), publications (`publications.ts`), FAQs/podcast (`testimonials.ts`), and navigation (`navigation.ts`) are bundled TypeScript constants.
- **Browser Storage**: `window.localStorage["sky-clinic-lang"]` stores `"en"` or `"hi"`. No `sessionStorage` or cookies are written by application code.

---

## 2. API Endpoints Specification

### Endpoint 1: `POST /api/contact` (`src/app/api/contact/route.ts`)
- **Origin**: `ContactForm.onSubmit` (`src/components/forms/contact-form.tsx`, line 117).
- **Request Payload**: JSON matching `appointmentSchema` (`name`, `phone`, `email?`, `concern`, `preferredDate?`, `message`, `website?` honeypot).
- **Auth Headers**: None (public endpoint).
- **Validation**: `appointmentSchema.safeParse(body)` (line 7).
- **Responses**:
  - `200 OK`: `{ success: true, message: "Appointment request received.", referenceId: "SKY-<BASE36_TIMESTAMP>" }`
  - `400 Bad Request` (validation fail): `{ error: "Please check the highlighted fields and try again.", issues: fieldErrors }`
  - `400 Bad Request` (malformed JSON): `{ error: "Invalid request payload." }`
- **Gap**: Does not send email via Resend (`RESEND_API_KEY` in `.env.example` is unused) and does not persist to a database.

### Endpoint 2: `GET /api/reviews` (`src/app/api/reviews/route.ts`)
- **Origin**: `TestimonialsCarousel` `useEffect` (`src/components/home/testimonials-carousel.tsx`, line 27).
- **External Integration**: `https://maps.googleapis.com/maps/api/place/details/json` (when `GOOGLE_PLACES_API_KEY` & `GOOGLE_PLACE_ID` are set, `4s` timeout, `cache: "no-store"`).
- **Transformation**: Filters `rating >= 4 && text.trim()`, sorts by rating/time, maps to `PublicReview[]`. Fallback filters `TESTIMONIALS` (`rating >= 3`) and runs `shuffleArray()`.
- **Responses**:
  - Live: `200 OK` `{ source: "online-live", provider: "Google Reviews", placeRating, totalRatings, reviews }` (`Cache-Control: no-store`).
  - Fallback: `200 OK` `{ source: "offline-shuffled", provider: "Clinic Records (Shuffled Rotation)", reviews }` (`Cache-Control: no-store`).

---

## 3. Data Flow Diagram

```mermaid
flowchart LR
  StaticTS["Static TS Data\n(src/data/*.ts)"] -->|Build / SSR| Pages["App Router Pages & Components"]
  LS["localStorage\n(sky-clinic-lang)"] <-->|useSyncExternalStore| Lang["LanguageProvider"]
  Lang -->|en / hi| Pages

  Form["ContactForm"] -->|POST JSON| ContactAPI["/api/contact"]
  ContactAPI -->|Zod safeParse| ContactAPI
  ContactAPI -->|200 SKY-* / 400| Form

  Carousel["TestimonialsCarousel"] -->|GET no-store| ReviewsAPI["/api/reviews"]
  ReviewsAPI -->|If env keys set| Google["Google Places API"]
  Google -->|4+ star reviews| ReviewsAPI
  StaticTS -->|Fallback TESTIMONIALS| ReviewsAPI
  ReviewsAPI -->|PublicReview[]| Carousel
```
