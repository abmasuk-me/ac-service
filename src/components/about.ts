import { applyTranslations } from '../i18n';
import { reveal, countUp } from '../animations/scroll';

type Stat = { key: string; n: number; suffix: string; literal?: boolean };
const STATS: Stat[] = [
  { key: 'years', n: 5, suffix: '+' },
  { key: 'technicians', n: 30, suffix: '+' },
  { key: 'response', n: 100, suffix: '%' },
  { key: 'availability', n: 0, suffix: '24/7', literal: true },
];

export function renderAbout(): string {
  const cards = STATS.map(
    (s) => `
      <div class="stat-card js-stat-card">
        <span class="stat-card__value">
          ${s.literal ? s.suffix : `<span class="js-stat-num" data-target="${s.n}">0</span><span>${s.suffix}</span>`}
        </span>
        <span class="stat-card__label" data-i18n="about.stats.${s.key}.label"></span>
      </div>
    `
  ).join('');

  return `
    <section id="about" class="section relative">
      <div class="container-x">
        <div class="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div class="lg:col-span-7 js-about-copy">
            <span class="eyebrow" data-i18n="about.eyebrow"></span>
            <h2 class="heading-section mt-3" data-i18n="about.title"></h2>
            <div class="mt-6 space-y-4 text-[color:var(--color-ink-muted)] text-base md:text-lg leading-relaxed">
              <p data-i18n="about.p1"></p>
              <p data-i18n="about.p2"></p>
              <p data-i18n="about.p3"></p>
            </div>
          </div>
          <div class="lg:col-span-5 grid grid-cols-2 gap-3 md:gap-4">
            ${cards}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initAbout(): void {
  const root = document.getElementById('about');
  if (!root) return;
  applyTranslations(root);

  reveal('.js-about-copy > *, .js-stat-card', { y: 20, stagger: 0.08 });

  root.querySelectorAll<HTMLElement>('.js-stat-num').forEach((el) => {
    const target = Number(el.dataset.target ?? '0');
    countUp(el, target);
  });
}
