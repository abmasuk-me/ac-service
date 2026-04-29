import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { applyTranslations, t } from '../i18n';
import { scaleReveal, lineReveal } from '../animations/scroll';

const PROJECTS = [
  { service: 'acInstallation', img: '/images/projects/p1-ac-installation.jpg' },
  { service: 'acRepair',       img: '/images/projects/p2-ac-repair.jpg' },
  { service: 'wiring',         img: '/images/projects/p3-wiring.jpg' },
  { service: 'gasRefill',      img: '/images/projects/p4-gas-refill.jpg' },
  { service: 'fan',            img: '/images/projects/p5-fan-repair.jpg' },
  { service: 'emergency',      img: '/images/projects/p6-emergency.jpg' },
  { service: 'light',          img: '/images/projects/p7-light-installation.jpg' },
  { service: 'tv',             img: '/images/projects/p8-tv-repair.jpg' },
] as const;

export function renderProjects(): string {
  const cards = PROJECTS.map((p, i) => {
    const alt = t(`services.items.${p.service}.name`);
    const idx = String(i + 1).padStart(2, '0');
    return `
      <figure class="project-card js-project-card">
        <span class="project-card__num" aria-hidden="true">${idx}</span>
        <div class="project-card__media">
          <img class="project-card__img" src="${p.img}" alt="${alt}" width="800" height="600" loading="lazy" decoding="async" />
        </div>
        <figcaption class="project-card__caption">
          <span data-i18n="services.items.${p.service}.name"></span>
        </figcaption>
      </figure>
    `;
  }).join('');

  return `
    <section id="projects" class="projects-section section relative">
      <div class="container-x">
        <div class="text-center max-w-3xl mx-auto">
          <span class="eyebrow" data-i18n="projects.eyebrow"></span>
          <h2 class="heading-section mt-3" data-i18n="projects.title"></h2>
          <p class="mt-4 text-[color:var(--color-ink-muted)] text-base md:text-lg" data-i18n="projects.subtitle"></p>
        </div>
      </div>
      <div class="projects-rail mt-10 md:mt-14">
        <div class="projects-track js-projects-track">
          ${cards}
        </div>
      </div>
      <div class="projects-grid container-x mt-10 md:mt-14">
        ${cards}
      </div>
    </section>
  `;
}

export function initProjects(): void {
  const root = document.getElementById('projects');
  if (!root) return;
  applyTranslations(root);
  lineReveal('#projects .heading-section', { stagger: 0.08 });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wantsRail = window.innerWidth >= 1024 && !reduce;
  const rail = root.querySelector<HTMLElement>('.projects-rail');
  const track = root.querySelector<HTMLElement>('.js-projects-track');
  const grid = root.querySelector<HTMLElement>('.projects-grid');

  if (wantsRail && rail && track && grid) {
    grid.remove();
    setupHorizontalRail(track);
  } else {
    rail?.remove();
    scaleReveal('.projects-grid .js-project-card', { from: 0.9, stagger: 0.06, root });
  }
}

function setupHorizontalRail(track: HTMLElement): void {
  const isRtl = document.documentElement.dir === 'rtl';
  const dirSign = isRtl ? 1 : -1;

  const calcDistance = (): number => Math.max(0, track.scrollWidth - window.innerWidth + 96);

  gsap.to(track, {
    x: () => calcDistance() * dirSign,
    ease: 'none',
    scrollTrigger: {
      trigger: '#projects',
      start: 'top top',
      end: () => `+=${calcDistance()}`,
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  document.addEventListener('langchange', () => {
    setTimeout(() => ScrollTrigger.refresh(), 50);
  });
}
