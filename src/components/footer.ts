import { applyTranslations } from '../i18n';
import { PHONE_TEL, PHONE_DISPLAY, EMAIL, EMAIL_LINK, ADDRESS } from '../utils/contact';

const QUICK_LINKS = [
  { id: 'about', key: 'nav.about' },
  { id: 'services', key: 'nav.services' },
  { id: 'projects', key: 'nav.projects' },
  { id: 'why-us', key: 'nav.whyUs' },
  { id: 'contact', key: 'nav.contact' },
];

const SERVICE_LINKS = [
  'acRepair',
  'acInstallation',
  'gasRefill',
  'wiring',
  'emergency',
];

export function renderFooter(): string {
  const quick = QUICK_LINKS.map(
    (l) => `<a href="#${l.id}" class="footer-link" data-i18n="${l.key}"></a>`
  ).join('');

  const services = SERVICE_LINKS.map(
    (k) => `<a href="#services" class="footer-link" data-i18n="services.items.${k}.name"></a>`
  ).join('');

  return `
    <footer class="site-footer">
      <div class="container-x site-footer__inner">
        <div class="site-footer__brand">
          <div class="flex items-center gap-3">
            <img src="/images/logo.png" alt="" width="48" height="48" class="rounded-md" />
            <strong class="text-lg" data-i18n="brand.short"></strong>
          </div>
          <p class="site-footer__tagline mt-3" data-i18n="footer.tagline"></p>
          <div class="site-footer__contact mt-4">
            <a href="${PHONE_TEL}" class="site-footer__line" dir="ltr">${PHONE_DISPLAY}</a>
            <a href="${EMAIL_LINK}" class="site-footer__line" dir="ltr">${EMAIL}</a>
            <span class="site-footer__line">${ADDRESS}</span>
          </div>
        </div>

        <div>
          <div class="site-footer__heading" data-i18n="footer.quickLinks"></div>
          <div class="site-footer__col">${quick}</div>
        </div>

        <div>
          <div class="site-footer__heading" data-i18n="footer.services"></div>
          <div class="site-footer__col">${services}</div>
        </div>

        <div>
          <div class="site-footer__heading" data-i18n="footer.follow"></div>
          <div class="site-footer__social" data-todo="social-handles">
            <a href="#" class="social-icon" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.7" fill="currentColor"/></svg>
            </a>
            <a href="#" class="social-icon" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M13 22v-8h3l1-4h-4V7c0-1 .3-2 2-2h2V1.5C16.7 1.4 15.3 1.3 14 1.3c-3 0-5 1.8-5 5v2.7H6V13h3v9z"/></svg>
            </a>
            <a href="#" class="social-icon" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004A9.87 9.87 0 0 1 7.1 20.41l-.355-.214-3.69.97 1.005-3.6-.235-.376a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.436-9.884 9.892-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.892 6.992c-.003 5.45-4.437 9.884-9.886 9.884z"/></svg>
            </a>
          </div>
        </div>
      </div>
      <div class="site-footer__bar">
        <div class="container-x site-footer__bar-inner">
          <span>© ${new Date().getFullYear()} <span data-i18n="brand.short"></span>. <span data-i18n="footer.rights"></span></span>
          <span class="site-footer__legal" data-todo="cr-vat-replace">
            <span data-i18n="footer.cr"></span> · <span data-i18n="footer.vat"></span>
          </span>
        </div>
      </div>
    </footer>
  `;
}

export function initFooter(): void {
  const root = document.querySelector<HTMLElement>('.site-footer');
  if (!root) return;
  applyTranslations(root);
}
