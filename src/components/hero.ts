import { gsap } from 'gsap';
import { applyTranslations, t, tArray } from '../i18n';
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, EMAIL_LINK, whatsappLink } from '../utils/contact';

export function renderHero(): string {
  return `
    <section id="home" class="hero-section relative">
     <div class="hero-pin">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="hero-glow hero-glow--a" aria-hidden="true"></div>
      <div class="hero-glow hero-glow--b" aria-hidden="true"></div>
      <div class="hero-backdrop-word" aria-hidden="true">
        <span data-i18n="hero.backdrop"></span>
      </div>

      <div class="container-x section grid lg:grid-cols-12 gap-10 lg:gap-12 items-center relative">
        <div class="lg:col-span-7 text-center lg:text-start">
          <span class="eyebrow" data-i18n="hero.eyebrow"></span>
          <h1 class="heading-display mt-4">
            <span data-i18n="brand.slogan"></span>
          </h1>
          <p class="mt-6 text-lg text-[color:var(--color-ink-muted)] max-w-2xl mx-auto lg:mx-0" data-i18n="hero.subheadline"></p>

          <div class="mt-6 inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm font-semibold text-[color:var(--color-ink-strong)]">
            <span class="inline-block size-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="hero-rotator" id="hero-rotator">—</span>
          </div>

          <div class="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a href="${PHONE_TEL}" class="btn btn-primary" aria-label="${t('hero.ctaCall')}: ${PHONE_DISPLAY}">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span data-i18n="hero.ctaCall"></span>
            </a>
            <a href="${whatsappLink(t('wa.general'))}" target="_blank" rel="noopener" class="btn btn-whatsapp">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004A9.87 9.87 0 0 1 7.1 20.41l-.355-.214-3.69.97 1.005-3.6-.235-.376a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.436-9.884 9.892-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.892 6.992c-.003 5.45-4.437 9.884-9.886 9.884zm8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
              <span data-i18n="hero.ctaWhatsapp"></span>
            </a>
          </div>

          <div class="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto lg:mx-0">
            <a href="${PHONE_TEL}" class="contact-chip">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <div>
                <span class="contact-chip__label" data-i18n="hero.contactStrip.phone"></span>
                <span class="contact-chip__value" dir="ltr">${PHONE_DISPLAY}</span>
              </div>
            </a>
            <a href="${whatsappLink(t('wa.general'))}" target="_blank" rel="noopener" class="contact-chip">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004A9.87 9.87 0 0 1 7.1 20.41l-.355-.214-3.69.97 1.005-3.6-.235-.376a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.436-9.884 9.892-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.892 6.992c-.003 5.45-4.437 9.884-9.886 9.884zm8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
              <div>
                <span class="contact-chip__label" data-i18n="hero.contactStrip.whatsapp"></span>
                <span class="contact-chip__value" dir="ltr">${PHONE_DISPLAY}</span>
              </div>
            </a>
            <a href="${EMAIL_LINK}" class="contact-chip">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <div>
                <span class="contact-chip__label" data-i18n="hero.contactStrip.email"></span>
                <span class="contact-chip__value text-xs" dir="ltr">${EMAIL}</span>
              </div>
            </a>
          </div>
        </div>

        <div class="hidden lg:flex lg:col-span-5 justify-center lg:justify-end">
          <div class="hero-logo-wrap">
            <div class="hero-logo-halo" aria-hidden="true"></div>
            <img id="hero-logo" src="/images/logo.png" alt="${t('brand.name')}" width="320" height="320" class="hero-logo" />
          </div>
        </div>
      </div>
     </div>
    </section>
  `;
}

export function initHero(): void {
  applyTranslations(document.getElementById('home') ?? document);
  startRotator();
  startLogoAnimation();
  setupHeroScrub();
}

function setupHeroScrub(): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  gsap.timeline({
    scrollTrigger: {
      trigger: '.hero-section',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.6,
    },
  })
    .to('.hero-bg', { opacity: 0.55, ease: 'none' }, 0)
    .to('.hero-glow--a', { yPercent: -50, ease: 'none' }, 0)
    .to('.hero-glow--b', { yPercent: -80, ease: 'none' }, 0)
    .to('.hero-logo-wrap', { yPercent: -10, scale: 0.94, ease: 'none' }, 0)
    .to('.hero-backdrop-word', { yPercent: -60, scale: 1.18, opacity: 0, ease: 'none' }, 0)
    .to('#home .heading-display, #home .eyebrow, #home p, #home .btn, #home .contact-chip', {
      yPercent: -8,
      opacity: 0.5,
      ease: 'none',
    }, 0.15);
}


let rotatorTimer: number | undefined;

function startRotator(): void {
  const el = document.getElementById('hero-rotator');
  if (!el) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let idx = 0;

  const cycle = (): void => {
    const items = tArray('hero.rotating');
    if (items.length === 0) return;
    const next = items[idx % items.length];
    if (reduce) {
      el.textContent = next;
    } else {
      gsap.to(el, {
        opacity: 0,
        y: -6,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => {
          el.textContent = next;
          gsap.fromTo(el, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
        },
      });
    }
    idx++;
  };

  cycle();
  rotatorTimer = window.setInterval(cycle, 2400);

  document.addEventListener('langchange', () => {
    idx = 0;
    cycle();
  });
}

function startLogoAnimation(): void {
  const logo = document.getElementById('hero-logo');
  if (!logo) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  gsap.to(logo, { y: -10, rotation: 2, duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  const halo = document.querySelector('.hero-logo-halo');
  if (halo) {
    gsap.to(halo, { scale: 1.08, opacity: 0.85, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }
}

export function stopHero(): void {
  if (rotatorTimer) window.clearInterval(rotatorTimer);
}
