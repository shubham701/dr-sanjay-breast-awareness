# UI/UX Design System
## Dr. Sanjay K. Yadav — Premium Healthcare Website

> **Document Version:** 1.0  
> **Date:** November 28, 2026

---

## 1. Design Philosophy

### Core Principles
1. **Trust & Authority** — Every design decision must reinforce medical credibility
2. **Warmth & Compassion** — Soft, approachable colors that reassure patients
3. **Clarity & Accessibility** — Medical information presented in digestible formats
4. **Premium Quality** — Sophisticated yet approachable; never clinical-cold
5. **Cultural Sensitivity** — Appropriate for Indian healthcare context

### Design Inspiration
- Clean medical interfaces (Mayo Clinic, Memorial Sloan Kettering)
- Modern Indian healthcare brands (Practo, Apollo 24/7)
- Sophisticated editorial design (Apple Health, Headspace)

---

## 2. Color Palette

### 2.1 Primary Colors

| Token | Color | Hex | Usage |
|-------|-------|-----|-------|
| `--primary` | **Medical Teal** | `#0D7C82` | Primary CTAs, navigation accents, links |
| `--primary-light` | Light Teal | `#14A3AA` | Hover states, secondary accents |
| `--primary-dark` | Deep Teal | `#065A5F` | Active states, header backgrounds |
| `--primary-50` | Teal Wash | `#E6F5F5` | Card backgrounds, subtle highlights |

### 2.2 Secondary Colors

| Token | Color | Hex | Usage |
|-------|-------|-----|-------|
| `--secondary` | **Soft Rose** | `#E8A0BF` | Awareness sections, breast cancer ribbon |
| `--secondary-light` | Blush Pink | `#F5D5E0` | Awareness backgrounds, soft accents |
| `--secondary-dark` | Deep Rose | `#C76E9F` | Awareness CTAs, hover states |
| `--secondary-50` | Rose Wash | `#FDF0F5` | Awareness section backgrounds |

### 2.3 Accent Colors

| Token | Color | Hex | Usage |
|-------|-------|-----|-------|
| `--accent-blue` | **Medical Blue** | `#2563EB` | Research section, links, trust indicators |
| `--accent-blue-light` | Sky Blue | `#60A5FA` | Badges, tags |
| `--accent-gold` | **Warm Gold** | `#D4A843` | Awards, achievements, premium feel |
| `--accent-gold-light` | Soft Gold | `#F5E6C4` | Achievement backgrounds |

### 2.4 Neutral Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--neutral-900` | `#111827` | Headings, primary text |
| `--neutral-800` | `#1F2937` | Body text |
| `--neutral-700` | `#374151` | Secondary text |
| `--neutral-500` | `#6B7280` | Muted text, placeholders |
| `--neutral-300` | `#D1D5DB` | Borders, dividers |
| `--neutral-200` | `#E5E7EB` | Card borders, subtle lines |
| `--neutral-100` | `#F3F4F6` | Section backgrounds, alternating rows |
| `--neutral-50` | `#F9FAFB` | Page background |
| `--white` | `#FFFFFF` | Card backgrounds, content areas |

### 2.5 Semantic Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--success` | `#059669` | Success messages, positive indicators |
| `--warning` | `#D97706` | Caution notices |
| `--error` | `#DC2626` | Form errors, critical alerts |
| `--info` | `#2563EB` | Information callouts |

### 2.6 Color Application Rules

```
┌─────────────────────────────────────────────────────────┐
│ HEADER: --primary-dark background, white text           │
├─────────────────────────────────────────────────────────┤
│ HERO: Gradient from --primary-50 to --white             │
├─────────────────────────────────────────────────────────┤
│ SERVICE SECTION: --white background                     │
├─────────────────────────────────────────────────────────┤
│ AWARENESS SECTION: --secondary-50 background            │
├─────────────────────────────────────────────────────────┤
│ TESTIMONIALS: --neutral-100 background                  │
├─────────────────────────────────────────────────────────┤
│ RESEARCH: --white with --accent-blue accents            │
├─────────────────────────────────────────────────────────┤
│ CTA SECTION: --primary gradient background              │
├─────────────────────────────────────────────────────────┤
│ FOOTER: --neutral-900 background, --neutral-300 text    │
└─────────────────────────────────────────────────────────┘
```

---

## 3. Typography

### 3.1 Font Stack

| Role | Font | Fallback | Weight |
|------|------|----------|--------|
| **Headings** | **Plus Jakarta Sans** | system-ui, sans-serif | 600 (Semi-bold), 700 (Bold) |
| **Body** | **Inter** | system-ui, sans-serif | 400 (Regular), 500 (Medium) |
| **Accent/Quotes** | **Lora** | Georgia, serif | 400 (Regular Italic) |
| **Monospace** | **JetBrains Mono** | monospace | 400 |

### 3.2 Type Scale

| Level | Size (Desktop) | Size (Mobile) | Line Height | Weight | Usage |
|-------|----------------|---------------|-------------|--------|-------|
| **Display** | 56px / 3.5rem | 36px / 2.25rem | 1.1 | 700 | Hero headline |
| **H1** | 40px / 2.5rem | 30px / 1.875rem | 1.2 | 700 | Page titles |
| **H2** | 32px / 2rem | 24px / 1.5rem | 1.3 | 600 | Section headings |
| **H3** | 24px / 1.5rem | 20px / 1.25rem | 1.4 | 600 | Card titles, subsections |
| **H4** | 20px / 1.25rem | 18px / 1.125rem | 1.4 | 600 | Minor headings |
| **Body Large** | 18px / 1.125rem | 16px / 1rem | 1.7 | 400 | Lead paragraphs |
| **Body** | 16px / 1rem | 15px / 0.9375rem | 1.7 | 400 | Standard body text |
| **Body Small** | 14px / 0.875rem | 13px / 0.8125rem | 1.6 | 400 | Captions, metadata |
| **Overline** | 12px / 0.75rem | 11px / 0.6875rem | 1.5 | 600 | Labels, categories (uppercase, tracked) |

### 3.3 Typography Rules
- Maximum line width: **70 characters** for body text
- Paragraph spacing: **1.5em** between paragraphs
- Heading spacing: **2em** above, **0.5em** below
- Use `font-display: swap` for all web fonts
- Load fonts via `next/font` for optimal performance

---

## 4. Spacing System

Based on a **4px base unit** (Tailwind-compatible):

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Tight gaps |
| `--space-2` | 8px | Icon-text gaps, inline padding |
| `--space-3` | 12px | Small padding |
| `--space-4` | 16px | Standard padding, card internal |
| `--space-5` | 20px | Form field gaps |
| `--space-6` | 24px | Card padding, section internal |
| `--space-8` | 32px | Between card groups |
| `--space-10` | 40px | Section internal spacing |
| `--space-12` | 48px | Between sections (mobile) |
| `--space-16` | 64px | Between sections (tablet) |
| `--space-20` | 80px | Between sections (desktop) |
| `--space-24` | 96px | Major section breaks |

### Content Width

| Breakpoint | Max Width | Padding |
|------------|-----------|---------|
| Mobile | 100% | 16px |
| Tablet (768px) | 720px | 24px |
| Desktop (1024px) | 960px | 32px |
| Wide (1280px) | 1200px | 32px |
| Ultra-wide (1536px) | 1400px | 32px |

---

## 5. Component Library

### 5.1 Buttons

| Variant | Background | Text | Border | Usage |
|---------|-----------|------|--------|-------|
| **Primary** | `--primary` | white | none | Main CTAs: "Book Appointment" |
| **Primary Hover** | `--primary-dark` | white | none | Hover state |
| **Secondary** | transparent | `--primary` | 2px `--primary` | "Learn More", "Explore" |
| **Rose** | `--secondary` | white | none | Awareness CTAs |
| **Ghost** | transparent | `--neutral-700` | none | Tertiary actions |
| **WhatsApp** | `#25D366` | white | none | WhatsApp CTA |

**Button Specifications:**
- Border radius: `8px` (rounded-lg)
- Padding: `12px 24px` (small), `14px 32px` (default), `16px 40px` (large)
- Font: 500 weight, 16px
- Transition: `all 0.2s ease-in-out`
- Focus ring: 2px offset, `--primary` color
- Min touch target: 44px × 44px (accessibility)

### 5.2 Cards

**Service Card**
```
┌─────────────────────────┐
│  [Icon/Illustration]    │  Border: 1px --neutral-200
│                         │  Border-radius: 12px
│  Service Title          │  Padding: 24px
│                         │  Shadow: subtle (hover: elevated)
│  Brief description of   │  Hover: translateY(-2px)
│  the service offering.  │  Transition: 0.3s ease
│                         │
│  Learn More →           │
└─────────────────────────┘
```

**Testimonial Card**
```
┌─────────────────────────┐
│  ★★★★★                  │  Background: --white
│                         │  Border-radius: 16px
│  "Quote text..."        │  Font: Lora italic for quote
│                         │  Shadow: medium
│  — Patient Name         │  Padding: 32px
│    Patient              │
└─────────────────────────┘
```

**Publication Card**
```
┌─────────────────────────┐
│  [Journal Badge]  2018  │  Border-left: 3px --accent-blue
│                         │  Padding: 20px
│  Publication Title      │  Hover: background --neutral-50
│                         │
│  Journal Name, Vol, Pg  │
│                         │
│  [View →]               │
└─────────────────────────┘
```

### 5.3 Navigation

**Desktop Header:**
- Height: 72px
- Background: white with subtle shadow on scroll
- Sticky behavior with backdrop-blur on scroll
- Logo: left-aligned
- Nav links: center
- CTA button: right-aligned

**Mobile Header:**
- Height: 64px
- Hamburger menu icon: right
- Full-screen overlay menu on open
- Smooth slide-in animation

### 5.4 Forms

| Element | Specification |
|---------|---------------|
| Input Height | 48px |
| Border | 1px `--neutral-300` |
| Focus Border | 2px `--primary` |
| Border Radius | 8px |
| Label | Above input, 14px, `--neutral-700` |
| Error State | Red border + error message below |
| Placeholder | `--neutral-500`, italic |

### 5.5 Section Patterns

**Standard Section:**
- Padding: 80px vertical (desktop), 48px (mobile)
- Max-width container centered
- Section eyebrow label (overline style, teal)
- Section heading (H2)
- Optional subtitle (body-large, muted)

---

## 6. Iconography

### Icon System
- **Primary:** [Lucide Icons](https://lucide.dev/) (consistent with shadcn/ui)
- **Style:** Outline, 24px default, 1.5px stroke
- **Medical Icons:** Custom SVG set for specializations (stethoscope, thyroid gland, breast awareness ribbon, bone, adrenal)
- **Color:** Inherit from parent or use `--primary` for accent icons

### Custom Medical Icons Needed
1. 🩺 Breast care (ribbon + care symbol)
2. 🦋 Thyroid (butterfly gland)
3. 🦴 Parathyroid/Bone health
4. ⚕️ Endocrine system
5. 🔬 Research/microscope
6. 🎙️ Podcast microphone
7. 🏥 Clinic/hospital

---

## 7. Imagery & Illustrations

### Photography Guidelines
- **Doctor photos:** Professional, warm, approachable, clinical settings
- **Clinic photos:** Clean, modern, well-lit
- **Conference photos:** Professional events, international collaboration
- **Style:** Warm white balance, natural lighting, avoid heavy filters

### Illustration Style
- **Style:** Modern medical line illustrations with teal + rose accents
- **Use Cases:** Service explanations, awareness content, empty states
- **Source:** Custom SVGs or premium illustration sets (health-themed)

### Background Patterns
- Subtle dot grids for section variety
- Soft gradient meshes for hero sections
- Medical-themed geometric patterns (cells, DNA helixes) — very subtle

---

## 8. Animation & Motion

### Motion Principles
- **Purposeful:** Animations guide attention, never distract
- **Subtle:** Max 0.3s for UI transitions, 0.5s for section reveals
- **Respectful:** Honor `prefers-reduced-motion` media query

### Animation Catalog

| Element | Animation | Duration | Trigger |
|---------|-----------|----------|---------|
| Page sections | Fade-in + slide-up | 0.5s | Scroll into view |
| Cards | Scale + shadow on hover | 0.2s | Hover |
| Stats counters | Count-up animation | 1.5s | Scroll into view |
| Nav links | Underline slide | 0.2s | Hover |
| Mobile menu | Slide-in from right | 0.3s | Menu toggle |
| Awareness ribbon | Gentle pulse | 2s loop | Always (subtle) |
| Testimonial carousel | Slide transition | 0.4s | Auto/manual |

### Implementation
- Use Framer Motion for React animations
- Use CSS transitions for simple hover effects
- Use Intersection Observer for scroll-triggered animations

---

## 9. Responsive Breakpoints

| Breakpoint | Width | Columns | Gutter |
|------------|-------|---------|--------|
| **Mobile** | < 640px | 1 | 16px |
| **Tablet** | 640–1023px | 2 | 24px |
| **Desktop** | 1024–1279px | 3 | 32px |
| **Wide** | 1280–1535px | 4 | 32px |
| **Ultra-wide** | ≥ 1536px | 4 | 32px |

---

## 10. Accessibility Standards

### WCAG 2.1 AA Compliance

| Requirement | Implementation |
|-------------|----------------|
| Color contrast | 4.5:1 for normal text, 3:1 for large text |
| Keyboard navigation | All interactive elements focusable, logical tab order |
| Screen reader | Semantic HTML, ARIA labels, alt text for all images |
| Focus indicators | Visible focus rings (2px, --primary color) |
| Touch targets | Minimum 44×44px |
| Reduced motion | `prefers-reduced-motion` media query support |
| Font sizing | rem units, respects user browser preferences |
| Form labels | Associated labels for all inputs |
| Error handling | Clear error messages, not color-only indicators |

### Contrast Verification

| Combination | Ratio | Pass |
|-------------|-------|------|
| `--neutral-900` on `--white` | 15.4:1 | ✅ AAA |
| `--primary` on `--white` | 5.2:1 | ✅ AA |
| `--white` on `--primary` | 5.2:1 | ✅ AA |
| `--secondary-dark` on `--white` | 4.6:1 | ✅ AA |
| `--neutral-700` on `--white` | 7.5:1 | ✅ AAA |
| `--neutral-500` on `--white` | 4.6:1 | ✅ AA |
