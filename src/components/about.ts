import { applyTranslations } from '../i18n';
import { reveal, countUp, lineReveal, slideReveal, scaleReveal } from '../animations/scroll';

type Stat = { key: string; n: number; suffix: string; literal?: boolean; icon: string };
const STATS: Stat[] = [
  { key: 'years', n: 5, suffix: '+', icon: iconCalendar() },
  { key: 'technicians', n: 30, suffix: '+', icon: iconUsers() },
  { key: 'response', n: 100, suffix: '%', icon: iconBolt() },
  { key: 'availability', n: 0, suffix: '24/7', literal: true, icon: iconClock() },
];

type Value = { key: string; icon: string };
const VALUES: Value[] = [
  { key: 'fast', icon: iconRocket() },
  { key: 'team', icon: iconBadge() },
  { key: 'pricing', icon: iconShield() },
  { key: 'care', icon: iconHeart() },
];

export function renderAbout(): string {
  const stats = STATS.map(
    (s) => `
      <div class="stat-card js-stat-card">
        <span class="stat-card__icon" aria-hidden="true">${s.icon}</span>
        <span class="stat-card__value">
          ${s.literal ? s.suffix : `<span class="js-stat-num" data-target="${s.n}">0</span><span>${s.suffix}</span>`}
        </span>
        <span class="stat-card__label" data-i18n="about.stats.${s.key}.label"></span>
      </div>
    `
  ).join('');

  const values = VALUES.map(
    (v) => `
      <article class="value-card js-value-card">
        <span class="value-card__icon" aria-hidden="true">${v.icon}</span>
        <h3 class="value-card__title" data-i18n="about.values.${v.key}.title"></h3>
        <p class="value-card__desc" data-i18n="about.values.${v.key}.description"></p>
      </article>
    `
  ).join('');

  return `
    <section id="about" class="section relative" itemscope itemtype="https://schema.org/LocalBusiness">
      <div class="about-bg" aria-hidden="true"></div>
      <div class="container-x relative">
        <header class="about-header js-about-copy">
          <span class="eyebrow" data-i18n="about.eyebrow"></span>
          <h2 class="heading-section mt-3" data-i18n="about.title" itemprop="name"></h2>
          <p class="about-lead mt-5" data-i18n="about.lead" itemprop="description"></p>
        </header>

        <div class="mt-10 md:mt-14 grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div class="lg:col-span-7 grid sm:grid-cols-2 gap-3 md:gap-4">
            ${values}
          </div>

          <div class="lg:col-span-5 grid grid-cols-2 gap-3 md:gap-4">
            ${stats}
          </div>
        </div>

        <article class="about-mission mt-10 md:mt-14 js-about-mission">
          <span class="about-mission__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M7 6c-2.5 0-4.5 2-4.5 4.5C2.5 13 4.5 15 7 15c.7 0 1.3-.1 1.9-.4C8.4 16.6 7 18 5 18.5c-.5.1-.9.6-.7 1.1.1.5.6.8 1.1.7C8.7 19.5 11 16.5 11 13V10.5C11 8 9 6 7 6zm10 0c-2.5 0-4.5 2-4.5 4.5C12.5 13 14.5 15 17 15c.7 0 1.3-.1 1.9-.4-.5 2-1.9 3.4-3.9 3.9-.5.1-.9.6-.7 1.1.1.5.6.8 1.1.7 3.3-.8 5.6-3.8 5.6-7.3V10.5C21 8 19 6 17 6z"/></svg>
          </span>
          <p class="about-mission__quote" data-i18n="about.mission.quote"></p>
          <cite class="about-mission__cite" data-i18n="about.mission.cite"></cite>
        </article>

        <div class="about-cta mt-8 md:mt-10 js-about-cta">
          <a href="#projects" class="btn btn-primary">
            <span data-i18n="about.ctaWork"></span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="about-cta__arrow"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
          </a>
          <a href="#contact" class="btn btn-secondary">
            <span data-i18n="about.ctaContact"></span>
          </a>
        </div>
      </div>
    </section>
  `;
}

export function initAbout(): void {
  const root = document.getElementById('about');
  if (!root) return;
  applyTranslations(root);

  lineReveal('#about .heading-section', { stagger: 0.08 });
  reveal('.js-about-copy .eyebrow, .js-about-copy .about-lead, .js-about-cta', { y: 20, stagger: 0.06 });
  slideReveal('.js-value-card', { from: 'alternate', stagger: 0.1, distance: 70 });
  scaleReveal('.js-stat-card', { from: 0.88, stagger: 0.08 });
  reveal('.js-about-mission', { y: 32 });

  root.querySelectorAll<HTMLElement>('.js-stat-num').forEach((el) => {
    const target = Number(el.dataset.target ?? '0');
    countUp(el, target);
  });
}

function svg(inner: string, size = 22): string {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

function iconRocket(): string {
  return svg(`<path d="M5 14l-2 5 5-2"/><path d="M14.5 4.5C16 3 19 3 19 3s0 3-1.5 4.5L9 17l-2-2 7.5-10.5z"/><circle cx="14" cy="9" r="1.5"/>`, 24);
}
function iconBadge(): string {
  return svg(`<circle cx="12" cy="9" r="5"/><polyline points="8,12 8,21 12,18 16,21 16,12"/>`, 24);
}
function iconShield(): string {
  return svg(`<path d="M12 2l8 4v6c0 5-4 9-8 10c-4-1-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/>`, 24);
}
function iconHeart(): string {
  return svg(`<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>`, 24);
}
function iconCalendar(): string {
  return svg(`<rect x="3" y="4" width="18" height="17" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/>`);
}
function iconUsers(): string {
  return svg(`<circle cx="9" cy="9" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="8" r="2.5"/><path d="M14 16c1-2 3-3 5-3s2 1 2 3"/>`);
}
function iconBolt(): string {
  return svg(`<polygon points="13,2 3,14 11,14 9,22 21,9 13,9"/>`);
}
function iconClock(): string {
  return svg(`<circle cx="12" cy="12" r="9"/><polyline points="12,7 12,12 15,14"/>`);
}
