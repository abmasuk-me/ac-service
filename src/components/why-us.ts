import { applyTranslations } from '../i18n';
import { slideReveal, lineReveal } from '../animations/scroll';

const REASONS = [
  { key: 'response', icon: iconCheck() },
  { key: 'team', icon: iconTeam() },
  { key: 'always', icon: iconClock() },
  { key: 'experience', icon: iconShield() },
  { key: 'pricing', icon: iconTag() },
  { key: 'warranty', icon: iconAward() },
] as const;

export function renderWhyUs(): string {
  const cards = REASONS.map(
    (r) => `
      <div class="reason-card js-reason-card">
        <div class="reason-card__icon" aria-hidden="true">${r.icon}</div>
        <h3 class="reason-card__title" data-i18n="whyUs.items.${r.key}.title"></h3>
        <p class="reason-card__desc" data-i18n="whyUs.items.${r.key}.description"></p>
      </div>
    `
  ).join('');

  return `
    <section id="why-us" class="section relative">
      <div class="why-us-bg" aria-hidden="true"></div>
      <div class="container-x relative">
        <div class="text-center max-w-3xl mx-auto">
          <span class="eyebrow" data-i18n="whyUs.eyebrow"></span>
          <h2 class="heading-section mt-3" data-i18n="whyUs.title"></h2>
        </div>
        <div class="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          ${cards}
        </div>
      </div>
    </section>
  `;
}

export function initWhyUs(): void {
  const root = document.getElementById('why-us');
  if (!root) return;
  applyTranslations(root);
  lineReveal('#why-us .heading-section', { stagger: 0.08 });
  slideReveal('.js-reason-card', { from: 'alternate', stagger: 0.08, distance: 60, root });
}

function iconCheck(): string {
  return svg(`<circle cx="12" cy="12" r="9"/><polyline points="9,12 11,14 15,9"/>`);
}
function iconTeam(): string {
  return svg(`<circle cx="9" cy="9" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="8" r="2.5"/><path d="M14 16c1-2 3-3 5-3s2 1 2 3"/>`);
}
function iconClock(): string {
  return svg(`<circle cx="12" cy="12" r="9"/><polyline points="12,7 12,12 15,14"/>`);
}
function iconShield(): string {
  return svg(`<path d="M12 2l8 4v6c0 5-4 9-8 10c-4-1-8-5-8-10V6z"/><polyline points="9,12 11,14 15,10"/>`);
}
function iconTag(): string {
  return svg(`<path d="M20 12L12 20l-9-9V3h8z"/><circle cx="7" cy="7" r="1.4" fill="currentColor"/>`);
}
function iconAward(): string {
  return svg(`<circle cx="12" cy="9" r="6"/><polyline points="8,13 7,21 12,18 17,21 16,13"/>`);
}
function svg(inner: string): string {
  return `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}
