import { applyTranslations } from '../i18n';
import { createLangToggle } from './lang-toggle';
import { createThemeToggle } from './theme-toggle';

const NAV_LINKS = [
  { id: 'about', key: 'nav.about' },
  { id: 'services', key: 'nav.services' },
  { id: 'projects', key: 'nav.projects' },
  { id: 'why-us', key: 'nav.whyUs' },
  { id: 'testimonials', key: 'nav.testimonials' },
  { id: 'contact', key: 'nav.contact' },
];

export function renderHeader(): string {
  const links = NAV_LINKS.map(
    (l) => `<a href="#${l.id}" class="nav-link" data-i18n="${l.key}"></a>`
  ).join('');

  return `
    <header class="site-header">
      <div class="container-x site-header__inner">
        <a href="#home" class="site-header__brand">
          <img src="/images/logo.png" alt="" width="40" height="40" class="rounded-md" />
          <span class="site-header__brand-text" data-i18n="brand.short"></span>
        </a>
        <nav class="site-nav" aria-label="Primary">
          ${links}
        </nav>
        <div class="site-header__actions">
          <div id="theme-slot"></div>
          <div id="lang-slot"></div>
          <button type="button" id="nav-toggle" class="nav-toggle" aria-label="Menu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <div id="mobile-nav" class="mobile-nav" hidden>
        ${links}
      </div>
    </header>
  `;
}

export function initHeader(): void {
  const root = document.querySelector<HTMLElement>('.site-header');
  if (!root) return;
  applyTranslations(root);

  document.getElementById('theme-slot')?.appendChild(createThemeToggle());
  document.getElementById('lang-slot')?.appendChild(createLangToggle());

  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('mobile-nav');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.hasAttribute('hidden');
      if (open) {
        menu.removeAttribute('hidden');
        toggle.setAttribute('aria-expanded', 'true');
      } else {
        menu.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    menu.querySelectorAll<HTMLAnchorElement>('a').forEach((a) =>
      a.addEventListener('click', () => {
        menu.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }
}
