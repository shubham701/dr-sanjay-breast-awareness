# 11 — Security & Healthcare Website Audit

## 1. Application Security Controls (Verified in Source)

| Area | Current State & Evidence | Risk / Gap |
|---|---|---|
| **API Key & Env Security** | `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` are read only server-side in `src/app/api/reviews/route.ts` (lines 36–37). No secrets exist in `NEXT_PUBLIC_*` or client components. | **Low risk** — keys are properly isolated on the server. |
| **Input Validation & Anti-Phishing** | `src/lib/schemas.ts` validates all fields on both client and server (`appointmentSchema`), strips digits in names (`filterNameDigits`), strips invalid chars in phone (`filterPhoneInput`), rejects dummy/repeated phones, rejects disposable emails, and blocks URLs/HTML/scripts (`hasSuspiciousLinkOrHtml`). | **Strong** — defense in depth across UI and `/api/contact`. |
| **Bot Protection** | Hidden honeypot field `website: z.string().max(0)` in `contact-form.tsx` (lines 180–188) and `schemas.ts` (line 261). | **Low-to-Medium** — no rate limiting (`429`) on `POST /api/contact` or `GET /api/reviews`. |
| **XSS Prevention** | React auto-escapes JSX everywhere. Only one `dangerouslySetInnerHTML` exists in `src/app/page.tsx` (line 35) for static `JSON.stringify(jsonLd)` from `SITE_CONFIG`. | **Low risk** — no user-supplied HTML is rendered. |
| **External Link Security** | External links (`target="_blank"`) consistently include `rel="noopener noreferrer"` (`whatsapp-button.tsx`, `contact-form.tsx`, `contact-page-content.tsx`, `testimonials-carousel.tsx`). | **Compliant** (prevents reverse tabnabbing). |
| **Iframe / Embed Security** | Google Maps iframe (`contact-page-content.tsx`, line 138) sets `referrerPolicy="no-referrer-when-downgrade"`. YouTube embed uses `https://www.youtube.com/embed/...`. | **Good**; no Content-Security-Policy (CSP) or `X-Frame-Options` headers are explicitly configured in `next.config.ts`. |
| **CSRF / Auth / CORS** | No authentication or session cookies exist, so CSRF risk is minimal. Next.js same-origin defaults apply; no permissive `Access-Control-Allow-Origin: *` headers are set. | **Low risk** currently; will require CSRF/Origin checks if auth/cookies are added later. |
| **Patient Data & Privacy** | `ContactForm` explicitly instructs patients: *"Please do not share sensitive diagnostic reports in this form"* (`contact-form.tsx`, line 415). No PHI is stored in a DB or browser storage. | **Important Note**: Because `/api/contact` does not store/encrypt PHI or have HIPAA/DPDP Act audit logging yet, future backend persistence must implement encryption at rest/in transit and consent checkboxes. |

---

## 2. Healthcare Content & Medical Disclaimer Audit

- **Medical Disclaimer**: Implemented via `MedicalDisclaimer` (`src/components/shared/medical-disclaimer.tsx`) in `Footer` (global), `/services/[slug]`, `/awareness/[slug]`, and `/faq`, stating that educational content does not substitute for individualized clinical examination or treatment by a qualified surgical oncologist.
- **Verification Transparency**: `VerificationNote` (`src/components/shared/verification-note.tsx`) and `SITE_CONFIG.verificationNotes.metricsDisclaimer` mark unverified external metrics/testimonials (`requiresConsentVerification: true` in `src/data/testimonials.ts`) as awaiting final doctor/patient consent confirmation.
- **Compliance Claim**: This audit makes **no** claim of formal HIPAA, GDPR, or Indian DPDP Act certification, as no formal compliance audit or backend PHI storage exists.
