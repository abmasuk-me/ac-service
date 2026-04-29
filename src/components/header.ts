import { applyTranslations, t } from '../i18n';
import { PHONE_TEL, PHONE_DISPLAY } from '../utils/contact';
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
          <a href="${PHONE_TEL}" class="header-call" aria-label="${t('nav.callNow')}: ${PHONE_DISPLAY}">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <span data-i18n="nav.callNow"></span>
          </a>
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
