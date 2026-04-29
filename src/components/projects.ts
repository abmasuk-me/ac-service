import { applyTranslations, t } from '../i18n';
import { reveal } from '../animations/scroll';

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
  const cards = PROJECTS.map((p) => {
    const alt = t(`services.items.${p.service}.name`);
    return `
      <figure class="project-card js-project-card">
        <div class="project-card__media">
          <img class="project-card__img" src="${p.img}" alt="${alt}" width="800" height="600" loading="lazy" decoding="async" />
          <span class="project-card__badge" data-i18n="services.items.${p.service}.name"></span>
        </div>
        <figcaption class="project-card__caption">
          <span data-i18n="services.items.${p.service}.name"></span>
        </figcaption>
      </figure>
    `;
  }).join('');

  return `
    <section id="projects" class="section relative">
      <div class="container-x">
        <div class="text-center max-w-3xl mx-auto">
          <span class="eyebrow" data-i18n="projects.eyebrow"></span>
          <h2 class="heading-section mt-3" data-i18n="projects.title"></h2>
          <p class="mt-4 text-[color:var(--color-ink-muted)] text-base md:text-lg" data-i18n="projects.subtitle"></p>
        </div>
        <div class="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          ${cards}
        </div>
      </div>
    </section>
  `;
}

export function initProjects(): void {
  const root = document.getElementById('projects');
  if (!root) return;
  applyTranslations(root);
  reveal('.js-project-card', { y: 24, stagger: 0.05, root });
}
