# Project Requirements Document
## Dr. Sanjay K. Yadav — Premium Breast Cancer Awareness & Surgical Oncology Website

> **Document Version:** 1.0  
> **Date:** November 28, 2026  
> **Status:** Awaiting Approval

---

## 1. Project Overview

### 1.1 Purpose
Build a premium, modern, responsive, and highly informative healthcare website for **Dr. Sanjay K. Yadav** — a distinguished breast, thyroid, and endocrine cancer surgeon based in Jabalpur, Madhya Pradesh. The website will serve as the primary digital presence for his practice, combining **patient education**, **breast cancer awareness**, **professional branding**, and **clinical service information**.

### 1.2 Target Audiences
| Audience | Needs |
|----------|-------|
| **Patients & Families** | Understand treatments, find clinic info, book appointments, read educational content |
| **Referring Physicians** | Review credentials, services, referral pathways |
| **Medical Students & Residents** | Access research publications, training initiatives, educational resources |
| **Global Academic Community** | View research portfolio, conference involvement, international collaborations |
| **General Public** | Breast cancer awareness, early detection information, myth-busting |

### 1.3 Business Objectives
1. Establish Dr. Yadav as a **top-tier surgical oncologist** with a commanding digital presence.
2. Provide **comprehensive breast cancer awareness** content in accessible language.
3. Enable **easy appointment scheduling** and clinic contact.
4. Showcase **research publications and academic achievements** to peers and students.
5. Feature the **P.I.N.K. Podcast** as a patient education channel.
6. Drive **SEO visibility** for breast cancer treatment searches in Jabalpur/MP region.
7. Create a **scalable foundation** for future features (patient portal, blog CMS, telemedicine).

---

## 2. Verified Doctor Profile

### 2.1 Credentials (Verified from PDF & Cross-Referenced Sources)

| Field | Detail |
|-------|--------|
| **Full Name** | Dr. Sanjay K. Yadav |
| **Degrees** | MBBS, MS, MCh (SGPGIMS, Lucknow) |
| **Fellowships** | FACS (Fellow, American College of Surgeons) |
| | FSSO (Fellow, Society of Surgical Oncology) |
| | FRCS Glasgow (Royal College of Physicians and Surgeons of Glasgow) |
| | STT (Johns Hopkins, USA) |
| **Current Position** | Assistant Professor & Unit In-charge, Dept. of Breast & Endocrine Surgery, NSCB Government Medical College, Jabalpur |
| **Private Practice** | Breast Cancer, Thyroid and Endocrine Cancer Clinic, Hathital, Jabalpur |
| **Clinic Established** | 2018 |
| **Contact** | +91-8127095090 |
| **Email** | drskyind@gmail.com / drsanjaykyadav@gmail.com |
| **Location** | Hathital, Jabalpur, MP 482002 (Near Suvidha Hospital) |

### 2.2 Items Requiring Verification ⚠️

> [!WARNING]
> The following claims from the research report and existing website require verification by Dr. Yadav before publication:

| Claim | Source | Concern |
|-------|--------|---------|
| **"1K+ Happy Patients"** | Existing website | Vague metric — needs specific, verifiable number or should use qualitative language |
| **"1+ Successful Surgeries"** | Existing website | Appears to be a placeholder or rendering error — "1+" is not meaningful |
| **"1+ Awards & Achievements"** | Existing website | Same placeholder concern — need actual count or list |
| **"6 years focused Clinical Oncology experience"** | PDF report | Clinic est. 2018, but MCh from SGPGIMS (2016-2019) — verify exact timeline |
| **"10+ years cumulative experience"** | PDF report | Cross-verify with graduation year |
| **"150+ peer-reviewed publications"** | Web search results | PDF lists only ~10 specific publications — verify total count with CV |
| **Dr. B.C. Roy Young Talent Award** | Web search only | Not mentioned in PDF — verify with doctor |
| **MBBS from KMC Mangalore** | Web search (HexaHealth) | PDF says MBBS without specifying institution — verify |
| Patient testimonials (Anurag Yadav, Ankita Yadav, etc.) | PDF report | Verify consent for public use; "Yadav" surnames may raise credibility questions about independence |

---

## 3. Functional Requirements

### 3.1 Core Pages & Features

| ID | Feature | Priority | Description |
|----|---------|----------|-------------|
| F01 | **Homepage** | P0 | Hero section, services overview, trust indicators, awareness section, CTA |
| F02 | **About Dr. Yadav** | P0 | Professional bio, credentials, philosophy, training timeline |
| F03 | **Services/Treatments** | P0 | Categorized treatment pages with educational content |
| F04 | **Contact & Appointment** | P0 | Contact form, clinic details, embedded map, working hours |
| F05 | **Breast Cancer Awareness** | P0 | Educational content hub: types, staging, self-exam, myths, FAQs |
| F06 | **Research & Publications** | P1 | Searchable list of publications with journal links |
| F07 | **P.I.N.K. Podcast** | P1 | Embedded podcast player, episode listing |
| F08 | **Patient Testimonials** | P1 | Verified testimonials with consent indicators |
| F09 | **Photo Gallery** | P2 | Conferences, workshops, clinic photos |
| F10 | **Blog/News** | P2 | CMS-managed health articles and clinic updates |
| F11 | **FAQ Section** | P1 | Common patient questions with structured data |
| F12 | **Academic Initiatives** | P1 | IAESCON, workshops, MoUs, training programs |

### 3.2 Cross-Cutting Features

| ID | Feature | Priority |
|----|---------|----------|
| X01 | **Mobile-first responsive design** | P0 |
| X02 | **SEO optimization** (meta tags, structured data, sitemap) | P0 |
| X03 | **Accessibility** (WCAG 2.1 AA) | P0 |
| X04 | **Performance** (Core Web Vitals — LCP < 2.5s, CLS < 0.1) | P0 |
| X05 | **WhatsApp integration** (click-to-chat) | P1 |
| X06 | **Social media links** (Facebook, Instagram, LinkedIn) | P1 |
| X07 | **Google Maps embed** | P1 |
| X08 | **Multi-language support** (English + Hindi — future) | P2 |
| X09 | **Dark mode toggle** | P2 |
| X10 | **Analytics integration** (Google Analytics 4) | P1 |

---

## 4. Non-Functional Requirements

| Requirement | Target |
|-------------|--------|
| **Page Load Time** | < 2 seconds (3G network) |
| **Lighthouse Score** | > 90 for all categories |
| **Browser Support** | Chrome, Firefox, Safari, Edge (last 2 versions) |
| **Device Support** | Mobile, tablet, desktop |
| **Uptime** | 99.9% (Vercel hosting) |
| **Security** | HTTPS, CSP headers, input sanitization |
| **Content Accuracy** | All medical content reviewed/approved by Dr. Yadav |
| **Legal Compliance** | Medical disclaimer on all health content |
| **Image Optimization** | WebP/AVIF with responsive sizes |

---

## 5. Content Requirements

### 5.1 Content Sources
- **Verified PDF Report** — Primary source for credentials, services, publications
- **Existing Website** — Baseline content (requires improvement)
- **Dr. Yadav's CV** — Publications list (to be requested)
- **Google Scholar / PubMed** — Publication verification
- **Doctor's direct input** — Testimonial consent, updated statistics, photos

### 5.2 Content Gaps Identified

| Gap | Action Required |
|-----|----------------|
| Professional headshot(s) | Request high-quality photos from doctor |
| Clinic photos | Request or arrange professional photography |
| Detailed service descriptions | Draft and get doctor's review |
| Self-exam guide content | Create with medical accuracy review |
| Blog/article content | Develop content calendar |
| Video content for awareness | Plan video production or embed existing |
| Patient success stories | Obtain written consent from patients |
| Complete publications list | Request from doctor's CV |

---

## 6. Constraints & Assumptions

### 6.1 Constraints
- No patient health data storage (no HIPAA/DISHA scope initially)
- No online payment processing in Phase 1
- No telemedicine video calls in Phase 1
- All medical content must carry appropriate disclaimers
- Budget-conscious — static-first approach, CMS only where justified

### 6.2 Assumptions
- Doctor will provide content, photos, and verification for flagged items
- Domain `breastendocrinecancer.com` will be retained and DNS pointed to Vercel
- Content will primarily be in English (Hindi support deferred)
- Google Workspace email will continue for contact form submissions
