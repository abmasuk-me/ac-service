# REQUIREMENTS.md — AB Cooling and Appliance Services

Product spec for the HVAC + Electrical services landing page. This is the source of truth for **what** to build. For **how**, see `CLAUDE.md`.

---

## 1. Business Context

**Company:** AB Cooling and Appliance Services
**Slogan:** Comfort You Deserve, Service You Can Trust.
**Motto:** Reliable Service, Lasting Comfort.
**Promise:** Fast, Honest, Professional — Every Time.

**Region:** Muhayil, Asir Province, Saudi Arabia — service coverage **all over the city** (and surrounding areas)
**Audience:** Homeowners, tenants, small businesses
**Conversion goal:** Phone call or WhatsApp message to book a service. Form submission is secondary.

### Contact (locked)

- **Phone / WhatsApp:** `+966 55 964 3637`
- **Email:** `abu.bakkar.ac.service@gmail.com`
- **Address:** Muhayil, Asir Province, Saudi Arabia
- **Hours:** 24/7 — emergency and regular service

### Trust Stats (locked)

- **5 years** in business
- **30+** certified technicians
- **100%** response rate
- Real customer testimonials available (provided separately)
- Project / work photos available (provided separately)

### Brand Identity

- **Logo:** Provided (`AB` wordmark with house silhouette, snowflake on `B`, electrical plug curl) — see `public/images/logo.*`
- **Brand colors (extracted from logo):**
  - Deep Navy `#0F2A47` (primary text / dark surfaces)
  - Mid Blue `#1E5BA8` (primary accent)
  - Sky Blue `#4FA8E0` (secondary accent / highlights)
  - White `#FFFFFF` (surfaces)
  - Use Tailwind CSS custom properties; finalize exact hex by sampling the logo file
- **Vibe:** Cool, premium, trustworthy — leans into the cooling / comfort metaphor

### Service Catalog

**HVAC**
- AC Repair
- AC Installation
- Gas Refill (refrigerant)
- Maintenance & Servicing
- Emergency AC Repair (24/7)
- Refrigerator Repair

**Electrical**
- Light Installation & Repair
- Fan Repair
- TV Repair
- Wiring & Rewiring (incl. troting / conduit work)
- General Home Electrical Maintenance

---

## 2. Multilingual Requirements (CRITICAL)

| Requirement | Detail |
|---|---|
| Languages | English (default) + Arabic |
| Direction | LTR for EN, full RTL for AR |
| Toggle | Header control, persistent across visits |
| Storage | `localStorage` key `ac-lang`, values `en` \| `ar` |
| Switch UX | Smooth animated transition, no full page reload |
| Fonts | Inter (EN), IBM Plex Sans Arabic or Tajawal (AR) |
| Numerals | Eastern Arabic (٠-٩) in AR mode for body copy; Western for `tel:` links and form inputs |
| Copy | Hand-written marketing copy in both languages, mirrored in meaning not words |

---

## 3. Section-by-Section Spec

### 3.1 Preloader (Lottie — locked)

- Full-screen overlay shown on first paint
- **Implementation: Lottie** (using `lottie-web` or `@lottiefiles/lottie-player`) — chosen over Three.js for performance (~30KB vs ~150KB)
- Animation theme: HVAC mechanical — rotating fan / compressor / cooling waves / snowflake (matches the snowflake on the AB logo)
- Source the Lottie JSON from LottieFiles (search "AC", "fan", "cooling", "snowflake") — pick one that can be color-tinted to brand navy/blue
- Logo (AB wordmark) overlaid below the animation
- Premium feel — **not** a generic spinner
- Smooth fade-out into the homepage
- Skip on subsequent visits within session (`sessionStorage` flag `ac-preloaded`)
- Total visible duration: 1.5–3s max
- Reduced-motion: replace with static branded splash (logo + tagline) + 600ms fade

### 3.2 Hero

**Layout (desktop):** Two columns. Left: animated AB logo (CSS/SVG float + subtle rotation, **no Three.js** — keeps bundle lean). Right: heading, rotating keyword, CTAs, contact strip.
**Layout (mobile):** Stacked. Logo above text, smaller scale.

**Logo treatment:** Use the provided AB logo SVG. Animate with GSAP — slow float (translateY ±8px), gentle tilt (±3deg), soft drop shadow that pulses. Snowflake on the `B` rotates slowly (continuous, 20s loop). Optional: subtle radial glow behind the logo in brand sky-blue.

**Headline (EN):** "Comfort You Deserve, Service You Can Trust." (uses the slogan)
**Sub-headline (EN):** "24/7 HVAC & Electrical Services in Muhayil, Asir — fast, honest, professional every time."

**Headline (AR):** Hand-translated equivalent (flag for user/translator review before ship)

**Rotating keywords / typing animation cycles through:**
- "Fast Repair"
- "24/7 Emergency Service"
- "Trusted in Saudi Arabia"
- "Expert Technicians"

**Background:** Subtle motion gradient + floating particles or HVAC-themed shapes
**Primary CTA:** Call Now (`tel:` link, prominent)
**Secondary CTA:** WhatsApp (`https://wa.me/...` with prefilled message)
**Contact strip below CTAs:** Phone, WhatsApp, Email (each clickable)

### 3.3 About

- Company story (2–3 short paragraphs) — emphasize 5 years of trusted service in Muhayil & Asir Province, family-run reliability, the brand promise: "Fast, Honest, Professional — Every Time"
- Trust elements as stat cards (locked values):
  - **5+ Years** of service
  - **30+** Certified Technicians
  - **100%** Response Rate
  - **24/7** Availability
- Subtle parallax on background image
- Scroll-reveal on stat cards (stagger)
- Stat numbers count up on scroll into view (GSAP)

### 3.4 Services (CORE)

Grid of service cards covering all 9 categories listed in §1.

**Each card includes:**
- Icon (Lucide or custom SVG)
- Service name
- 1–2 sentence description
- "Request Service" button → opens booking form prefilled with that service

**Effects:**
- 3D tilt on hover (VanillaTilt, max 10° rotation)
- Glow / depth on hover
- Glassmorphism card surface
- Stagger entrance animation on scroll

**Mobile:** Single column, tilt disabled (touch-hostile)

### 3.5 Work Showcase / Projects

- Section heading + intro line
- Grid OR carousel of past work (8–12 items)
- Before/After cards where photos exist
- Short caption per item
- Parallax image reveal on scroll
- Slight zoom-in on hover

### 3.6 Why Choose Us

Animated cards / icon grid covering:
- **100% response rate** — every call answered, every job confirmed
- **30+ certified technicians** ready across Asir Province
- **24/7 availability** — emergency and regular service, no surcharge surprises
- **5 years** of trusted local service in Muhayil
- Affordable, transparent pricing — fixed quotes, no hidden fees
- Warranty / guarantee on workmanship

### 3.7 Service Request Form

**Fields:**
- Name (required)
- Phone (required, KSA format `+966 ...` validation)
- Location / area (required) — text input or dropdown of Asir Province areas (Muhayil, Abha, Khamis Mushait, Bisha, Najran nearby, etc.) + "Other"
- Service type (dropdown — populates from §1 service catalog, all 9 services)
- Description / additional details (textarea, optional)

**Behavior:**
- Real-time field validation, inline error messages
- Submit button disabled until valid
- Success animation (checkmark draw + confirmation message)
- **Form submission for now:** `console.log` the payload + show success state. Also build a fallback "Continue on WhatsApp" button on success that opens `wa.me/966559643637` with the form contents prefilled — gives the user a working channel today even without a backend.
- Add a `data-formspree` (or Web3Forms) hook attribute slot for easy backend swap later

### 3.8 Testimonials

- Slider format (1 review at a time on mobile, 2–3 on desktop)
- **User has real testimonials** — provided separately, must be used (no invented reviews)
- Star rating, customer name, area, service type
- Auto-advance every 6s, pausable on hover
- Animated transition between slides
- Both EN and AR versions of every testimonial (translate carefully, preserve meaning)

### 3.9 Location

- Embedded Google Map centered on **Muhayil, Asir Province**
- Service coverage description: primary in Muhayil, full Asir Province coverage, surrounding areas on request
- Areas list: **Muhayil**, Abha, Khamis Mushait, Bisha, Tanomah, Al Namas, Sarat Abidah, plus "and surrounding cities in Asir"
- Note clearly: not a nationwide service — locally focused and proud of it (this is a trust signal, not a limitation)

### 3.10 Contact

**Must include (locked values):**
- Click-to-call phone button: `+966 55 964 3637` — `tel:+966559643637`
- WhatsApp CTA: `https://wa.me/966559643637?text=<prefilled greeting per locale>`
- Email: `abu.bakkar.ac.service@gmail.com` — `mailto:` link
- Address: Muhayil, Asir Province, Saudi Arabia
- Working hours: **24/7** — both emergency and regular service

**Visual feel:** Like an emergency service contact panel — high contrast, single clear primary action (Call Now)

### 3.11 Footer

- AB logo + slogan ("Comfort You Deserve, Service You Can Trust.")
- Service quick links (anchors to sections)
- Contact line (phone, WhatsApp, email)
- Legal placeholder (Terms, Privacy) — link to `#` until pages exist
- Social links (slot only — user to provide handles)
- Copyright `© AB Cooling and Appliance Services 2026`
- **CR / VAT number:** placeholder random number with `data-todo="replace-cr-vat"` attribute so it's easy to find later (user confirmed: "put random num will change later")

---

## 4. Cross-Cutting Requirements

### 4.1 Persistent Floating CTAs

- **Sticky Call Now button** — bottom-right (LTR) / bottom-left (RTL), visible on every viewport at every scroll position
- **Sticky WhatsApp button** — adjacent to Call button
- Hide both only when the contact form / contact section is fully in view
- Animated entrance after preloader fades

### 4.2 Animation Inventory

- **Preloader: Lottie** (locked) — HVAC mechanical / cooling theme, ~30KB
- Hero AB logo: SVG + GSAP (float, tilt, snowflake spin, drop-shadow pulse) — **no Three.js**
- Hero rotating keywords (GSAP timeline)
- Stat counter count-up on scroll (GSAP)
- Background motion gradient (CSS only — animated `linear-gradient` or `conic-gradient`)
- Scroll-reveal on every section (GSAP ScrollTrigger, stagger)
- Service card 3D tilt (VanillaTilt) — disabled on touch / reduced-motion
- Parallax on About + Projects backgrounds
- Smooth scroll (Lenis)
- Page transitions (fade, GSAP)
- Micro-interactions on every button (scale + glow on hover, press state)
- Form success animation (checkmark draw + confetti optional)
- Language switch animation (GSAP fade + dir flip)

### 4.3 Performance

- LCP < 2.0s on simulated 4G
- Total JS < 150KB gzipped initial (Lottie + GSAP + Lenis + i18next + app code) — easier without Three.js
- Lottie player loaded async, JSON fetched after initial paint
- Lighthouse: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- Images: AVIF/WebP, responsive `srcset`, explicit dimensions, lazy below the fold
- Fonts: `font-display: swap`, preload primary weights only (Inter 400/600, IBM Plex Sans Arabic 400/600)
- No layout shift (CLS = 0)

### 4.4 Accessibility

- Semantic HTML5 landmarks
- Keyboard navigable, visible focus rings
- Color contrast AA minimum
- `prefers-reduced-motion` respected (kill parallax + heavy timelines, keep fades)
- Alt text on every image, in both locales
- Form labels properly associated, errors announced via `aria-live`
- Skip-to-content link

### 4.5 Mobile Responsive (CRITICAL)

This is a **mobile-first** product — most KSA users land here from a phone in an emergency.

**Breakpoints:**
- 360px (small phone) — must look perfect, primary target
- 414px (large phone)
- 768px (tablet)
- 1024px (small laptop)
- 1440px (desktop)
- 1920px (large desktop)

**Rules:**
- Write base styles for 360px, layer up with `min-width` media queries
- Tap targets ≥ 44×44px (Apple HIG / WCAG)
- Sticky **Call Now** + **WhatsApp** buttons always visible on mobile, thumb-zone reachable (bottom-right LTR / bottom-left RTL)
- Hero CTA visible above the fold without scrolling on a 360×640 viewport
- Service cards: 1-column on mobile, 2 on tablet, 3 on desktop
- Disable 3D tilt on touch devices (it's hostile to scroll)
- Forms: native input types (`tel`, `email`) to trigger correct mobile keyboards
- No horizontal scroll, ever — test with `overflow-x: hidden` audit
- Fluid typography via `clamp()` — never fixed `px` for headings
- Test on real iOS Safari + Android Chrome before shipping (not just devtools)
- Verify both EN and AR (RTL) at every breakpoint

### 4.6 SEO & Google Discoverability (CRITICAL)

The site **must rank on Google** so customers searching for HVAC / electrical help in the area find AB Cooling first. Goal: appear in local search + Google Maps for Muhayil and surrounding Asir cities.

**Target keywords (primary):**
- EN: "AC repair Muhayil", "HVAC services Asir", "AC installation Abha", "emergency AC repair Khamis Mushait", "electrician Muhayil", "AC gas refill Asir", "fan repair Asir", "TV repair Muhayil"
- AR: "صيانة مكيفات محايل", "تكييف عسير", "تركيب مكيفات أبها", "كهربائي محايل", "صيانة طوارئ مكيفات"
- Brand: "AB Cooling", "AB Cooling Muhayil", "AB Appliance Services"

**On-page SEO:**
- Unique `<title>` and `<meta description>` per locale (EN + AR), keyword-targeted, ≤ 60 / 160 chars
  - EN title example: "AB Cooling — 24/7 AC & Electrical Services in Muhayil, Asir"
  - AR title example: "آب كولينج — خدمات تكييف وكهرباء ٢٤/٧ في محايل، عسير"
- Semantic HTML5: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, proper heading hierarchy (one `<h1>`, descending order, no skipped levels)
- Descriptive, keyword-rich `<h1>`–`<h3>` (e.g. "24/7 Emergency AC Repair in Muhayil, Asir Province")
- Image `alt` text in both locales, descriptive (not "image1.jpg")
- Internal anchor links between sections with descriptive text
- URLs lowercase, hyphenated, no query strings on the landing page
- Compress + serve AVIF/WebP for fast LCP (Google ranks Core Web Vitals)

**Structured data (JSON-LD) — locked values:**
- `LocalBusiness` / `HVACBusiness` schema:
  - `name`: "AB Cooling and Appliance Services"
  - `telephone`: `+966559643637`
  - `email`: `abu.bakkar.ac.service@gmail.com`
  - `address` (PostalAddress): Muhayil, Asir Province, Saudi Arabia, `addressCountry: SA`
  - `geo`: lat/lng of Muhayil (~18.5413° N, 42.0494° E — verify before ship)
  - `areaServed`: Muhayil, Abha, Khamis Mushait, Bisha, Asir Province
  - `openingHours`: `Mo-Su 00:00-23:59` (24/7)
  - `priceRange`: e.g. `$$`
  - `image`, `logo`, `sameAs` (social links — slot)
  - `slogan`: "Comfort You Deserve, Service You Can Trust."
- `Service` schema for each of the 9 services
- `AggregateRating` + `Review` schema using the real testimonials provided
- `FAQPage` schema if/when an FAQ section is added
- `BreadcrumbList` schema

**International / multilingual SEO:**
- `<html lang="en">` / `<html lang="ar" dir="rtl">` set correctly per locale
- `hreflang` tags: `en`, `ar`, and `x-default`
- Separate canonical URLs per locale (e.g. `/` and `/ar/` or `?lang=ar`)
- Arabic content must be real Arabic text (not images of text) so Google can index it

**Social / sharing:**
- Open Graph tags: `og:title`, `og:description`, `og:image` (1200×630), `og:url`, `og:locale` (`en_US` / `ar_SA`), `og:type=website`
- Twitter Card: `summary_large_image`
- Branded share image per locale

**Crawlability:**
- `robots.txt` allowing all crawlers, pointing to sitemap
- `sitemap.xml` with both locale versions and `<xhtml:link rel="alternate" hreflang>` entries
- `canonical` link tag on every page
- No JS-only content for critical text (Three.js / GSAP are decorative — copy must be in initial HTML for crawlers)

**Performance signals (Google Core Web Vitals):**
- LCP < 2.5s, INP < 200ms, CLS < 0.1
- Mobile-friendly per Google's mobile-friendly test
- HTTPS only

**Local search:**
- Add Google Business Profile setup to launch checklist (outside this repo, but flagged for the user)
- NAP (Name, Address, Phone) must be **identical** everywhere it appears on-site and across GBP / directories

**Verification & analytics (placeholders, to be filled by user):**
- Google Search Console verification meta tag slot
- Google Analytics 4 / GTM snippet slot
- Bing Webmaster verification slot

---

## 5. Content Requirements

- **All marketing copy must be hand-written**, persuasive, professional, trust-building, and Saudi-context-aware
- **No lorem ipsum, no placeholder TODO strings** at any point a section is marked done
- Arabic copy must be **mirrored in meaning, not machine-translated word-for-word**
- Tone: professional but approachable; emergency urgency where relevant (24/7 messaging)
- All numerical claims (years of service, response time, technician count) must come from the user — flag any guessed values explicitly

---

## 6. Out of Scope

- Backend, API, database
- CMS
- Authentication
- Online payment
- Multi-page routing (blog, careers, etc.)
- Admin dashboard
- Email/SMS sending integration (form submits to console for now)

---

## 7. Resolved Decisions

| # | Question | Answer |
|---|---|---|
| 1 | Brand colors | Extract from provided AB logo — Deep Navy `#0F2A47`, Mid Blue `#1E5BA8`, Sky Blue `#4FA8E0`, White |
| 2 | Phone / WhatsApp | `+966 55 964 3637` |
| 2 | Email | `abu.bakkar.ac.service@gmail.com` |
| 2 | Address | Muhayil, Asir Province, Saudi Arabia |
| 2 | Coverage | All over the city (Muhayil + Asir Province) |
| 3 | Years in business | 5 years |
| 3 | Technicians | 30+ |
| 3 | Response rate | 100% |
| 4 | Testimonials | Real ones provided by user |
| 5 | Project photos | Yes, real photos provided |
| 6 | Working hours | 24/7 — emergency AND regular service |
| 7 | CR / VAT | Random placeholder for now (user will replace later) — mark with `data-todo` |
| 8 | Brand identity | "AB Cooling and Appliance Services" — Slogan, Motto, Promise locked in §1 |
| 9 | Form destination | `console.log` + WhatsApp fallback button on success (no real backend yet) |
| 10 | Preloader | **Lottie** (locked) — HVAC mechanical theme, ~30KB |

## 8. Still Open (non-blocking)

These can ship with placeholders, user fills later:

- Social media handles (Instagram, Facebook, TikTok, X) — slot in footer + JSON-LD `sameAs`
- Google Maps embed coordinates (estimate from "Muhayil, Asir" — verify exact pin before launch)
- Google Search Console verification meta tag
- Google Analytics 4 measurement ID
- Real CR / VAT numbers (currently random placeholder)
- Final Arabic copy review by a native KSA Arabic speaker (we'll write a draft, user reviews)
