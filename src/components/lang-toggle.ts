import { gsap } from 'gsap';
import { currentLang, setLang, type Lang } from '../i18n';

export function createLangToggle(): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className =
    'glass inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-[color:var(--color-brand-navy)] hover:shadow-[var(--shadow-soft)] transition min-h-11';
  btn.setAttribute('aria-label', 'Switch language');
  updateLabel(btn);

  btn.addEventListener('click', async () => {
    const next: Lang = currentLang() === 'ar' ? 'en' : 'ar';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      await setLang(next);
      updateLabel(btn);
      return;
    }

    await gsap.to('main', { opacity: 0, duration: 0.2, ease: 'power2.out' });
    await setLang(next);
    updateLabel(btn);
    gsap.fromTo(
      'main',
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
    );
  });

  document.addEventListener('langchange', () => updateLabel(btn));
  return btn;
}

function updateLabel(btn: HTMLButtonElement): void {
  btn.textContent = currentLang() === 'ar' ? 'English' : 'العربية';
}
