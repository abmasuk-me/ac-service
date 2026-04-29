# CLAUDE.md — AC Service (HVAC + Electrical) Landing Page

Project instructions for Claude Code working in this repo. Read this first.

## Project Snapshot

Production-grade, conversion-focused landing page for an HVAC + Electrical services company in **Saudi Arabia**. UI-only (no backend). Target: top-tier commercial service company quality — emergency-first, trust-heavy, mobile-first.

- **Audience:** Homeowners, tenants, small businesses in KSA
- **Languages:** English + Arabic (full RTL)
- **Surface:** Single-page landing site, deeply animated
- **Hosting target:** Static (Vercel / Netlify / Cloudflare Pages)

## Tech Stack (locked)

| Layer | Choice | Why |
|---|---|---|
| Build | **Vite** | Fast HMR, clean static output |
| Language | **Vanilla TypeScript** (ES modules) | "No heavy framework" requirement, but typed |
| Styling | **Tailwind CSS v4** + CSS logical properties | RTL via `dir` toggle, no duplicate CSS |
| Animation | **GSAP + ScrollTrigger** | Scroll reveals, parallax, hero |
| 3D | **Three.js** | Preloader + hero logo |
| Smooth scroll | **Lenis** | |
| Tilt | **VanillaTilt** | Service card hover |
| i18n | **i18next** + JSON locales | AR/EN swap, localStorage persist |
| Icons | **Lucide** | Tree-shaken SVG |
| Fonts | Inter (EN), IBM Plex Sans Arabic / Tajawal (AR) | |

**Do not introduce React/Vue/Svelte/Next.js.** This is intentional — keep the bundle lean and the output close to the metal.

## Project Structure

```
ac-service/
├── index.html
├── public/
│   ├── images/         # service photos, before/after
│   ├── models/         # .glb / .gltf for Three.js
│   └── fonts/
├── src/
│   ├── main.ts         # entry
│   ├── styles/
│   │   ├── main.css
│   │   └── tailwind.css
│   ├── components/     # one file per section (hero.ts, services.ts, ...)
│   ├── three/          # 3D scenes (preloader, hero-logo)
│   ├── animations/     # GSAP timelines
│   ├── i18n/
│   │   ├── index.ts
│   │   └── locales/{en,ar}.json
│   └── utils/
├── tailwind.config.ts
├── vite.config.ts
├── tsconfig.json
├── AGENTS.md
├── REQUIREMENTS.md
└── CLAUDE.md
```

## Design System

- **Vibe:** Premium industrial, glassmorphism, subtle neon/gradient highlights, soft shadows
- **Palette:** Deep navy / charcoal base, electric cyan or amber accent, white/glass surfaces. Pick once, apply via CSS custom properties.
- **Typography scale:** Fluid (`clamp()`), 1.25 ratio, 6 steps
- **Spacing:** 4px base
- **Radius:** 12–24px on cards, full-pill on CTAs
- **Motion:** Ease-out for entrances, ease-in-out for loops, 200–600ms range
- **Mobile-first.** Every section must look correct at 360px before desktop polish.

## RTL / Multilingual Rules

1. **Toggle `<html dir>` and `<html lang>`** — never hardcode `left`/`right` in CSS.
2. Use **logical properties**: `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start`.
3. Tailwind: prefer `ms-4` over `ml-4`, `pe-2` over `pr-2`, `start-0` over `left-0`.
4. **Persist** language choice to `localStorage` under key `ac-lang`.
5. Animate the language swap with a GSAP fade — **no full reload**.
6. Numbers: use Eastern Arabic numerals (٠١٢٣...) in AR mode where culturally appropriate (phone numbers stay Western).
7. Icons that imply direction (arrows, carets) must mirror in RTL.
8. **Test every section in both directions** before marking done.

## Conversion / UX Rules (non-negotiable)

- **Sticky "Call Now" + WhatsApp** floating buttons, visible on every viewport, every scroll position.
- Phone number is `tel:` linked everywhere it appears.
- WhatsApp links use `https://wa.me/<number>` with prefilled message.
- Hero CTA reachable in **≤1 thumb tap** on mobile.
- Emergency service messaging visible above the fold.
- All forms: real-time validation, no full-page errors.

## Performance Budget

- **LCP < 2.0s** on 4G mobile
- **JS bundle < 200KB gzipped** (Three.js is the budget hog — code-split it)
- **Lighthouse Performance ≥ 90**, Accessibility ≥ 95
- Lazy-load Three.js scenes (dynamic `import()`) — preloader scene loads immediately, hero logo defers until preloader fades
- Images: AVIF with WebP fallback, `loading="lazy"`, explicit width/height
- No layout shift (CLS = 0)

## Coding Conventions

- TypeScript `strict: true`. No `any` without a comment explaining why.
- One section per file in `src/components/`. Each exports an `init()` function called from `main.ts`.
- GSAP timelines live in `src/animations/`, imported into the section that needs them.
- Three.js scenes: separate files, dispose geometries/materials on cleanup.
- CSS: prefer Tailwind utilities; drop to custom CSS only for keyframes and complex gradients.
- **Comments:** only when WHY is non-obvious. No "// this section does X" noise.
- **Marketing copy is real, not lorem ipsum.** Write persuasive Saudi-context content. Mirror in Arabic — translate meaning, not words.

## Accessibility

- Semantic landmarks (`<header>`, `<main>`, `<section aria-labelledby="...">`, `<footer>`)
- All interactive elements keyboard-reachable, visible focus rings
- Color contrast ≥ 4.5:1 for body text, 3:1 for large text
- `prefers-reduced-motion`: kill parallax + heavy GSAP, keep fades only
- Alt text on every image (translated for AR)
- Form labels `<label for>` linked, `aria-invalid` on errors

## What "Done" Looks Like

A section is done when:
1. Visually matches the design system in **both EN and AR**
2. Animations fire on scroll without jank (60fps)
3. Mobile (360px) and desktop (1440px) both pass visual check
4. Lighthouse on the section passes performance + a11y budget
5. `prefers-reduced-motion` honored
6. Real copy in both locales (no `TODO` strings)

## Out of Scope (do not build)

- Backend / API / database
- CMS integration
- Authentication
- Payment
- Multi-page routing
- Blog
- Analytics dashboards (basic GA4 snippet is fine if requested)

## When Stuck

- Library docs: use Context7 MCP (`mcp__claude_ai_Context7__query-docs`) over web search
- 3D references: search Three.js examples / Sketchfab for compressor/fan models
- Arabic copy: never machine-translate marketing — ask the user

## Glossary

- **HVAC** = Heating, Ventilation, Air Conditioning (in this market: mostly AC)
- **KSA** = Kingdom of Saudi Arabia
- **RTL** = Right-to-left layout direction
