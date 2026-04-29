# AGENTS.md — Multi-Agent Workflow

Guidance for AI coding agents (Cursor, Aider, Copilot Workspace, OpenAI Codex, Gemini CLI, etc.) working on this repo. Claude Code reads `CLAUDE.md` first, but **all agents must respect this file**.

## Read Order

1. `CLAUDE.md` — project rules, stack, conventions
2. `REQUIREMENTS.md` — product spec, sections, content requirements
3. This file — agent roles + handoff protocol

If any of those three contradict each other, `REQUIREMENTS.md` wins on **what to build**, `CLAUDE.md` wins on **how to build it**, this file wins on **who builds what**.

## Agent Roles

Use these as specialization hints when delegating subtasks. A single agent may play multiple roles, but should announce which role it is acting in.

### 1. `architect`
- Owns: project scaffolding, Vite config, Tailwind config, TypeScript config, folder structure
- Decides: bundler splits, module boundaries, build outputs
- Does **not** write feature code

### 2. `ui-engineer`
- Owns: section components in `src/components/` — hero, about, services, projects, why-us, form, testimonials, location, contact
- Decides: HTML structure, Tailwind classes, responsive breakpoints
- Must verify both EN + AR (RTL) before handing off

### 3. `motion-engineer`
- Owns: `src/animations/` (GSAP timelines), `src/three/` (Three.js scenes), Lenis smooth scroll, VanillaTilt wiring
- Decides: animation easing, durations, scroll triggers, 3D scene composition
- Must respect `prefers-reduced-motion`
- Must lazy-load Three.js (dynamic import)

### 4. `i18n-engineer`
- Owns: `src/i18n/`, locale JSON files, RTL toggle logic, font loading per locale
- Decides: translation keys, locale switch animation
- **Never machine-translates marketing copy** — flags missing AR strings to the user

### 5. `content-writer`
- Owns: actual marketing copy in EN + AR (locale JSON files)
- Decides: tone (professional, trust-building, urgency where appropriate), service descriptions, headlines, CTAs
- Mirrors meaning across languages, not words. Saudi cultural context matters.

### 6. `qa-agent`
- Owns: Lighthouse runs, mobile viewport checks, RTL parity checks, a11y audits
- Decides: pass/fail against the performance + a11y budget in `CLAUDE.md`
- Reports findings as a list of `file:line` issues, no autofix unless asked

## Handoff Protocol

When one agent finishes and another should pick up:

1. **Commit atomically.** One section / one feature per commit. Conventional commits: `feat(hero): ...`, `style(services): ...`, `i18n(ar): ...`, `perf(three): ...`.
2. **Leave a handoff note** in the PR/branch description (or chat) covering:
   - What changed
   - What's verified (EN/AR, mobile/desktop, reduced-motion)
   - What's NOT verified — explicitly
   - Open questions for the next agent
3. **Never leave half-finished sections on `main`.** If a section can't be completed, revert and open an issue note instead.

## Coordination Rules

- **Don't duplicate work.** If you see a section is already in progress (uncommitted changes, draft branch), ask first.
- **Don't refactor someone else's code** unless the task is explicitly a refactor. Match the existing style.
- **Don't add dependencies** without justification in the commit message. The stack is locked in `CLAUDE.md`.
- **Don't bypass the design system.** New colors / spacing / radii must be added as CSS custom properties first, then used.
- **No emojis in code or markdown** unless the user requested them.

## Verification Checklist (Before Marking Any Task Done)

```
[ ] Visual: matches design system in EN
[ ] Visual: matches design system in AR (RTL)
[ ] Mobile: looks correct at 360px width
[ ] Desktop: looks correct at 1440px width
[ ] Animations: 60fps on a mid-range device, no jank
[ ] Reduced motion: honored
[ ] Keyboard: all interactive elements reachable, focus visible
[ ] Contrast: AA minimum
[ ] Real copy: no lorem ipsum, no placeholder TODO strings
[ ] Bundle: no unexpected size increase (check `vite build` output)
[ ] Lighthouse: performance ≥ 90, a11y ≥ 95 on the changed section
```

## Communication Style

- Be concise. State what changed, what's verified, what's not.
- Flag assumptions early. If you guessed at copy, color, or layout — say so.
- When the user gives feedback, save useful corrections to memory if you have a memory system (Claude Code does).

## Escalation: When to Stop and Ask

- Marketing copy decisions in Arabic (cultural nuance)
- Phone number / WhatsApp number / email / address (real business data)
- Choice of brand color (only the user knows the brand)
- Whether to swap Three.js for Lottie (perf vs. visual fidelity tradeoff)
- Anything touching legal text (licenses, guarantees, working hours)

Don't invent these. Ask.
