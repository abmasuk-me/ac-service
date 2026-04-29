import { gsap } from 'gsap';
import { t } from '../i18n';
import { PHONE_TEL, whatsappLink } from '../utils/contact';

let observer: IntersectionObserver | undefined;

export function renderStickyCta(): string {
  return `
    <div id="sticky-cta" class="sticky-cta" aria-hidden="false">
      <a id="sticky-call" href="${PHONE_TEL}" class="sticky-btn sticky-btn--call" aria-label="">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span class="sticky-btn__pulse" aria-hidden="true"></span>
      </a>
      <a id="sticky-wa" href="#" target="_blank" rel="noopener" class="sticky-btn sticky-btn--wa" aria-label="">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004A9.87 9.87 0 0 1 7.1 20.41l-.355-.214-3.69.97 1.005-3.6-.235-.376a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.436-9.884 9.892-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.892 6.992c-.003 5.45-4.437 9.884-9.886 9.884z"/></svg>
      </a>
    </div>
  `;
}

export function initStickyCta(): void {
  const el = document.getElementById('sticky-cta');
  const wa = document.getElementById('sticky-wa') as HTMLAnchorElement | null;
  const call = document.getElementById('sticky-call');
  if (!el || !wa || !call) return;

  call.setAttribute('aria-label', t('contact.callLabel'));
  wa.setAttribute('aria-label', t('contact.whatsappLabel'));
  wa.href = whatsappLink(t('wa.general'));

  document.addEventListener('langchange', () => {
    call.setAttribute('aria-label', t('contact.callLabel'));
    wa.setAttribute('aria-label', t('contact.whatsappLabel'));
    wa.href = whatsappLink(t('wa.general'));
  });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    gsap.from(el, { opacity: 0, y: 20, duration: 0.5, delay: 0.6, ease: 'power2.out' });
  }

  const contact = document.getElementById('contact');
  if (contact && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          el.classList.toggle('sticky-cta--hidden', entry.isIntersecting);
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(contact);
  }
}
