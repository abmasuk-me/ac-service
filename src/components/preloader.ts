import { gsap } from 'gsap';
import { t } from '../i18n';

const SESSION_KEY = 'ac-preloaded';

export async function runPreloader(): Promise<void> {
  if (sessionStorage.getItem(SESSION_KEY) === '1') return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const overlay = document.createElement('div');
  overlay.id = 'preloader';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 9999;
    background: radial-gradient(ellipse at center, #143862 0%, #0F2A47 60%, #08172A 100%);
    display: grid; place-items: center; gap: 1.5rem; padding: 2rem;
    grid-template-rows: 1fr auto;
  `;

  const animSlot = document.createElement('div');
  animSlot.style.cssText = 'width: min(280px, 60vw); aspect-ratio: 1; align-self: end;';

  const brand = document.createElement('div');
  brand.style.cssText = 'text-align: center; align-self: start;';
  brand.innerHTML = `
    <div style="display:inline-flex;align-items:center;gap:0.75rem;">
      <img src="/images/logo.png" alt="" width="48" height="48" style="border-radius:8px;" />
      <span style="font-family:Inter,sans-serif;font-weight:800;color:#fff;font-size:1.25rem;letter-spacing:-0.01em;">${t('brand.short')}</span>
    </div>
    <p style="margin-top:0.75rem;color:#B8DEF5;font-size:0.875rem;letter-spacing:0.04em;">${t('brand.slogan')}</p>
  `;

  overlay.append(animSlot, brand);
  document.body.appendChild(overlay);

  if (reduce) {
    await wait(800);
    await fadeOut(overlay);
    sessionStorage.setItem(SESSION_KEY, '1');
    return;
  }

  try {
    const lottie = (await import('lottie-web/build/player/lottie_light')).default;
    const anim = lottie.loadAnimation({
      container: animSlot,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: '/lottie/preloader.json',
    });

    gsap.from(brand, { y: 12, opacity: 0, duration: 0.6, ease: 'power2.out' });

    await wait(1800);
    anim.destroy();
  } catch {
    await wait(1200);
  }

  await fadeOut(overlay);
  sessionStorage.setItem(SESSION_KEY, '1');
}

function wait(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

function fadeOut(el: HTMLElement): Promise<void> {
  return new Promise((resolve) => {
    gsap.to(el, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
      onComplete: () => {
        el.remove();
        resolve();
      },
    });
  });
}
