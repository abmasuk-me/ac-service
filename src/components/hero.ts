import { gsap } from 'gsap';
import { applyTranslations, t, tArray } from '../i18n';
import { EMAIL, EMAIL_LINK } from '../utils/contact';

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

          <div class="mt-8 max-w-xl mx-auto lg:mx-0">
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
    .to('#home .heading-display, #home .eyebrow, #home p, #home .contact-chip', {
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
