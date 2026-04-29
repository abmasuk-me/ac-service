# REQUIREMENTS.md — AC Service Landing Page

Product spec for the HVAC + Electrical services landing page. This is the source of truth for **what** to build. For **how**, see `CLAUDE.md`.

---

## 1. Business Context

**Company:** HVAC + Electrical Services provider
**Region:** Saudi Arabia (KSA), nationwide service coverage
**Audience:** Homeowners, tenants, small businesses
**Conversion goal:** Phone call or WhatsApp message to book a service. Form submission is secondary.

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

### 3.1 Preloader

- Full-screen overlay shown on first paint
- 3D animation theme: HVAC mechanical (rotating fan / compressor / interlocking gears)
- Premium feel — **not** a generic spinner
- Smooth fade-out into the homepage
- Skip on subsequent visits within session (use `sessionStorage` flag)
- Total visible duration: 1.5–3s max
- Reduced-motion: replace with static branded splash + 600ms fade

### 3.2 Hero

**Layout (desktop):** Two columns. Left: 3D animated logo (slow float + rotation). Right: heading, rotating keyword, CTAs, contact strip.
**Layout (mobile):** Stacked. 3D logo above text, smaller scale.

**Headline:** Strong value statement (e.g. "Premium HVAC & Electrical Service. Available 24/7 Across Saudi Arabia.")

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

- Company story (2–3 short paragraphs)
- Trust elements as stat cards:
  - Years of service (e.g. "10+ years")
  - Certified technicians count
  - Fast response guarantee (e.g. "Within 60 min in major cities")
- Subtle parallax on background image
- Scroll-reveal on stat cards (stagger)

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
- Fast service response (e.g. "60-min arrival in Riyadh, Jeddah, Dammam")
- Affordable, transparent pricing
- Certified technicians
- 24/7 emergency support
- Saudi-wide service coverage
- Warranty / guarantee on work

### 3.7 Service Request Form

**Fields:**
- Name (required)
- Phone (required, KSA format `+966 ...` validation)
- Location / city (required, dropdown of major cities + "Other")
- Service type (dropdown — populates from §1 service list)
- Description / additional details (textarea, optional)

**Behavior:**
- Real-time field validation, inline error messages
- Submit button disabled until valid
- Success animation (checkmark draw + confirmation message)
- No backend wired in scope — form should `console.log` payload + show success state
- Add a `data-formspree` or similar hook for easy backend swap later

### 3.8 Testimonials

- Slider format (1 review at a time on mobile, 2–3 on desktop)
- Realistic Saudi-context customer reviews (real or clearly-marked sample copy)
- Star rating, customer name, city, service type
- Auto-advance every 6s, pausable on hover
- Animated transition between slides
- Both EN and AR versions of every testimonial

### 3.9 Location

- Map placeholder (styled like Google Maps) — can use static Mapbox-style image or actual embed
- Service coverage description
- Cities list: Riyadh, Jeddah, Mecca, Medina, Dammam, Khobar, Taif, Tabuk, Abha, plus "and more across KSA"

### 3.10 Contact

**Must include:**
- Click-to-call phone button (large, prominent)
- WhatsApp CTA
- Email (mailto link)
- Address
- Working hours (note: 24/7 emergency)

**Visual feel:** Like an emergency service contact panel — high contrast, single clear primary action

### 3.11 Footer

- Logo
- Service quick links
- Legal placeholder (Terms, Privacy)
- Social links
- Copyright + CR / VAT number placeholder

---

## 4. Cross-Cutting Requirements

### 4.1 Persistent Floating CTAs

- **Sticky Call Now button** — bottom-right (LTR) / bottom-left (RTL), visible on every viewport at every scroll position
- **Sticky WhatsApp button** — adjacent to Call button
- Hide both only when the contact form / contact section is fully in view
- Animated entrance after preloader fades

### 4.2 Animation Inventory

- Preloader 3D scene (Three.js)
- Hero 3D logo (Three.js, dynamic import, loads after preloader)
- Hero rotating keywords (GSAP timeline)
- Background motion gradient (CSS or canvas)
- Scroll-reveal on every section (GSAP ScrollTrigger, stagger)
- Service card 3D tilt (VanillaTilt)
- Parallax on About + Projects backgrounds
- Smooth scroll (Lenis)
- Page transitions (fade, GSAP)
- Micro-interactions on every button (scale + glow on hover, press state)
- Form success animation
- Language switch animation

### 4.3 Performance

- LCP < 2.0s on simulated 4G
- Total JS < 200KB gzipped initial; Three.js code-split and lazy
- Lighthouse: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- Images: AVIF/WebP, responsive `srcset`, explicit dimensions, lazy below the fold
- Fonts: `font-display: swap`, preload primary weights only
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

The site **must rank on Google** for "AC repair Saudi Arabia", "HVAC services Riyadh", "emergency AC repair Jeddah", and equivalent Arabic queries. Goal: appear in local search + Google Maps.

**On-page SEO:**
- Unique `<title>` and `<meta description>` per locale (EN + AR), keyword-targeted, ≤ 60 / 160 chars
- Semantic HTML5: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, proper heading hierarchy (one `<h1>`, descending order, no skipped levels)
- Descriptive, keyword-rich `<h1>`–`<h3>` (e.g. "24/7 Emergency AC Repair in Saudi Arabia")
- Image `alt` text in both locales, descriptive (not "image1.jpg")
- Internal anchor links between sections with descriptive text
- URLs lowercase, hyphenated, no query strings on the landing page
- Compress + serve AVIF/WebP for fast LCP (Google ranks Core Web Vitals)

**Structured data (JSON-LD):**
- `LocalBusiness` (or `HVACBusiness`) schema with: name, description, telephone, email, address (PostalAddress), geo coords, areaServed (Saudi Arabia + city list), openingHours `Mo-Su 00:00-23:59`, priceRange, image, logo, sameAs (social links)
- `Service` schema for each of the 9 services
- `AggregateRating` + `Review` schema once real testimonials exist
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

## 7. Open Questions for the User

These need answers before final content + brand work:

1. Brand color palette (or logo files to extract from)?
2. Real phone number, WhatsApp number, email address, physical address?
3. Years in business, exact technician count, response time guarantee?
4. Do you have real customer testimonials, or use clearly-marked sample copy?
5. Do you have project / work photos? If not, use stock + flag.
6. Working hours — confirm 24/7 emergency, regular hours for non-emergency?
7. CR (Commercial Registration) and VAT numbers for footer?
8. Social media handles?
9. Form destination — Formspree, Web3Forms, or just `console.log` for now?
10. Preloader: Three.js (premium, ~150KB) or Lottie (lighter, ~30KB)?
