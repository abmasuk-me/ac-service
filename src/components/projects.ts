import { applyTranslations } from '../i18n';
import { reveal } from '../animations/scroll';

const PROJECTS = [
  { key: 'p1', service: 'acInstallation', tone: 'a' },
  { key: 'p2', service: 'acRepair', tone: 'b' },
  { key: 'p3', service: 'wiring', tone: 'c' },
  { key: 'p4', service: 'gasRefill', tone: 'a' },
  { key: 'p5', service: 'fan', tone: 'b' },
  { key: 'p6', service: 'emergency', tone: 'c' },
  { key: 'p7', service: 'light', tone: 'a' },
  { key: 'p8', service: 'tv', tone: 'b' },
] as const;

export function renderProjects(): string {
  const cards = PROJECTS.map(
    (p) => `
      <figure class="project-card js-project-card project-tone-${p.tone}" data-todo="real-photo">
        <div class="project-card__media" aria-hidden="true">
          <div class="project-card__pattern"></div>
          <span class="project-card__badge" data-i18n="services.items.${p.service}.name"></span>
        </div>
        <figcaption class="project-card__caption">
          <span data-i18n="services.items.${p.service}.name"></span>
        </figcaption>
      </figure>
    `
  ).join('');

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
