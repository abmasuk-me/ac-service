import VanillaTilt from 'vanilla-tilt';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { applyTranslations, t } from '../i18n';
import { slideReveal, lineReveal } from '../animations/scroll';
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
    (s) => `
      <article class="service-card js-service-card" data-service-key="${s.key}">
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
        <div class="text-center max-w-3xl mx-auto">
          <span class="eyebrow" data-i18n="services.eyebrow"></span>
          <h2 class="heading-section mt-3" data-i18n="services.title"></h2>
          <p class="mt-4 text-[color:var(--color-ink-muted)] text-base md:text-lg" data-i18n="services.subtitle"></p>
        </div>
        <div class="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          ${cards}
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
  const wantsPin = window.innerWidth >= 1024 && !reduce;
  const cards = Array.from(root.querySelectorAll<HTMLElement>('.js-service-card'));

  if (wantsPin && cards.length > 0) {
    gsap.set(cards, { opacity: 0, y: 60, scale: 0.92 });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#services',
        start: 'top top',
        end: '+=120%',
        pin: true,
        pinSpacing: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
    cards.forEach((c, i) => {
      tl.to(
        c,
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power2.out' },
        i * 0.18
      );
    });
    ScrollTrigger.refresh();
  } else {
    slideReveal('.js-service-card', { from: 'alternate', stagger: 0.08, distance: 56, root });
  }

  const isTouch = window.matchMedia('(hover: none)').matches;
  if (!isTouch && !reduce) {
    root.querySelectorAll<HTMLElement>('.js-service-card').forEach((el) => {
      VanillaTilt.init(el, {
        max: 8,
        speed: 600,
        glare: true,
        'max-glare': 0.18,
        scale: 1.02,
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
