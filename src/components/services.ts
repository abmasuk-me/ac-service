import VanillaTilt from 'vanilla-tilt';
import { gsap } from 'gsap';
import { applyTranslations, t } from '../i18n';
import { lineReveal, reveal } from '../animations/scroll';
import { whatsappLink } from '../utils/contact';

type ServiceKey =
  | 'acRepair'
  | 'acInstallation'
  | 'gasRefill'
  | 'refrigerator'
  | 'wiring'
  | 'fan'
  | 'light'
  | 'tv'
  | 'emergency';

const SERVICES: { key: ServiceKey; icon: string }[] = [
  { key: 'acRepair', icon: iconAc() },
  { key: 'acInstallation', icon: iconInstall() },
  { key: 'gasRefill', icon: iconGas() },
  { key: 'refrigerator', icon: iconFridge() },
  { key: 'wiring', icon: iconWiring() },
  { key: 'fan', icon: iconFan() },
  { key: 'light', icon: iconLight() },
  { key: 'tv', icon: iconTv() },
  { key: 'emergency', icon: iconEmergency() },
];

export function renderServices(): string {
  const cards = SERVICES.map(
    (s, i) => `
      <article class="service-card js-service-card" data-service-key="${s.key}" data-idx="${i}">
        <span class="service-card__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <div class="service-card__glow" aria-hidden="true"></div>
        <div class="service-card__icon" aria-hidden="true">${s.icon}</div>
        <h3 class="service-card__title" data-i18n="services.items.${s.key}.name"></h3>
        <p class="service-card__desc" data-i18n="services.items.${s.key}.description"></p>
        <button type="button" class="service-card__cta js-service-cta" data-service-key="${s.key}">
          <span data-i18n="services.cta"></span>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="service-card__arrow"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
        </button>
      </article>
    `
  ).join('');

  return `
    <section id="services" class="section relative">
      <div class="services-bg-tint" aria-hidden="true"></div>
      <div class="container-x relative">
        <div class="services-split">
          <aside class="services-side">
            <span class="eyebrow" data-i18n="services.eyebrow"></span>
            <h2 class="heading-section mt-3" data-i18n="services.title"></h2>
            <p class="services-side__sub mt-4" data-i18n="services.subtitle"></p>
            <div class="services-counter mt-8">
              <span class="services-counter__current js-services-current">01</span>
              <span class="services-counter__sep">/</span>
              <span class="services-counter__total">${String(SERVICES.length).padStart(2, '0')}</span>
            </div>
            <span class="services-counter__active mt-3" data-i18n="services.items.acRepair.name" id="services-active-name"></span>
          </aside>
          <div class="services-scroll">
            ${cards}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initServices(): void {
  const root = document.getElementById('services');
  if (!root) return;
  applyTranslations(root);

  lineReveal('#services .heading-section', { stagger: 0.08 });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = Array.from(root.querySelectorAll<HTMLElement>('.js-service-card'));

  reveal('.js-service-card', { y: 32, stagger: 0, root });

  const counterEl = root.querySelector<HTMLElement>('.js-services-current');
  const activeNameEl = root.querySelector<HTMLElement>('#services-active-name');

  if ('IntersectionObserver' in window && counterEl && activeNameEl) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = Number((entry.target as HTMLElement).dataset.idx ?? '0');
          counterEl.textContent = String(idx + 1).padStart(2, '0');
          const key = (entry.target as HTMLElement).dataset.serviceKey;
          if (key) {
            activeNameEl.dataset.i18n = `services.items.${key}.name`;
            activeNameEl.textContent = t(`services.items.${key}.name`);
          }
          gsap.fromTo(
            counterEl,
            { yPercent: 30, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.35, ease: 'power2.out', overwrite: true }
          );
        });
      },
      { threshold: 0.55, rootMargin: '-30% 0px -30% 0px' }
    );
    cards.forEach((c) => io.observe(c));
  }

  const isTouch = window.matchMedia('(hover: none)').matches;
  if (!isTouch && !reduce) {
    cards.forEach((el) => {
      VanillaTilt.init(el, {
        max: 6,
        speed: 600,
        glare: true,
        'max-glare': 0.14,
        scale: 1.01,
      });
    });
  }

  root.querySelectorAll<HTMLButtonElement>('.js-service-cta').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.serviceKey as ServiceKey | undefined;
      if (!key) return;
      const serviceName = t(`services.items.${key}.name`);
      const message = t('wa.service', { service: serviceName });
      window.open(whatsappLink(message), '_blank', 'noopener');
    });
  });
}

/* SVG icons — simple line style, currentColor */
function iconAc(): string {
  return svg(`<rect x="2" y="5" width="20" height="11" rx="2"/><line x1="2" y1="11" x2="22" y2="11"/><path d="M7 16v2"/><path d="M12 16v3"/><path d="M17 16v2"/><circle cx="6" cy="8" r="0.8" fill="currentColor"/>`);
}
function iconInstall(): string {
  return svg(`<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21l4-4 4 4"/><path d="M8 8h8"/><path d="M8 12h5"/>`);
}
function iconGas(): string {
  return svg(`<path d="M12 2v6"/><path d="M9 6c0 0 -3 2 -3 7a6 6 0 0 0 12 0c0-5 -3-7 -3-7"/><circle cx="12" cy="14" r="2.2"/>`);
}
function iconFridge(): string {
  return svg(`<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="5" y1="10" x2="19" y2="10"/><path d="M8 6v2"/><path d="M8 14v3"/>`);
}
function iconWiring(): string {
  return svg(`<path d="M3 6h4a4 4 0 0 1 4 4v4a4 4 0 0 0 4 4h6"/><circle cx="3" cy="6" r="1.6"/><circle cx="21" cy="18" r="1.6"/>`);
}
function iconFan(): string {
  return svg(`<circle cx="12" cy="12" r="2"/><path d="M12 2c0 4 -1 6 -3 7c-2 -1 -3-3 -3-5c4-3 6-2 6-2z"/><path d="M22 12c-4 0 -6 -1 -7 -3c1-2 3-3 5-3c3 4 2 6 2 6z"/><path d="M12 22c0-4 1-6 3-7c2 1 3 3 3 5c-4 3-6 2-6 2z"/><path d="M2 12c4 0 6 1 7 3c-1 2-3 3-5 3c-3-4-2-6-2-6z"/>`);
}
function iconLight(): string {
  return svg(`<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0 -4 12c1 1 1 2 1 3h6c0-1 0-2 1-3a7 7 0 0 0 -4-12z"/>`);
}
function iconTv(): string {
  return svg(`<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8"/><path d="M12 18v3"/>`);
}
function iconEmergency(): string {
  return svg(`<circle cx="12" cy="12" r="9"/><path d="M12 7v6"/><circle cx="12" cy="16" r="0.8" fill="currentColor"/>`);
}
function svg(inner: string): string {
  return `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}
